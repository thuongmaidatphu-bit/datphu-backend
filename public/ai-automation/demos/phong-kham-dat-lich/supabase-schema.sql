-- ============================================================================
-- PHÒNG KHÁM ĐA KHOA AN TÂM — SCHEMA SUPABASE (POSTGRESQL + REALTIME)
-- Hướng dẫn: Copy toàn bộ file này -> Mở Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

-- 1. Bảng Bác sĩ & Phòng trực
CREATE TABLE IF NOT EXISTS public.doctors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  initials TEXT NOT NULL,
  specialty_ids TEXT[] NOT NULL DEFAULT '{}',
  specialty_label TEXT NOT NULL,
  experience TEXT NOT NULL DEFAULT '',
  room TEXT NOT NULL,
  shift TEXT NOT NULL DEFAULT '08:00 – 17:30',
  available BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Bảng Lịch hẹn khám bệnh
CREATE TABLE IF NOT EXISTS public.appointments (
  id TEXT PRIMARY KEY,
  appointment_date DATE NOT NULL,
  appointment_time TEXT NOT NULL,
  service_id TEXT NOT NULL,
  service_name TEXT NOT NULL,
  fee INTEGER NOT NULL DEFAULT 0 CHECK (fee >= 0),
  doctor_id TEXT NOT NULL REFERENCES public.doctors(id) ON UPDATE CASCADE,
  doctor_name TEXT NOT NULL,
  room TEXT NOT NULL,
  patient_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  yob TEXT DEFAULT '',
  visit_type TEXT NOT NULL DEFAULT 'Khám lần đầu',
  note TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'confirmed', 'in_room', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. RÀNG BUỘC CHỐNG TRÙNG GIỜ KHÁM Ở CẤP DATABASE (PostgreSQL Partial Unique Index)
-- Dù 2 bệnh nhân bấm đặt cùng 1 bác sĩ + cùng ngày + cùng giờ ở cùng 1 mili-giây,
-- PostgreSQL sẽ chỉ chấp nhận 1 lịch duy nhất (lịch đã hủy tự động nhả khung giờ).
CREATE UNIQUE INDEX IF NOT EXISTS uniq_doctor_active_slot
  ON public.appointments (doctor_id, appointment_date, appointment_time)
  WHERE status <> 'cancelled';

-- Index tăng tốc tra cứu tại quầy lễ tân
CREATE INDEX IF NOT EXISTS idx_appointments_date_time
  ON public.appointments (appointment_date, appointment_time);

CREATE INDEX IF NOT EXISTS idx_appointments_status
  ON public.appointments (status);

-- 4. Trigger tự động cập nhật cột updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_doctors_updated_at ON public.doctors;
CREATE TRIGGER trg_doctors_updated_at
  BEFORE UPDATE ON public.doctors
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_appointments_updated_at ON public.appointments;
CREATE TRIGGER trg_appointments_updated_at
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Dữ liệu bác sĩ mẫu ban đầu (chỉ thêm nếu chưa tồn tại)
INSERT INTO public.doctors (id, name, initials, specialty_ids, specialty_label, experience, room, shift, available)
VALUES
  ('bs-minh', 'BS.CKI Trần Quang Minh', 'QM', ARRAY['tong-quat','sieu-am'], 'Nội Tổng quát · Siêu âm', '14 năm kinh nghiệm', 'Phòng 101', '07:30 – 17:30', TRUE),
  ('bs-thao', 'BS.CKI Nguyễn Thị Phương Thảo', 'PT', ARRAY['nhi-khoa','tai-mui-hong'], 'Nhi khoa · Tai Mũi Họng', '11 năm kinh nghiệm', 'Phòng 102', '08:00 – 17:30', TRUE),
  ('bs-hung', 'ThS.BS Lê Việt Hùng', 'VH', ARRAY['nha-khoa'], 'Răng Hàm Mặt · Nha khoa', '10 năm kinh nghiệm', 'Phòng 201', '08:00 – 18:00', TRUE),
  ('bs-ngoc', 'BS.CKI Võ Hồng Ngọc', 'HN', ARRAY['da-lieu','tong-quat'], 'Da liễu · Nội khoa', '9 năm kinh nghiệm', 'Phòng 202', '08:00 – 17:30', TRUE)
ON CONFLICT (id) DO NOTHING;

-- 6. Bật Row Level Security (RLS)
-- Lưu ý triển khai: Policy dưới đây cho phép Web App chạy ngay để demo / dùng nội bộ.
-- Khi đưa vào vận hành công khai quy mô lớn, nên tách đăng nhập Supabase Auth cho Lễ tân
-- và chỉ cho khách vãng lai quyền INSERT lịch hẹn + SELECT khung giờ trống (RPC).
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "clinic_doctors_read" ON public.doctors;
CREATE POLICY "clinic_doctors_read"
  ON public.doctors FOR SELECT USING (true);

DROP POLICY IF EXISTS "clinic_doctors_write" ON public.doctors;
CREATE POLICY "clinic_doctors_write"
  ON public.doctors FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "clinic_appointments_all" ON public.appointments;
CREATE POLICY "clinic_appointments_all"
  ON public.appointments FOR ALL USING (true) WITH CHECK (true);

-- 7. Bật Supabase Realtime để Bảng Lễ tân tự nhảy lịch mới không cần F5
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'appointments'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.appointments;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'doctors'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.doctors;
  END IF;
END $$;
