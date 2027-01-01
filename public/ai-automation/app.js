(function () {
  "use strict";

  const LAYERS = {
    webapp: {
      role: "Tầng 1 · Giao diện khách hàng & Điều phối nội bộ",
      title: "Web App may đo đúng ngành (Mở ngay trên điện thoại)",
      desc: "Khách tự chọn dịch vụ, xem bảng giá công khai và chọn khung giờ trống hoặc đặt hàng trong 30 giây mà không cần tải ứng dụng. Quản lý điều phối 1 chạm trên máy tính.",
      code: `// Sự kiện phát ra khi khách xác nhận đặt lịch / đặt đơn
POST /webhook/datphu-live
{ "event": "order.created", "code": "DP-2027-105", "vat_rate": 0.10 }`
    },
    openclaw: {
      role: "Tầng 2 · Trợ lý AI Agent trực 24/7",
      title: "OpenClaw AI — Đọc bảng giá chuẩn & Chốt đơn đêm khuya",
      desc: "Kết nối Zalo OA & Telegram, đọc bộ nhớ SOUL.md và bảng giá chính thức của công ty (không tự bịa giá). Tự kiểm tra lịch trống / tồn kho thật và đẩy đơn sang n8n.",
      code: `# Quy tắc an toàn bắt buộc trong SOUL.md
- Vùng Xanh : Check giá, check tồn, tạo đơn, gửi QR
- Vùng Đỏ   : Không tự chuyển khoản / không tự xuất hóa đơn VAT`
    },
    n8n: {
      role: "Tầng 3 · Dây chuyền tự động hóa không phí lượt chạy",
      title: "n8n Engine (Self-hosted trên Cloud riêng)",
      desc: "Nhận dữ liệu từ Web App & OpenClaw → tách luồng song song: lưu sổ doanh thu, gọi API Viettel Post tạo vận đơn, gửi Zalo ZNS xác nhận khách và báo cáo tổng lúc 18h00.",
      code: `[Webhook] -> [Check tồn / Khóa giờ] -> [Tạo vận đơn VTP]
                                   |-> [Gửi Zalo ZNS xác nhận]
                                   |-> [Báo cáo doanh thu 18:00]`
    },
    cloud: {
      role: "Tầng 4 · Hạ tầng bền bỉ & Cơ sở dữ liệu thật",
      title: "Cloud Server Viettel IDC + Supabase PostgreSQL",
      desc: "Vận hành 24/7 tại Data Center chuẩn Tier III ở Việt Nam. Cơ sở dữ liệu PostgreSQL áp dụng Unique Index chống trùng giờ khám/giờ sân và trừ tồn kho nguyên tử (0% âm kho).",
      code: `CREATE UNIQUE INDEX uniq_doctor_active_slot
  ON public.appointments (doctor_id, appointment_date, appointment_time)
  WHERE status <> 'cancelled';`
    }
  };

  const DEMOS = [
    {
      cat: "booking",
      tag: "Y tế · Supabase Realtime",
      title: "Phòng khám Đa khoa & Nha khoa An Tâm",
      desc: "6 chuyên khoa công khai giá, khóa trùng giờ cấp PostgreSQL, cấp phiếu QR check-in và bảng Lễ tân kết nối Webhook n8n.",
      stack: "Web App · Supabase · n8n",
      img: "/ai-automation/assets/demos/clinic-hero.jpg",
      imgAlt: "Không gian tiếp đón hiện đại Phòng khám Đa khoa An Tâm",
      href: "/ai-automation/demos/phong-kham-dat-lich/index.html"
    },
    {
      cat: "commerce",
      tag: "Thương mại · Khép kín Zalo",
      title: "Trợ lý AI Bán hàng Zalo — Check tồn & Viettel Post",
      desc: "Chat Zalo OA hỏi mua → AI check tồn kho thật → chốt đơn trừ kho nguyên tử (0% âm kho) → tạo mã vận đơn Viettel Post & tự hoàn kho khi hủy.",
      stack: "Zalo OA · SQL RPC · Viettel Post",
      img: "/ai-automation/assets/demos/zalo-store-hero.jpg",
      imgAlt: "Sản phẩm vật tư điện nước, camera và đèn năng lượng mặt trời Đất Phú Store",
      href: "/ai-automation/demos/zalo-ai-ban-hang/index.html"
    },
    {
      cat: "booking",
      tag: "Thể thao · Sóng mặt bằng 2027",
      title: "Apex Court — Đặt sân Pickleball & Cầu lông",
      desc: "Lưới ma trận 6 sân theo khung giờ trực quan, tự tách giá giờ thường & giờ vàng (17h–21h), tạo mã cọc 50% VietQR và bảng doanh thu chủ sân.",
      stack: "Lưới Ma trận · VietQR · n8n",
      img: "/ai-automation/assets/demos/pickleball-hero.jpg",
      imgAlt: "Cụm sân Pickleball mái che hiện đại Apex Court",
      href: "/ai-automation/demos/san-pickleball/index.html"
    },
    {
      cat: "booking",
      tag: "Làm đẹp · Chống thất thoát gói",
      title: "Lụa Spa & Skincare — Đặt lịch & Trừ buổi liệu trình",
      desc: "Chọn đúng chuyên viên (KTV) quen tay, giữ phòng VIP và bấm 1 chạm Check-in trừ buổi thẻ liệu trình (3/5 → 4/5) kèm gửi tin Zalo cảm ơn.",
      stack: "Chọn KTV · Thẻ gói · Zalo ZNS",
      img: "/ai-automation/assets/demos/spa-hero.jpg",
      imgAlt: "Phòng chăm sóc da cao cấp tông kem ấm Lụa Spa",
      href: "/ai-automation/demos/spa-tham-my/index.html"
    },
    {
      cat: "booking",
      tag: "Ô tô · Giá trị đơn hàng lớn",
      title: "Hưng Phát Auto Care — Đặt lịch & 4 Khoang cầu nâng",
      desc: "Đặt lịch theo Biển số & ODO, theo dõi tiến độ 4 khoang cầu nâng trực tiếp và tự động báo Zalo mời nhận xe + nhắc thay nhớt 5.000km.",
      stack: "Khoang Cầu nâng · Nhắc ODO",
      img: "/ai-automation/assets/demos/gara-hero.jpg",
      imgAlt: "Xưởng bảo dưỡng ô tô tiêu chuẩn với đèn tổ ong và cầu nâng Hưng Phát Auto Care",
      href: "/ai-automation/demos/gara-o-to/index.html"
    },
    {
      cat: "booking",
      tag: "Dịch vụ tại nhà · Điều phối tổ đội",
      title: "Đất Phú 6K — Đặt thợ tại nhà 30 giây",
      desc: "Điện nước, Điện lạnh, Mở khóa, Chống thấm minh bạch phí kiểm tra & vật tư; quản lý bấm 1 chạm giao thợ rảnh và đối soát doanh thu.",
      stack: "Đặt thợ 30s · Giao việc 1 chạm",
      img: "/ai-automation/assets/demos/tho6k-hero.jpg",
      imgAlt: "Kỹ thuật viên Đội thợ 6K Đất Phú bảo dưỡng máy lạnh tại nhà",
      href: "/ai-automation/demos/datphu-6k-dispatch/index.html"
    }
  ];

  // 1. Hero Architecture Inspector
  function renderLayer(key) {
    const d = LAYERS[key] || LAYERS.webapp;
    document.getElementById("layer-detail").innerHTML = `
      <div class="ld-role">${d.role}</div>
      <div class="ld-title">${d.title}</div>
      <p class="ld-desc">${d.desc}</p>
      <pre class="ld-code">${d.code}</pre>
    `;
  }

  document.querySelectorAll(".l-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".l-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderLayer(btn.dataset.layer);
    });
  });

  // 2. Demo Grid + Filter
  let activeFilter = "all";
  function renderDemos() {
    const list = DEMOS.filter((d) => activeFilter === "all" || d.cat === activeFilter);
    document.getElementById("demo-grid").innerHTML = list
      .map(
        (d) => `
      <article class="demo-card">
        <a class="demo-media" href="${d.href}" target="_blank" rel="noopener" aria-label="Mở bản mẫu ${d.title}">
          <img src="${d.img}" alt="${d.imgAlt}" loading="lazy" />
          <span class="demo-tag-float">${d.tag}</span>
        </a>
        <div class="demo-body">
          <div>
            <h3>${d.title}</h3>
            <p>${d.desc}</p>
          </div>
          <div class="demo-foot">
            <span class="demo-stack">${d.stack}</span>
            <a class="demo-open" href="${d.href}" target="_blank" rel="noopener">Mở bản thật →</a>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  document.querySelectorAll("#demo-filters .f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll("#demo-filters .f-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderDemos();
    });
  });

  // 3. Interactive Package Configurator
  let selectedIndustry = "Phòng khám / Nha khoa";
  function updateEstimate() {
    const checked = Array.from(document.querySelectorAll(".mod-check:checked"));
    const names = checked.map((c) => {
      if (c.value === "webapp") return "Web App";
      if (c.value === "n8n") return "n8n";
      if (c.value === "openclaw") return "OpenClaw AI";
      return "Cloud Viettel IDC";
    });
    const days = checked.reduce((s, c) => s + Number(c.dataset.days || 0), 0);
    const hours = checked.reduce((s, c) => s + Number(c.dataset.hours || 0), 0);

    const tier =
      checked.length >= 4
        ? "Gói Toàn diện SME"
        : checked.length >= 2
        ? "Gói Tiêu chuẩn SME"
        : "Gói Khởi động gọn";

    document.getElementById("est-tier").textContent = tier;
    document.getElementById("est-title").textContent = `Giải pháp cho ${selectedIndustry}`;
    document.getElementById("est-days").textContent = days ? `${Math.max(5, days - 2)} – ${days + 2} ngày` : "Chọn ít nhất 1 thành phần";
    document.getElementById("est-hours").textContent = hours ? `~${hours} giờ / tháng` : "0 giờ";
    document.getElementById("est-infra").textContent = names.includes("Cloud Viettel IDC")
      ? "Viettel IDC (Tier III) · Dữ liệu riêng"
      : "Cloud VPS / Supabase riêng của khách";

    return { tier, summary: `${tier} (${names.join(" + ") || "Tư vấn từ đầu"})` };
  }

  document.querySelectorAll(".ind-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedIndustry = btn.dataset.ind;
      document.querySelectorAll(".ind-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updateEstimate();
    });
  });

  document.querySelectorAll(".mod-check").forEach((chk) => {
    chk.addEventListener("change", updateEstimate);
  });

  document.getElementById("apply-config-btn").addEventListener("click", () => {
    const est = updateEstimate();
    document.getElementById("f-industry").value = selectedIndustry;
    document.getElementById("f-package").value = est.summary;
    document.getElementById("dang-ky-demo").scrollIntoView({ behavior: "smooth" });
    document.getElementById("f-name").focus();
  });

  // 4. Demo Request Form
  document.getElementById("demo-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("form-error");
    err.textContent = "";

    const name = document.getElementById("f-name").value.trim();
    const phone = document.getElementById("f-phone").value.trim();
    const industry = document.getElementById("f-industry").value;
    const pkg = document.getElementById("f-package").value.trim();
    const pain = document.getElementById("f-pain").value.trim();

    if (name.length < 2) {
      err.textContent = "Vui lòng nhập họ và tên của anh/chị.";
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      err.textContent = "Vui lòng nhập số điện thoại Zalo hợp lệ (tối thiểu 9 chữ số).";
      return;
    }

    const code = "DP-2027-" + String(Math.floor(100 + Math.random() * 900));
    const saved = JSON.parse(localStorage.getItem("datphu_demo_leads_v1") || "[]");
    saved.unshift({ code, name, phone, industry, pkg, pain, createdAt: new Date().toISOString() });
    localStorage.setItem("datphu_demo_leads_v1", JSON.stringify(saved));

    document.getElementById("req-code").textContent = code;
    document.getElementById("req-summary").textContent =
      `Cảm ơn ${name} (${phone}). Đất Phú đã lưu yêu cầu cho ngành ${industry} — ${pkg} và sẽ gửi link trải nghiệm trực tiếp qua Zalo trong ít phút!`;
    document.getElementById("form-success").classList.remove("hidden");
    document.getElementById("f-name").value = "";
    document.getElementById("f-phone").value = "";
    document.getElementById("f-pain").value = "";
  });

  // Init
  renderLayer("webapp");
  renderDemos();
  updateEstimate();
})();
