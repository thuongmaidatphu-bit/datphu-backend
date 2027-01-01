-- ==============================================================================
-- SUPABASE POSTGRESQL SCHEMA: TRỢ LÝ AI BÁN HÀNG ZALO KHÉP KÍN (CHỐNG ÂM KHO)
-- Chức năng: Quản lý kho SKU + Trừ tồn kho nguyên tử + Tự hoàn kho khi hoàn đơn
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.products (
  sku TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  unit_price INTEGER NOT NULL CHECK (unit_price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.sales_orders (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  sku TEXT NOT NULL REFERENCES public.products(sku),
  qty INTEGER NOT NULL CHECK (qty > 0),
  subtotal INTEGER NOT NULL,
  vat_amount INTEGER NOT NULL,
  total_amount INTEGER NOT NULL,
  payment_method TEXT NOT NULL DEFAULT 'COD',
  carrier TEXT NOT NULL DEFAULT 'Viettel Post',
  waybill_code TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending_pickup'
    CHECK (status IN ('pending_pickup', 'shipping', 'delivered', 'returned', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.inventory_logs (
  id BIGSERIAL PRIMARY KEY,
  sku TEXT NOT NULL REFERENCES public.products(sku),
  order_id TEXT,
  delta INTEGER NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- HÀM RPC TRỪ TỒN KHO NGUYÊN TỬ (ATOMIC STOCK RESERVATION)
-- Dù 5 khách chốt sản phẩm cuối cùng ở cùng 1 mili-giây, chỉ 1 người thành công, 0% âm kho!
CREATE OR REPLACE FUNCTION public.confirm_order_atomic(
  p_order_id TEXT,
  p_customer_name TEXT,
  p_phone TEXT,
  p_address TEXT,
  p_sku TEXT,
  p_qty INTEGER,
  p_payment_method TEXT DEFAULT 'COD'
)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
  v_price INTEGER;
  v_new_stock INTEGER;
  v_subtotal INTEGER;
  v_vat INTEGER;
  v_total INTEGER;
BEGIN
  -- Khóa dòng sản phẩm và trừ tồn chỉ khi đủ hàng
  UPDATE public.products
     SET stock = stock - p_qty,
         updated_at = NOW()
   WHERE sku = p_sku
     AND stock >= p_qty
  RETURNING unit_price, stock INTO v_price, v_new_stock;

  IF NOT FOUND THEN
    RETURN jsonb_build_object(
      'ok', false,
      'error', 'INSUFFICIENT_STOCK',
      'message', 'Kho không đủ tồn kho khả dụng cho mã ' || p_sku
    );
  END IF;

  v_subtotal := v_price * p_qty;
  v_vat := ROUND(v_subtotal * 0.10); -- VAT 10% áp dụng từ 01/01/2027
  v_total := v_subtotal + v_vat;

  INSERT INTO public.sales_orders (
    id, customer_name, phone, address, sku, qty,
    subtotal, vat_amount, total_amount, payment_method, status
  ) VALUES (
    p_order_id, p_customer_name, p_phone, p_address, p_sku, p_qty,
    v_subtotal, v_vat, v_total, p_payment_method, 'pending_pickup'
  );

  INSERT INTO public.inventory_logs (sku, order_id, delta, reason)
  VALUES (p_sku, p_order_id, -p_qty, 'order_confirmed_zalo_ai');

  RETURN jsonb_build_object(
    'ok', true,
    'order_id', p_order_id,
    'sku', p_sku,
    'remaining_stock', v_new_stock,
    'total_amount', v_total
  );
END;
$$;

-- HÀM RPC TỰ ĐỘNG HOÀN KHO KHI VIETTEL POST BÁO HOÀN HÀNG / HỦY ĐƠN
CREATE OR REPLACE FUNCTION public.restock_returned_order(p_order_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
  v_ord RECORD;
  v_new_stock INTEGER;
BEGIN
  SELECT * INTO v_ord
  FROM public.sales_orders
  WHERE id = p_order_id AND status NOT IN ('returned', 'cancelled')
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'message', 'Đơn đã được xử lý hoàn kho trước đó hoặc không tồn tại');
  END IF;

  UPDATE public.sales_orders
     SET status = 'returned', updated_at = NOW()
   WHERE id = p_order_id;

  UPDATE public.products
     SET stock = stock + v_ord.qty, updated_at = NOW()
   WHERE sku = v_ord.sku
  RETURNING stock INTO v_new_stock;

  INSERT INTO public.inventory_logs (sku, order_id, delta, reason)
  VALUES (v_ord.sku, p_order_id, v_ord.qty, 'vtp_returned_auto_restock');

  RETURN jsonb_build_object(
    'ok', true,
    'order_id', p_order_id,
    'restocked_qty', v_ord.qty,
    'new_stock', v_new_stock
  );
END;
$$;

-- Dữ liệu sản phẩm mẫu Đất Phú Store
INSERT INTO public.products (sku, name, unit_price, stock)
VALUES
  ('MB-PANA200', 'Máy bơm tăng áp Panasonic 200W', 1450000, 12),
  ('DN-NLMT300', 'Đèn năng lượng mặt trời 300W IP67', 890000, 2),
  ('DN-NLMT200', 'Đèn năng lượng mặt trời 200W', 620000, 14),
  ('CAM-IMOU4K', 'Camera Wi-Fi Imou Cruiser 4MP', 980000, 7),
  ('LOC-KAROFI', 'Bộ 3 lõi lọc thô Karofi chính hãng', 320000, 0)
ON CONFLICT (sku) DO NOTHING;
