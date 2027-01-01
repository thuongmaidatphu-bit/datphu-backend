# Web App Đặt lịch Phòng khám Đa khoa An Tâm (Supabase PostgreSQL + n8n)

Ứng dụng web đặt lịch khám bệnh, điều phối quầy lễ tân, đồng bộ dữ liệu thời gian thực bằng **Supabase (PostgreSQL + Realtime)** và kết nối tự động hóa **Webhook n8n**.

## 1. Cách gắn cơ sở dữ liệu thật Supabase trong 3 phút (miễn phí)

1. **Tạo dự án Supabase:** Đăng nhập [supabase.com](https://supabase.com) → **New Project** (khuyên chọn region **Southeast Asia — Singapore** cho tốc độ nhanh tại Việt Nam).
2. **Tạo bảng & ràng buộc chống trùng lịch:**
   - Mở mục **SQL Editor** → **New query**.
   - Dán toàn bộ nội dung file `supabase-schema.sql` và bấm **Run**.
   - Script sẽ tự tạo bảng `doctors`, bảng `appointments`, **Unique Index chống trùng giờ khám ở cấp PostgreSQL** (`uniq_doctor_active_slot`), nạp sẵn 4 bác sĩ mẫu và bật **Supabase Realtime**.
3. **Kết nối vào Web App (chọn 1 trong 2 cách):**
   - **Cách nhanh trên trình duyệt:** Mở Web App → vào Tab **Lễ tân & Hàng chờ** → bấm **Kết nối Supabase (PostgreSQL)** → dán `Project URL` và `anon public key` (lấy tại **Project Settings → API**) → bấm **Lưu & Kết nối**.
   - **Cách đưa lên hosting cho bệnh nhân dùng thật:** Điền trực tiếp `SUPABASE_URL` và `SUPABASE_ANON_KEY` vào file `supabase-config.js`, sau đó đẩy thư mục này lên Vercel / Netlify / Cloudflare Pages / VPS.

## 2. Kết nối trực tiếp với n8n
- **Cách A (Webhook tức thì):** Dán URL Webhook của n8n vào nút **Webhook n8n** trong Tab Lễ tân (đã có sẵn file mẫu `n8n-clinic-booking-workflow.json` để import).
- **Cách B (PostgreSQL trực tiếp trong n8n):** Dùng node **Supabase** hoặc **Postgres** trong n8n để đọc trực tiếp bảng `public.appointments` (gửi nhắc lịch trước 2 tiếng, xuất báo cáo doanh thu cuối ngày lúc 18h00).

## 3. Chạy thử trên máy
Mở trực tiếp `index.html` trên trình duyệt (tự chạy ở chế độ Demo cục bộ khi chưa dán khóa Supabase), hoặc chạy server cục bộ:

```bash
npx http-server -p 8080
```
