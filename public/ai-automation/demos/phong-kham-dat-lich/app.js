(function () {
  "use strict";

  const STORAGE_KEY_APPTS = "antam_clinic_appointments_v1";
  const STORAGE_KEY_DOCS = "antam_clinic_doctors_v1";
  const STORAGE_KEY_WEBHOOK = "antam_clinic_n8n_webhook_v1";
  const STORAGE_KEY_SB_URL = "antam_clinic_sb_url_v1";
  const STORAGE_KEY_SB_KEY = "antam_clinic_sb_key_v1";

  const SERVICES = [
    {
      id: "tong-quat",
      name: "Khám Nội Tổng quát",
      fee: 180000,
      duration: "25 phút",
      desc: "Khám tim mạch, hô hấp, tiêu hóa, đo huyết áp & tư vấn toa thuốc.",
      prep: [
        "Mang theo kết quả xét nghiệm máu hoặc đơn thuốc đang dùng (nếu có).",
        "Có mặt trước giờ hẹn 10 phút để đo huyết áp và cân nặng tại quầy."
      ]
    },
    {
      id: "nha-khoa",
      name: "Nha khoa & Cạo vôi răng",
      fee: 250000,
      duration: "30 phút",
      desc: "Khám răng tổng quát, lấy cao răng siêu âm, tư vấn trám/niềng.",
      prep: [
        "Đánh răng nhẹ trước khi tới phòng khám.",
        "Thông báo cho bác sĩ nếu bạn đang mang thai hoặc có tiền sử chảy máu kéo dài."
      ]
    },
    {
      id: "nhi-khoa",
      name: "Khám Nhi khoa",
      fee: 200000,
      duration: "25 phút",
      desc: "Khám sốt, ho, tiêu hóa, dinh dưỡng và theo dõi phát triển cho trẻ 0–15 tuổi.",
      prep: [
        "Mang theo sổ tiêm chủng và tên các loại thuốc bé đã uống trong 48 giờ qua.",
        "Chuẩn bị thêm nước uống hoặc sữa để bé thoải mái khi chờ."
      ]
    },
    {
      id: "da-lieu",
      name: "Da liễu & Soi da chuyên sâu",
      fee: 220000,
      duration: "30 phút",
      desc: "Điều trị mụn, viêm da cơ địa, dị ứng, nấm da và tư vấn chăm sóc da.",
      prep: [
        "Không trang điểm hoặc bôi kem che khuyết điểm lên vùng da cần khám.",
        "Chụp lại ảnh các sản phẩm mỹ phẩm/thuốc bôi đang sử dụng."
      ]
    },
    {
      id: "sieu-am",
      name: "Siêu âm ổ bụng & Xét nghiệm",
      fee: 320000,
      duration: "35 phút",
      desc: "Siêu âm tổng quát 4D kết hợp xét nghiệm sinh hóa cơ bản lấy kết quả trong buổi.",
      prep: [
        "Nhịn ăn ít nhất 6–8 tiếng trước giờ hẹn (chỉ uống nước lọc).",
        "Uống thêm 1–2 ly nước lọc trước siêu âm 30 phút để hình ảnh rõ nét."
      ]
    },
    {
      id: "tai-mui-hong",
      name: "Tai Mũi Họng (Nội soi)",
      fee: 240000,
      duration: "20 phút",
      desc: "Nội soi tai mũi họng ống mềm không đau, hút dịch và kê phác đồ điều trị.",
      prep: [
        "Tránh ăn quá no sát giờ nội soi họng.",
        "Báo ngay cho bác sĩ nếu có tiền sử dị ứng thuốc tê tại chỗ."
      ]
    }
  ];

  const DEFAULT_DOCTORS = [
    {
      id: "bs-minh",
      name: "BS.CKI Trần Quang Minh",
      initials: "QM",
      specialtyIds: ["tong-quat", "sieu-am"],
      specialtyLabel: "Nội Tổng quát · Siêu âm",
      experience: "14 năm kinh nghiệm",
      room: "Phòng 101",
      shift: "07:30 – 17:30",
      available: true
    },
    {
      id: "bs-thao",
      name: "BS.CKI Nguyễn Thị Phương Thảo",
      initials: "PT",
      specialtyIds: ["nhi-khoa", "tai-mui-hong"],
      specialtyLabel: "Nhi khoa · Tai Mũi Họng",
      experience: "11 năm kinh nghiệm",
      room: "Phòng 102",
      shift: "08:00 – 17:30",
      available: true
    },
    {
      id: "bs-hung",
      name: "ThS.BS Lê Việt Hùng",
      initials: "VH",
      specialtyIds: ["nha-khoa"],
      specialtyLabel: "Răng Hàm Mặt · Nha khoa",
      experience: "10 năm kinh nghiệm",
      room: "Phòng 201",
      shift: "08:00 – 18:00",
      available: true
    },
    {
      id: "bs-ngoc",
      name: "BS.CKI Võ Hồng Ngọc",
      initials: "HN",
      specialtyIds: ["da-lieu", "tong-quat"],
      specialtyLabel: "Da liễu · Nội khoa",
      experience: "9 năm kinh nghiệm",
      room: "Phòng 202",
      shift: "08:00 – 17:30",
      available: true
    }
  ];

  const MORNING_SLOTS = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00"];
  const AFTERNOON_SLOTS = ["13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];
  const ROOMS = ["Phòng 101", "Phòng 102", "Phòng 201", "Phòng 202", "Phòng Siêu âm"];

  const STATUS_META = {
    pending: { label: "Chờ xác nhận", cls: "status-pending" },
    confirmed: { label: "Đã xác nhận", cls: "status-confirmed" },
    in_room: { label: "Đang khám", cls: "status-in_room" },
    completed: { label: "Hoàn tất", cls: "status-completed" },
    cancelled: { label: "Đã hủy", cls: "status-cancelled" }
  };

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatMoney(amount) {
    return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
  }

  function formatDateVN(isoDate) {
    if (!isoDate) return "—";
    const [y, m, d] = isoDate.split("-");
    return `${d}/${m}/${y}`;
  }

  function seedAppointments() {
    const today = getTodayISO();
    return [
      {
        id: "PK-2027-101",
        date: today,
        time: "08:30",
        serviceId: "tong-quat",
        serviceName: "Khám Nội Tổng quát",
        fee: 180000,
        doctorId: "bs-minh",
        doctorName: "BS.CKI Trần Quang Minh",
        room: "Phòng 101",
        patientName: "Lê Thị Kim Hoa",
        phone: "0905 442 118",
        yob: "1985",
        visitType: "Tái khám theo hẹn",
        note: "Đo huyết áp định kỳ, xin cấp lại đơn thuốc tháng mới.",
        status: "completed",
        createdAt: new Date(Date.now() - 7200000).toISOString()
      },
      {
        id: "PK-2027-102",
        date: today,
        time: "09:00",
        serviceId: "nha-khoa",
        serviceName: "Nha khoa & Cạo vôi răng",
        fee: 250000,
        doctorId: "bs-hung",
        doctorName: "ThS.BS Lê Việt Hùng",
        room: "Phòng 201",
        patientName: "Phạm Quốc Bảo",
        phone: "0914 778 209",
        yob: "1994",
        visitType: "Khám lần đầu",
        note: "Ê buốt răng hàm dưới bên phải khi uống nước lạnh.",
        status: "in_room",
        createdAt: new Date(Date.now() - 5400000).toISOString()
      },
      {
        id: "PK-2027-103",
        date: today,
        time: "09:30",
        serviceId: "nhi-khoa",
        serviceName: "Khám Nhi khoa",
        fee: 200000,
        doctorId: "bs-thao",
        doctorName: "BS.CKI Nguyễn Thị Phương Thảo",
        room: "Phòng 102",
        patientName: "Bé Trần Gia Huy (4 tuổi)",
        phone: "0988 310 564",
        yob: "2022",
        visitType: "Khám lần đầu",
        note: "Sốt nhẹ 38 độ từ tối qua, sổ mũi ít.",
        status: "confirmed",
        createdAt: new Date(Date.now() - 3600000).toISOString()
      },
      {
        id: "PK-2027-104",
        date: today,
        time: "14:00",
        serviceId: "da-lieu",
        serviceName: "Da liễu & Soi da chuyên sâu",
        fee: 220000,
        doctorId: "bs-ngoc",
        doctorName: "BS.CKI Võ Hồng Ngọc",
        room: "Phòng 202",
        patientName: "Nguyễn Ngọc Lan",
        phone: "0935 612 904",
        yob: "1997",
        visitType: "Khám lần đầu",
        note: "Nổi mẩn đỏ hai bên má sau khi đổi sữa rửa mặt.",
        status: "pending",
        createdAt: new Date(Date.now() - 1200000).toISOString()
      }
    ];
  }

  function loadLocalDoctors() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_DOCS) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {}
    return DEFAULT_DOCTORS.map((d) => ({ ...d }));
  }

  function loadLocalAppointments() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_APPTS) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {}
    const seeded = seedAppointments();
    localStorage.setItem(STORAGE_KEY_APPTS, JSON.stringify(seeded));
    return seeded;
  }

  // Row mappers: JS camelCase <-> PostgreSQL snake_case
  function mapDoctorFromDB(row) {
    return {
      id: row.id,
      name: row.name,
      initials: row.initials,
      specialtyIds: Array.isArray(row.specialty_ids) ? row.specialty_ids : [],
      specialtyLabel: row.specialty_label,
      experience: row.experience || "",
      room: row.room,
      shift: row.shift || "08:00 – 17:30",
      available: Boolean(row.available)
    };
  }

  function mapDoctorToDB(doc) {
    return {
      id: doc.id,
      name: doc.name,
      initials: doc.initials,
      specialty_ids: doc.specialtyIds,
      specialty_label: doc.specialtyLabel,
      experience: doc.experience,
      room: doc.room,
      shift: doc.shift,
      available: doc.available
    };
  }

  function mapApptFromDB(row) {
    return {
      id: row.id,
      date: row.appointment_date,
      time: row.appointment_time,
      serviceId: row.service_id,
      serviceName: row.service_name,
      fee: Number(row.fee) || 0,
      doctorId: row.doctor_id,
      doctorName: row.doctor_name,
      room: row.room,
      patientName: row.patient_name,
      phone: row.phone,
      yob: row.yob || "",
      visitType: row.visit_type || "Khám lần đầu",
      note: row.note || "",
      status: row.status || "pending",
      createdAt: row.created_at || new Date().toISOString()
    };
  }

  function mapApptToDB(a) {
    return {
      id: a.id,
      appointment_date: a.date,
      appointment_time: a.time,
      service_id: a.serviceId,
      service_name: a.serviceName,
      fee: a.fee,
      doctor_id: a.doctorId,
      doctor_name: a.doctorName,
      room: a.room,
      patient_name: a.patientName,
      phone: a.phone,
      yob: a.yob || "",
      visit_type: a.visitType,
      note: a.note || "",
      status: a.status
    };
  }

  function getConfiguredSupabaseCreds() {
    const fileCfg = window.CLINIC_SUPABASE_CONFIG || {};
    const url = (localStorage.getItem(STORAGE_KEY_SB_URL) || fileCfg.SUPABASE_URL || "").trim();
    const key = (localStorage.getItem(STORAGE_KEY_SB_KEY) || fileCfg.SUPABASE_ANON_KEY || "").trim();
    return { url, key };
  }

  // App state
  const state = {
    doctors: loadLocalDoctors(),
    appointments: loadLocalAppointments(),
    webhookUrl: localStorage.getItem(STORAGE_KEY_WEBHOOK) || "",
    webhookLogs: [],
    sbClient: null,
    sbChannel: null,
    sbConnected: false,
    selectedServiceId: SERVICES[0].id,
    selectedDoctorId: DEFAULT_DOCTORS[0].id,
    selectedDate: getTodayISO(),
    selectedSlot: "",
    filterStatus: "all",
    searchQuery: ""
  };

  function persistLocal() {
    localStorage.setItem(STORAGE_KEY_APPTS, JSON.stringify(state.appointments));
    localStorage.setItem(STORAGE_KEY_DOCS, JSON.stringify(state.doctors));
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3400);
  }

  function updateDbStatusUI(statusMessage) {
    const pill = document.getElementById("db-status-pill");
    const txt = document.getElementById("supabase-status-text");
    if (state.sbConnected) {
      pill.classList.add("live");
      pill.innerHTML = `<i class="db-dot"></i>Supabase Live`;
      txt.textContent =
        statusMessage || "Đã kết nối Supabase PostgreSQL + Realtime (đồng bộ tự động đa thiết bị).";
    } else {
      pill.classList.remove("live");
      pill.innerHTML = `<i class="db-dot"></i>Cục bộ (Demo)`;
      txt.textContent =
        statusMessage ||
        "Chế độ hiện tại: Dữ liệu cục bộ (localStorage). Dán Project URL & Anon Key để dùng Supabase thật.";
    }
  }

  // Supabase connection & Realtime sync
  async function disconnectSupabase(notify = true) {
    if (state.sbChannel && state.sbClient) {
      try {
        await state.sbClient.removeChannel(state.sbChannel);
      } catch (_) {}
    }
    state.sbChannel = null;
    state.sbClient = null;
    state.sbConnected = false;
    localStorage.removeItem(STORAGE_KEY_SB_URL);
    localStorage.removeItem(STORAGE_KEY_SB_KEY);
    state.doctors = loadLocalDoctors();
    state.appointments = loadLocalAppointments();
    updateDbStatusUI();
    renderAll();
    if (notify) showToast("Đã chuyển về chế độ lưu cục bộ (Demo)");
  }

  async function syncFromSupabase() {
    if (!state.sbClient) return false;
    const [docsRes, apptsRes] = await Promise.all([
      state.sbClient.from("doctors").select("*").order("id", { ascending: true }),
      state.sbClient
        .from("appointments")
        .select("*")
        .order("appointment_date", { ascending: true })
        .order("appointment_time", { ascending: true })
    ]);

    if (docsRes.error) throw docsRes.error;
    if (apptsRes.error) throw apptsRes.error;

    if (docsRes.data && docsRes.data.length) {
      state.doctors = docsRes.data.map(mapDoctorFromDB);
    } else {
      // Auto-seed default doctors if table is empty
      const { error: seedDocErr } = await state.sbClient
        .from("doctors")
        .upsert(DEFAULT_DOCTORS.map(mapDoctorToDB), { onConflict: "id" });
      if (!seedDocErr) {
        state.doctors = DEFAULT_DOCTORS.map((d) => ({ ...d }));
      }
    }

    state.appointments = (apptsRes.data || []).map(mapApptFromDB);
    renderAll();
    return true;
  }

  function subscribeSupabaseRealtime() {
    if (!state.sbClient) return;
    if (state.sbChannel) {
      state.sbClient.removeChannel(state.sbChannel);
    }
    state.sbChannel = state.sbClient
      .channel("clinic-realtime-sync")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "appointments" },
        async () => {
          try {
            await syncFromSupabase();
          } catch (_) {}
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "doctors" },
        async () => {
          try {
            await syncFromSupabase();
          } catch (_) {}
        }
      )
      .subscribe();
  }

  async function connectSupabase(url, key, { save = true, silent = false } = {}) {
    if (!url || !key) {
      updateDbStatusUI();
      return false;
    }
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      updateDbStatusUI("Không tải được thư viện @supabase/supabase-js (kiểm tra kết nối mạng).");
      return false;
    }

    try {
      updateDbStatusUI("Đang kết nối tới Supabase PostgreSQL...");
      const client = window.supabase.createClient(url, key);
      state.sbClient = client;
      await syncFromSupabase();
      state.sbConnected = true;

      if (save) {
        localStorage.setItem(STORAGE_KEY_SB_URL, url);
        localStorage.setItem(STORAGE_KEY_SB_KEY, key);
      }
      subscribeSupabaseRealtime();
      updateDbStatusUI(
        `Đã kết nối Supabase Live (${state.doctors.length} bác sĩ · ${state.appointments.length} lịch hẹn) · Realtime đang bật.`
      );
      if (!silent) showToast("Kết nối Supabase thành công! Đang đồng bộ Realtime.");
      return true;
    } catch (err) {
      state.sbClient = null;
      state.sbConnected = false;
      const msg = err && err.message ? err.message : String(err);
      updateDbStatusUI(
        `Lỗi kết nối Supabase: ${msg}. Hãy đảm bảo đã chạy file supabase-schema.sql trong SQL Editor.`
      );
      if (!silent) showToast("Kết nối Supabase thất bại — kiểm tra URL/Key và SQL Schema.");
      return false;
    }
  }

  // Data operations (works seamlessly for BOTH Supabase PostgreSQL and LocalStorage)
  async function createAppointment(appt) {
    if (state.sbConnected && state.sbClient) {
      const { error } = await state.sbClient.from("appointments").insert(mapApptToDB(appt));
      if (error) {
        if (error.code === "23505") {
          await syncFromSupabase();
          const conflictErr = new Error(
            "Khung giờ này vừa có bệnh nhân khác đặt trước 1 giây (được bảo vệ bởi Unique Index PostgreSQL). Vui lòng chọn khung giờ khác."
          );
          conflictErr.isConflict = true;
          throw conflictErr;
        }
        throw new Error(`Không lưu được lên Supabase: ${error.message}`);
      }
      await syncFromSupabase();
      return appt;
    }

    state.appointments.unshift(appt);
    persistLocal();
    return appt;
  }

  async function updateAppointmentFields(apptId, fields) {
    if (state.sbConnected && state.sbClient) {
      const dbPatch = {};
      if (fields.status !== undefined) dbPatch.status = fields.status;
      if (fields.room !== undefined) dbPatch.room = fields.room;
      const { error } = await state.sbClient.from("appointments").update(dbPatch).eq("id", apptId);
      if (error) {
        showToast(`Lỗi cập nhật Supabase: ${error.message}`);
        return false;
      }
      await syncFromSupabase();
      return true;
    }

    const appt = state.appointments.find((x) => x.id === apptId);
    if (!appt) return false;
    Object.assign(appt, fields);
    persistLocal();
    return true;
  }

  async function toggleDoctorAvailability(docId) {
    const doc = state.doctors.find((d) => d.id === docId);
    if (!doc) return null;
    const nextVal = !doc.available;

    if (state.sbConnected && state.sbClient) {
      const { error } = await state.sbClient
        .from("doctors")
        .update({ available: nextVal })
        .eq("id", docId);
      if (error) {
        showToast(`Lỗi cập nhật bác sĩ trên Supabase: ${error.message}`);
        return null;
      }
      await syncFromSupabase();
      return { ...doc, available: nextVal };
    }

    doc.available = nextVal;
    persistLocal();
    return doc;
  }

  function generateAppointmentCode() {
    const rand = Math.floor(100 + Math.random() * 900);
    const seq = String(state.appointments.length + 1).padStart(3, "0");
    return state.sbConnected ? `PK-2027-${seq}${rand.toString().slice(-1)}` : `PK-2027-${101 + state.appointments.length}`;
  }

  // Webhook Dispatcher
  async function fireWebhook(eventName, appointment) {
    const payload = {
      event: eventName,
      sentAt: new Date().toISOString(),
      source: state.sbConnected ? "supabase-live" : "local-demo",
      clinic: "Phòng khám Đa khoa An Tâm",
      appointment
    };

    let delivery = "Mô phỏng cục bộ (chưa dán URL n8n)";
    if (state.webhookUrl) {
      try {
        const res = await fetch(state.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        delivery = res.ok
          ? `Đã gửi thành công tới n8n (HTTP ${res.status})`
          : `n8n phản hồi mã HTTP ${res.status}`;
      } catch (err) {
        delivery = `Không kết nối được tới URL n8n (${err.message})`;
      }
    }

    state.webhookLogs.unshift({
      time: new Date().toLocaleTimeString("vi-VN"),
      eventName,
      delivery,
      payload
    });
    if (state.webhookLogs.length > 20) state.webhookLogs.pop();
    renderWebhookLogs();
  }

  function renderWebhookLogs() {
    const countEl = document.getElementById("log-count");
    const preEl = document.getElementById("webhook-log-preview");
    const statusEl = document.getElementById("webhook-status");
    countEl.textContent = `${state.webhookLogs.length} sự kiện`;
    statusEl.textContent = state.webhookUrl
      ? `Đang kết nối Webhook: ${state.webhookUrl}`
      : "Chế độ hiện tại: Mô phỏng cục bộ (hiển thị payload JSON trực tiếp).";

    if (!state.webhookLogs.length) {
      preEl.textContent = "Chưa có sự kiện nào trong phiên này.";
      return;
    }
    const latest = state.webhookLogs[0];
    preEl.textContent = `[${latest.time}] ${latest.eventName} — ${latest.delivery}\n${JSON.stringify(
      latest.payload,
      null,
      2
    )}`;
  }

  // Booking Helpers
  function getSelectedService() {
    return SERVICES.find((s) => s.id === state.selectedServiceId) || SERVICES[0];
  }

  function getDoctorsForService(serviceId) {
    return state.doctors.filter((d) => d.specialtyIds.includes(serviceId));
  }

  function ensureValidDoctorForService() {
    const matching = getDoctorsForService(state.selectedServiceId);
    const current = matching.find((d) => d.id === state.selectedDoctorId && d.available);
    if (current) return;
    const firstAvail = matching.find((d) => d.available) || matching[0];
    state.selectedDoctorId = firstAvail ? firstAvail.id : "";
  }

  function isSlotTaken(doctorId, date, time) {
    return state.appointments.some(
      (a) => a.doctorId === doctorId && a.date === date && a.time === time && a.status !== "cancelled"
    );
  }

  function renderServices() {
    const grid = document.getElementById("service-grid");
    grid.innerHTML = SERVICES.map((s) => {
      const selected = s.id === state.selectedServiceId ? "selected" : "";
      return `
        <button type="button" class="service-card ${selected}" data-service-id="${s.id}">
          <div class="service-card-top">
            <span class="service-name">${s.name}</span>
            <span class="service-fee">${formatMoney(s.fee)}</span>
          </div>
          <span class="service-desc">${s.desc}</span>
          <span class="service-meta">Thời lượng dự kiến: ${s.duration}</span>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".service-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedServiceId = btn.dataset.serviceId;
        state.selectedSlot = "";
        ensureValidDoctorForService();
        renderBookingUI();
      });
    });
  }

  function renderDoctorPicker() {
    ensureValidDoctorForService();
    const container = document.getElementById("doctor-picker");
    const docs = getDoctorsForService(state.selectedServiceId);

    container.innerHTML = docs
      .map((doc, idx) => {
        const selected = doc.id === state.selectedDoctorId ? "selected" : "";
        const disabledAttr = doc.available ? "" : "disabled";
        const availText = doc.available ? `${doc.room} · ${doc.experience}` : "Tạm ngưng nhận lịch hôm nay";
        return `
          <button type="button" class="doc-option ${selected}" data-doc-id="${doc.id}" ${disabledAttr}>
            <div class="doc-avatar ${idx % 2 ? "alt" : ""}">${doc.initials}</div>
            <div class="doc-info">
              <strong>${doc.name}</strong>
              <span>${availText}</span>
            </div>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".doc-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDoctorId = btn.dataset.docId;
        state.selectedSlot = "";
        renderBookingUI();
      });
    });
  }

  function renderTimeSlots() {
    const doc = state.doctors.find((d) => d.id === state.selectedDoctorId);
    const docUnavailable = !doc || !doc.available;

    const renderGroup = (elId, slots) => {
      const container = document.getElementById(elId);
      container.innerHTML = slots
        .map((slot) => {
          const taken = docUnavailable || isSlotTaken(state.selectedDoctorId, state.selectedDate, slot);
          if (taken && state.selectedSlot === slot) state.selectedSlot = "";
          const selected = state.selectedSlot === slot ? "selected" : "";
          return `<button type="button" class="slot-btn ${selected}" data-slot="${slot}" ${
            taken ? "disabled" : ""
          }>${slot}</button>`;
        })
        .join("");

      container.querySelectorAll(".slot-btn:not(:disabled)").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedSlot = btn.dataset.slot;
          renderTimeSlots();
          renderSummary();
        });
      });
    };

    renderGroup("slots-morning", MORNING_SLOTS);
    renderGroup("slots-afternoon", AFTERNOON_SLOTS);
  }

  function renderSummary() {
    const service = getSelectedService();
    const doc = state.doctors.find((d) => d.id === state.selectedDoctorId);

    document.getElementById("sum-service").textContent = service.name;
    document.getElementById("sum-doctor").textContent = doc ? doc.name : "Chưa có bác sĩ trực";
    document.getElementById("sum-room").textContent = doc ? doc.room : "—";
    document.getElementById("sum-duration").textContent = service.duration;
    document.getElementById("sum-fee").textContent = formatMoney(service.fee);

    const statusPill = document.getElementById("summary-slot-status");
    const dtEl = document.getElementById("sum-datetime");
    if (state.selectedSlot) {
      dtEl.textContent = `${state.selectedSlot} · ${formatDateVN(state.selectedDate)}`;
      statusPill.textContent = "Đã chọn giờ";
    } else {
      dtEl.textContent = `Ngày ${formatDateVN(state.selectedDate)} (chưa chọn giờ)`;
      statusPill.textContent = "Chọn giờ khám";
    }

    document.getElementById("sum-prep-list").innerHTML = service.prep
      .map((line) => `<li>${line}</li>`)
      .join("");
  }

  function renderTicketQR(code) {
    const qrEl = document.getElementById("ticket-qr");
    let hash = 0;
    for (let i = 0; i < code.length; i++) {
      hash = (hash * 31 + code.charCodeAt(i)) >>> 0;
    }
    const cells = [];
    for (let i = 0; i < 25; i++) {
      const bit = ((hash >> (i % 24)) ^ (i * 7)) & 1;
      const corner = i === 0 || i === 4 || i === 20 || i === 24 || i === 12;
      cells.push(`<span class="${bit || corner ? "on" : ""}"></span>`);
    }
    qrEl.innerHTML = cells.join("");
  }

  function showConfirmedTicket(appt) {
    const card = document.getElementById("confirmed-ticket");
    document.getElementById("ticket-code").textContent = appt.id;
    renderTicketQR(appt.id);
    document.getElementById("ticket-meta").innerHTML = `
      <div><strong>Bệnh nhân:</strong> ${appt.patientName} (${appt.phone})</div>
      <div><strong>Khám:</strong> ${appt.serviceName}</div>
      <div><strong>Bác sĩ:</strong> ${appt.doctorName} · ${appt.room}</div>
      <div><strong>Giờ hẹn:</strong> ${appt.time} ngày ${formatDateVN(appt.date)}</div>
    `;
    card.classList.remove("hidden");
  }

  function renderBookingUI() {
    renderServices();
    renderDoctorPicker();
    renderTimeSlots();
    renderSummary();
  }

  // Reception Board
  function renderReceptionBoard() {
    const all = state.appointments;
    const pendingCount = all.filter((a) => a.status === "pending").length;
    const activeCount = all.filter((a) => a.status === "confirmed" || a.status === "in_room").length;
    const doneCount = all.filter((a) => a.status === "completed").length;
    const revenue = all
      .filter((a) => a.status !== "cancelled")
      .reduce((sum, a) => sum + (Number(a.fee) || 0), 0);

    document.getElementById("pending-count-badge").textContent = String(pendingCount);
    document.getElementById("kpi-total").textContent = String(all.length);
    document.getElementById("kpi-pending").textContent = String(pendingCount);
    document.getElementById("kpi-active").textContent = String(activeCount);
    document.getElementById("kpi-done").textContent = String(doneCount);
    document.getElementById("kpi-revenue").textContent = formatMoney(revenue);

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = all
      .filter((a) => (state.filterStatus === "all" ? true : a.status === state.filterStatus))
      .filter((a) => {
        if (!q) return true;
        return (
          a.id.toLowerCase().includes(q) ||
          a.patientName.toLowerCase().includes(q) ||
          a.phone.toLowerCase().includes(q) ||
          a.doctorName.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

    const tbody = document.getElementById("appointments-tbody");
    if (!filtered.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding: 32px; color: var(--muted);">
            Không tìm thấy lịch hẹn phù hợp với bộ lọc hiện tại.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered
      .map((a) => {
        const st = STATUS_META[a.status] || STATUS_META.pending;
        const roomOptions = ROOMS.map(
          (r) => `<option value="${r}" ${a.room === r ? "selected" : ""}>${r}</option>`
        ).join("");

        let actionBtns = "";
        if (a.status === "pending") {
          actionBtns = `
            <button class="mini-btn primary" data-act="confirm" data-id="${a.id}">Xác nhận lịch</button>
            <button class="mini-btn danger" data-act="cancel" data-id="${a.id}">Hủy</button>
          `;
        } else if (a.status === "confirmed") {
          actionBtns = `
            <button class="mini-btn primary" data-act="in_room" data-id="${a.id}">Gọi vào khám</button>
            <button class="mini-btn danger" data-act="cancel" data-id="${a.id}">Hủy</button>
          `;
        } else if (a.status === "in_room") {
          actionBtns = `
            <button class="mini-btn info" data-act="complete" data-id="${a.id}">Hoàn tất khám</button>
          `;
        } else {
          actionBtns = `<span class="cell-sub">Đã đóng hồ sơ</span>`;
        }

        return `
          <tr>
            <td>
              <span class="cell-strong">${a.id}</span>
              <span class="cell-sub">${a.time} · ${formatDateVN(a.date)}</span>
            </td>
            <td>
              <span class="cell-strong">${a.patientName}</span>
              <span class="cell-sub">${a.phone}${a.yob ? ` · SN ${a.yob}` : ""} · ${a.visitType}</span>
              ${a.note ? `<span class="cell-sub">Ghi chú: ${a.note}</span>` : ""}
            </td>
            <td>
              <span class="cell-strong">${a.serviceName}</span>
              <span class="cell-sub">${a.doctorName}</span>
            </td>
            <td>
              <select class="room-select" data-room-id="${a.id}" aria-label="Phòng khám">${roomOptions}</select>
              <div><span class="status-tag ${st.cls}">${st.label}</span></div>
            </td>
            <td>
              <span class="cell-strong">${formatMoney(a.fee)}</span>
            </td>
            <td>
              <div class="action-stack">${actionBtns}</div>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll(".room-select").forEach((sel) => {
      sel.addEventListener("change", async () => {
        const id = sel.dataset.roomId;
        const ok = await updateAppointmentFields(id, { room: sel.value });
        if (ok) {
          renderReceptionBoard();
          showToast(`Đã chuyển ${id} sang ${sel.value}`);
        }
      });
    });

    tbody.querySelectorAll(".mini-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const appt = state.appointments.find((x) => x.id === btn.dataset.id);
        if (!appt) return;
        const act = btn.dataset.act;
        const map = {
          confirm: {
            status: "confirmed",
            event: "appointment.confirmed",
            msg: `Đã xác nhận lịch ${appt.id} — gửi thông báo nhắc hẹn`
          },
          in_room: {
            status: "in_room",
            event: "appointment.checkin",
            msg: `Đã mời ${appt.patientName} vào ${appt.room}`
          },
          complete: {
            status: "completed",
            event: "appointment.completed",
            msg: `Hoàn tất ca khám ${appt.id}`
          },
          cancel: {
            status: "cancelled",
            event: "appointment.cancelled",
            msg: `Đã hủy lịch ${appt.id} và mở lại khung giờ`
          }
        };
        const target = map[act];
        if (!target) return;

        const ok = await updateAppointmentFields(appt.id, { status: target.status });
        if (!ok) return;
        fireWebhook(target.event, { ...appt, status: target.status });
        renderAll();
        showToast(target.msg);
      });
    });
  }

  // Doctors Roster Tab
  function renderDoctorsRoster() {
    const grid = document.getElementById("doctors-roster-grid");
    const today = getTodayISO();

    grid.innerHTML = state.doctors
      .map((doc, idx) => {
        const bookedToday = state.appointments.filter(
          (a) => a.doctorId === doc.id && a.date === today && a.status !== "cancelled"
        ).length;
        const totalSlots = MORNING_SLOTS.length + AFTERNOON_SLOTS.length;
        const statusBadge = doc.available
          ? `<span class="status-tag status-completed">Đang nhận lịch</span>`
          : `<span class="status-tag status-cancelled">Tạm ngưng nhận lịch</span>`;

        return `
          <article class="roster-card">
            <div class="roster-top">
              <div class="roster-doc-head">
                <div class="doc-avatar ${idx % 2 ? "alt" : ""}">${doc.initials}</div>
                <div>
                  <h3>${doc.name}</h3>
                  <span class="cell-sub">${doc.specialtyLabel}</span>
                </div>
              </div>
              ${statusBadge}
            </div>
            <div class="roster-meta">
              <div><span>Phòng trực</span><strong>${doc.room}</strong></div>
              <div><span>Ca làm việc</span><strong>${doc.shift}</strong></div>
              <div><span>Lịch hẹn hôm nay</span><strong>${bookedToday} / ${totalSlots} ca</strong></div>
            </div>
            <div class="roster-foot">
              <span class="cell-sub">${doc.experience}</span>
              <button type="button" class="${doc.available ? "btn-ghost" : "btn-secondary"}" data-toggle-doc="${doc.id}">
                ${doc.available ? "Tạm ngưng nhận lịch" : "Mở nhận lịch lại"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-toggle-doc]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const updated = await toggleDoctorAvailability(btn.dataset.toggleDoc);
        if (!updated) return;
        renderAll();
        showToast(
          updated.available
            ? `Đã mở lại lịch khám cho ${updated.name}`
            : `Đã tạm ngưng nhận lịch cho ${updated.name}`
        );
      });
    });
  }

  function renderAll() {
    renderBookingUI();
    renderReceptionBoard();
    renderDoctorsRoster();
  }

  // Tab switching
  function switchTab(tabName) {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });
  }

  async function downloadLocalFile(relPath, downloadName, fallbackToast) {
    try {
      const res = await fetch(relPath);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const text = await res.text();
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = downloadName;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast(`Đã tải file ${downloadName}`);
    } catch (_) {
      showToast(fallbackToast);
    }
  }

  // Init Events
  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    const dateInput = document.getElementById("booking-date");
    dateInput.value = state.selectedDate;
    dateInput.min = getTodayISO();
    dateInput.addEventListener("change", () => {
      state.selectedDate = dateInput.value || getTodayISO();
      state.selectedSlot = "";
      renderTimeSlots();
      renderSummary();
    });

    // Submit booking
    document.getElementById("booking-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("form-error");
      const submitBtn = document.getElementById("submit-booking-btn");
      errEl.textContent = "";

      const name = document.getElementById("patient-name").value.trim();
      const phone = document.getElementById("patient-phone").value.trim();
      const yob = document.getElementById("patient-yob").value.trim();
      const visitType = document.getElementById("visit-type").value;
      const note = document.getElementById("patient-note").value.trim();
      const doc = state.doctors.find((d) => d.id === state.selectedDoctorId);
      const service = getSelectedService();

      if (!doc || !doc.available) {
        errEl.textContent = "Hiện chưa có bác sĩ trống cho chuyên khoa này. Vui lòng chọn chuyên khoa khác.";
        return;
      }
      if (!state.selectedSlot) {
        errEl.textContent = "Vui lòng chọn một khung giờ khám còn trống ở Bước 2.";
        return;
      }
      if (name.length < 2) {
        errEl.textContent = "Vui lòng nhập họ và tên đầy đủ của bệnh nhân.";
        return;
      }
      if (phone.replace(/\D/g, "").length < 9) {
        errEl.textContent = "Vui lòng nhập số điện thoại hợp lệ (ít nhất 9 chữ số).";
        return;
      }
      if (isSlotTaken(doc.id, state.selectedDate, state.selectedSlot)) {
        errEl.textContent = "Khung giờ này vừa có người đặt. Vui lòng chọn giờ khác.";
        renderTimeSlots();
        return;
      }

      const newAppt = {
        id: generateAppointmentCode(),
        date: state.selectedDate,
        time: state.selectedSlot,
        serviceId: service.id,
        serviceName: service.name,
        fee: service.fee,
        doctorId: doc.id,
        doctorName: doc.name,
        room: doc.room,
        patientName: name,
        phone,
        yob,
        visitType,
        note,
        status: "pending",
        createdAt: new Date().toISOString()
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "Đang lưu lịch hẹn...";
      try {
        await createAppointment(newAppt);
        fireWebhook("appointment.created", newAppt);
        showConfirmedTicket(newAppt);
        state.selectedSlot = "";
        document.getElementById("booking-form").reset();
        renderAll();
        showToast(
          state.sbConnected
            ? `Đã lưu lên Supabase · Mã check-in ${newAppt.id}`
            : `Đặt lịch thành công · Mã check-in ${newAppt.id}`
        );
      } catch (err) {
        errEl.textContent = err.message || "Có lỗi xảy ra khi lưu lịch hẹn.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Xác nhận đặt lịch khám";
      }
    });

    document.getElementById("goto-reception-btn").addEventListener("click", () => {
      switchTab("reception");
    });

    document.getElementById("book-another-btn").addEventListener("click", () => {
      document.getElementById("confirmed-ticket").classList.add("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Reception filters & search
    document.querySelectorAll("#status-filter-pills .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.filterStatus = pill.dataset.status;
        document.querySelectorAll("#status-filter-pills .filter-pill").forEach((p) => {
          p.classList.toggle("active", p === pill);
        });
        renderReceptionBoard();
      });
    });

    document.getElementById("reception-search").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderReceptionBoard();
    });

    // Supabase drawer
    const sbDrawer = document.getElementById("supabase-drawer");
    const sbUrlInput = document.getElementById("sb-url-input");
    const sbKeyInput = document.getElementById("sb-key-input");
    const creds = getConfiguredSupabaseCreds();
    sbUrlInput.value = creds.url;
    sbKeyInput.value = creds.key;

    document.getElementById("toggle-supabase-btn").addEventListener("click", () => {
      sbDrawer.classList.toggle("hidden");
      document.getElementById("webhook-drawer").classList.add("hidden");
    });

    document.getElementById("save-supabase-btn").addEventListener("click", async () => {
      const url = sbUrlInput.value.trim();
      const key = sbKeyInput.value.trim();
      if (!url || !key) {
        updateDbStatusUI("Vui lòng nhập đủ cả Supabase Project URL và Anon Key.");
        return;
      }
      await connectSupabase(url, key, { save: true, silent: false });
    });

    document.getElementById("seed-supabase-btn").addEventListener("click", async () => {
      if (!state.sbConnected || !state.sbClient) {
        showToast("Hãy bấm 'Lưu & Kết nối' Supabase trước khi nạp dữ liệu mẫu.");
        return;
      }
      try {
        const { error: dErr } = await state.sbClient
          .from("doctors")
          .upsert(DEFAULT_DOCTORS.map(mapDoctorToDB), { onConflict: "id" });
        if (dErr) throw dErr;

        const samples = seedAppointments().map(mapApptToDB);
        const { error: aErr } = await state.sbClient
          .from("appointments")
          .upsert(samples, { onConflict: "id" });
        if (aErr) throw aErr;

        await syncFromSupabase();
        showToast("Đã nạp 4 bác sĩ & 4 lịch khám mẫu lên Supabase thành công!");
      } catch (err) {
        showToast(`Lỗi nạp dữ liệu mẫu: ${err.message}`);
      }
    });

    document.getElementById("download-sql-btn").addEventListener("click", () => {
      downloadLocalFile(
        "./supabase-schema.sql",
        "supabase-schema.sql",
        "Mở trực tiếp file supabase-schema.sql trong thư mục dự án."
      );
    });

    document.getElementById("disconnect-supabase-btn").addEventListener("click", () => {
      sbUrlInput.value = "";
      sbKeyInput.value = "";
      disconnectSupabase(true);
    });

    // Webhook drawer
    const whDrawer = document.getElementById("webhook-drawer");
    const urlInput = document.getElementById("n8n-webhook-url");
    urlInput.value = state.webhookUrl;

    document.getElementById("toggle-webhook-btn").addEventListener("click", () => {
      whDrawer.classList.toggle("hidden");
      sbDrawer.classList.add("hidden");
    });

    document.getElementById("save-webhook-btn").addEventListener("click", () => {
      state.webhookUrl = urlInput.value.trim();
      localStorage.setItem(STORAGE_KEY_WEBHOOK, state.webhookUrl);
      renderWebhookLogs();
      showToast(state.webhookUrl ? "Đã lưu Webhook n8n" : "Đã chuyển về chế độ mô phỏng cục bộ");
    });

    document.getElementById("test-webhook-btn").addEventListener("click", () => {
      fireWebhook("webhook.test", {
        id: "PK-TEST-000",
        patientName: "Bệnh nhân thử nghiệm",
        phone: "0914 000 999",
        serviceName: "Khám Nội Tổng quát",
        doctorName: "BS.CKI Trần Quang Minh",
        room: "Phòng 101",
        date: getTodayISO(),
        time: "10:00",
        status: "pending"
      });
      showToast("Đã bắn sự kiện test Webhook sang n8n");
    });

    document.getElementById("download-n8n-btn").addEventListener("click", () => {
      downloadLocalFile(
        "./n8n-clinic-booking-workflow.json",
        "n8n-clinic-booking-workflow.json",
        "Mở trực tiếp file n8n-clinic-booking-workflow.json trong thư mục dự án."
      );
    });
  }

  // Bootstrap
  bindEvents();
  renderAll();
  renderWebhookLogs();
  updateDbStatusUI();

  // Auto-connect Supabase if credentials exist in supabase-config.js or localStorage
  const initialCreds = getConfiguredSupabaseCreds();
  if (initialCreds.url && initialCreds.key) {
    connectSupabase(initialCreds.url, initialCreds.key, { save: false, silent: true });
  }
})();
