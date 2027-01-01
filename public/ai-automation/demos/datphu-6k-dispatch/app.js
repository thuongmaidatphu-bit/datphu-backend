const STORAGE_KEY = "datphu_6k_dispatch_demo_v1";

const DEFAULT_WORKERS = [
  {
    id: "THO-01",
    fullName: "Nguyễn Văn Tùng (Chú Tùng)",
    phone: "0912 345 678",
    tradeCategory: "Điện nước & Máy bơm",
    tradeName: "Sửa điện nước & lắp máy bơm gia đình",
    district: "TP. Tuy Hòa",
    address: "Phường 7, TP. Tuy Hòa",
    etaMinutes: 15,
    baseFee: 100000,
    rating: 4.9,
    reviewCount: 68,
    isAvailable: true,
    skills: [
      "Sửa chập điện âm tường, đi lại đường dây an toàn",
      "Lắp máy bơm tăng áp Panasonic",
      "Thông tắc & thay ống nước PPR"
    ],
    inventory: [
      { id: "VT-T01-1", name: "Aptomat chống giật Panasonic 30A", price: 230000 },
      { id: "VT-T01-2", name: "Vòi rửa chén inox 304", price: 160000 },
      { id: "VT-T01-3", name: "Van giảm áp phi 27", price: 60000 }
    ]
  },
  {
    id: "THO-02",
    fullName: "Trần Quốc Hưng",
    phone: "0987 654 321",
    tradeCategory: "Điện lạnh & Máy lọc nước",
    tradeName: "Vệ sinh máy lạnh, sửa máy giặt & lọc nước",
    district: "TP. Tuy Hòa",
    address: "Phường 5, TP. Tuy Hòa",
    etaMinutes: 20,
    baseFee: 120000,
    rating: 5.0,
    reviewCount: 42,
    isAvailable: true,
    skills: [
      "Vệ sinh & nạp bổ sung gas máy lạnh",
      "Thay bộ lõi máy lọc nước RO Karofi",
      "Sửa bo mạch máy giặt, quạt hơi nước"
    ],
    inventory: [
      { id: "VT-T02-1", name: "Bộ 3 lõi lọc thô Karofi 1-2-3", price: 190000 },
      { id: "VT-T02-2", name: "Bình gas lạnh R32 (nạp bổ sung)", price: 150000 },
      { id: "VT-T02-3", name: "Tụ kích máy lạnh 35uF", price: 110000 }
    ]
  },
  {
    id: "THO-03",
    fullName: "Lê Văn Long (Long Khóa)",
    phone: "0903 112 233",
    tradeCategory: "Mở khóa khẩn cấp",
    tradeName: "Mở khóa 24/7 & lắp khóa vân tay",
    district: "TP. Tuy Hòa",
    address: "Phường 4, TP. Tuy Hòa",
    etaMinutes: 10,
    baseFee: 80000,
    rating: 4.8,
    reviewCount: 95,
    isAvailable: true,
    skills: [
      "Mở khóa cửa nhà, két sắt, xe máy 24/7",
      "Thay ổ khóa chống trộm Việt Tiệp",
      "Lắp đặt khóa điện tử vân tay"
    ],
    inventory: [
      { id: "VT-T03-1", name: "Ổ khóa treo chống cắt hợp kim", price: 180000 },
      { id: "VT-T03-2", name: "Ruột khóa cửa tay gạt Việt Tiệp", price: 140000 }
    ]
  },
  {
    id: "THO-04",
    fullName: "Phạm Minh Khoa (Kỹ sư Khoa)",
    phone: "0977 556 688",
    tradeCategory: "Đèn NLMT & Camera",
    tradeName: "Lắp đèn năng lượng mặt trời, Camera & Wi-Fi",
    district: "TX. Đông Hòa",
    address: "Hòa Vinh, TX. Đông Hòa",
    etaMinutes: 25,
    baseFee: 150000,
    rating: 4.9,
    reviewCount: 54,
    isAvailable: true,
    skills: [
      "Lắp camera Wi-Fi Imou / Ezviz xoay 360",
      "Đi dây mạng LAN & bộ phát Wi-Fi xuyên tường",
      "Lắp đèn pha năng lượng mặt trời sân vườn, vuông tôm"
    ],
    inventory: [
      { id: "VT-T04-1", name: "Thẻ nhớ chuyên dụng Camera 64GB", price: 145000 },
      { id: "VT-T04-2", name: "Chân đế sắt gắn đèn NLMT chữ U", price: 75000 }
    ]
  },
  {
    id: "THO-05",
    fullName: "Võ Đình Hải (Đội Thợ Hải)",
    phone: "0935 667 799",
    tradeCategory: "Chống thấm & Xây dựng",
    tradeName: "Chống thấm mái nhà, sơn sửa & hàn mái tôn",
    district: "Tây Hòa",
    address: "Thị trấn Phú Thứ, Tây Hòa",
    etaMinutes: 35,
    baseFee: 150000,
    rating: 4.9,
    reviewCount: 39,
    isAvailable: false,
    skills: [
      "Chống thấm sân thượng, tường nhà",
      "Gia cố, bắn vít chống bão mái tôn",
      "Sơn dặm, cải tạo nhà vệ sinh & lát gạch"
    ],
    inventory: [
      { id: "VT-T05-1", name: "Keo chống thấm Sika Multiseal", price: 135000 },
      { id: "VT-T05-2", name: "Bộ vít bắn tôn chống dột kèm ron cao su", price: 65000 }
    ]
  }
];

const DEFAULT_ORDERS = [
  {
    id: "DP-105",
    createdAt: "31/12/2026 18:10",
    customerName: "Chị Hạnh",
    customerPhone: "0934 881 209",
    district: "TP. Tuy Hòa",
    address: "118 Lê Lợi, Phường 3",
    tradeCategory: "Điện nước & Máy bơm",
    timeSlot: "Gấp trong 30 phút",
    note: "Aptomat nhà bếp nhảy liên tục khi cắm bếp từ, cần kiểm tra và thay aptomat chống giật.",
    materials: [{ name: "Aptomat chống giật Panasonic 30A", price: 230000 }],
    baseFee: 100000,
    totalAmount: 330000,
    workerId: "",
    status: "pending"
  },
  {
    id: "DP-104",
    createdAt: "31/12/2026 16:40",
    customerName: "Anh Tuấn (Tạp hóa Minh Tuấn)",
    customerPhone: "0905 774 312",
    district: "TX. Đông Hòa",
    address: "Quốc lộ 1A, Hòa Vinh",
    tradeCategory: "Đèn NLMT & Camera",
    timeSlot: "Chiều nay (14:00 - 17:00)",
    note: "Lắp thêm 1 camera góc quầy thu ngân và thay thẻ nhớ chuyên dụng.",
    materials: [{ name: "Thẻ nhớ chuyên dụng Camera 64GB", price: 145000 }],
    baseFee: 150000,
    totalAmount: 295000,
    workerId: "THO-04",
    status: "in_progress"
  },
  {
    id: "DP-103",
    createdAt: "31/12/2026 14:15",
    customerName: "Cô Thu",
    customerPhone: "0918 552 901",
    district: "TP. Tuy Hòa",
    address: "29 Nguyễn Huệ, Phường 5",
    tradeCategory: "Điện lạnh & Máy lọc nước",
    timeSlot: "Chiều nay (14:00 - 17:00)",
    note: "Vệ sinh 1 máy lạnh phòng khách và thay bộ lõi lọc thô.",
    materials: [{ name: "Bộ 3 lõi lọc thô Karofi 1-2-3", price: 190000 }],
    baseFee: 120000,
    totalAmount: 310000,
    workerId: "THO-02",
    status: "assigned"
  },
  {
    id: "DP-102",
    createdAt: "31/12/2026 09:30",
    customerName: "Chú Bình",
    customerPhone: "0982 301 664",
    district: "TP. Tuy Hòa",
    address: "Hẻm 14 Trần Hưng Đạo, Phường 4",
    tradeCategory: "Mở khóa khẩn cấp",
    timeSlot: "Gấp trong 30 phút",
    note: "Kẹt khóa cửa chính, cần mở và thay ruột khóa mới.",
    materials: [{ name: "Ruột khóa cửa tay gạt Việt Tiệp", price: 140000 }],
    baseFee: 80000,
    totalAmount: 220000,
    workerId: "THO-03",
    status: "completed"
  }
];

const STATUS_LABELS = {
  pending: "Chờ điều phối",
  assigned: "Đã giao thợ",
  in_progress: "Đang thi công",
  completed: "Hoàn thành"
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        workers: structuredClone(DEFAULT_WORKERS),
        orders: structuredClone(DEFAULT_ORDERS),
        lastWebhookEvent: null,
        webhookUrl: "",
        webhookAutoSend: false
      };
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.workers) || !Array.isArray(parsed.orders)) {
      throw new Error("Invalid state");
    }
    return {
      webhookUrl: "",
      webhookAutoSend: false,
      ...parsed
    };
  } catch {
    return {
      workers: structuredClone(DEFAULT_WORKERS),
      orders: structuredClone(DEFAULT_ORDERS),
      lastWebhookEvent: null,
      webhookUrl: "",
      webhookAutoSend: false
    };
  }
}

let state = loadState();
let currentView = "booking";
let selectedTrade = state.workers[0].tradeCategory;
let selectedMaterialIds = new Set();
let statusFilter = "all";
let searchQuery = "";

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

function formatVnd(amount) {
  return `${new Intl.NumberFormat("vi-VN").format(amount)}đ`;
}

function formatNow() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}

function getWorkerByTrade(trade) {
  return (
    state.workers.find((w) => w.tradeCategory === trade && w.isAvailable) ||
    state.workers.find((w) => w.tradeCategory === trade) ||
    state.workers[0]
  );
}

function getWorkerById(id) {
  return state.workers.find((w) => w.id === id) || null;
}

function showNotice(message) {
  const banner = document.getElementById("live-notice");
  banner.textContent = message;
  banner.hidden = false;
  clearTimeout(showNotice._timer);
  showNotice._timer = setTimeout(() => {
    banner.hidden = true;
  }, 5500);
}

function buildWebhookEvent(eventType, order) {
  const worker = getWorkerById(order.workerId);
  return {
    event: eventType,
    source: "datphu-6k-webapp",
    timestamp: new Date().toISOString(),
    order: {
      id: order.id,
      status: order.status,
      statusLabel: STATUS_LABELS[order.status],
      tradeCategory: order.tradeCategory,
      timeSlot: order.timeSlot,
      totalAmountVnd: order.totalAmount
    },
    customer: {
      name: order.customerName,
      phone: order.customerPhone,
      district: order.district,
      address: order.address,
      note: order.note
    },
    assignedWorker: worker
      ? {
          id: worker.id,
          name: worker.fullName,
          phone: worker.phone,
          etaMinutes: worker.etaMinutes
        }
      : null,
    materials: order.materials
  };
}

function setWebhookDeliveryStatus(text) {
  const el = document.getElementById("webhook-delivery-status");
  if (el) el.textContent = text;
}

async function sendWebhookToN8n(payload, isManual = false) {
  const url = (state.webhookUrl || "").trim();
  if (!url) {
    if (isManual) {
      setWebhookDeliveryStatus("Hãy nhập URL Webhook n8n trước khi bắn thử.");
    }
    return;
  }
  setWebhookDeliveryStatus("Đang gửi tới n8n…");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      setWebhookDeliveryStatus(`n8n phản hồi lỗi HTTP ${res.status}.`);
      return;
    }
    setWebhookDeliveryStatus(`Đã gửi thành công (HTTP ${res.status}) lúc ${formatNow().slice(11)}.`);
    if (isManual) {
      showNotice("Đã gửi gói JSON sự kiện tới n8n thành công.");
    }
  } catch {
    setWebhookDeliveryStatus("Không kết nối được tới n8n (kiểm tra URL hoặc cấu hình CORS trên n8n).");
  }
}

function recordAndMaybeSendWebhook(eventType, order) {
  const payload = buildWebhookEvent(eventType, order);
  state.lastWebhookEvent = payload;
  saveState();
  if (state.webhookAutoSend && state.webhookUrl.trim()) {
    void sendWebhookToN8n(payload, false);
  }
  return payload;
}

function setView(viewName) {
  currentView = viewName;
  document.querySelectorAll(".view-panel").forEach((panel) => {
    panel.hidden = panel.id !== `view-${viewName}`;
  });
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab.dataset.view === viewName));
  });
  renderAll();
}

function renderNavCounts() {
  const pendingCount = state.orders.filter((o) => o.status === "pending").length;
  const badge = document.getElementById("nav-pending-count");
  badge.textContent = String(pendingCount);
}

function renderBookingView() {
  const tradeContainer = document.getElementById("trade-options");
  tradeContainer.innerHTML = "";

  state.workers.forEach((worker) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "trade-option";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(worker.tradeCategory === selectedTrade));
    btn.innerHTML = `
      <span class="trade-title">${worker.tradeCategory}</span>
      <span class="trade-meta">Từ ${formatVnd(worker.baseFee)} · ~${worker.etaMinutes} phút</span>
    `;
    btn.addEventListener("click", () => {
      selectedTrade = worker.tradeCategory;
      selectedMaterialIds.clear();
      renderBookingView();
    });
    tradeContainer.appendChild(btn);
  });

  const activeWorker = getWorkerByTrade(selectedTrade);
  const materialContainer = document.getElementById("material-options");
  materialContainer.innerHTML = "";

  activeWorker.inventory.forEach((item) => {
    const label = document.createElement("label");
    label.className = "material-row";
    const checked = selectedMaterialIds.has(item.id);
    label.innerHTML = `
      <span class="material-left">
        <input type="checkbox" ${checked ? "checked" : ""} />
        <span>${item.name}</span>
      </span>
      <span class="material-price">${formatVnd(item.price)}</span>
    `;
    label.querySelector("input").addEventListener("change", (e) => {
      if (e.target.checked) {
        selectedMaterialIds.add(item.id);
      } else {
        selectedMaterialIds.delete(item.id);
      }
      updateEstimate();
    });
    materialContainer.appendChild(label);
  });

  updateEstimate();
  renderSelectedWorkerCard(activeWorker);
  renderRecentCustomerOrders();
}

function updateEstimate() {
  const activeWorker = getWorkerByTrade(selectedTrade);
  const materialsTotal = activeWorker.inventory
    .filter((item) => selectedMaterialIds.has(item.id))
    .reduce((sum, item) => sum + item.price, 0);
  const total = activeWorker.baseFee + materialsTotal;
  document.getElementById("booking-estimate").textContent = formatVnd(total);
}

function renderSelectedWorkerCard(worker) {
  const card = document.getElementById("selected-worker-card");
  const statusClass = worker.isAvailable ? "status-available" : "status-busy";
  const statusText = worker.isAvailable ? "Sẵn sàng nhận việc" : "Đang bận ca khác";
  card.innerHTML = `
    <div class="worker-head">
      <div>
        <h2 class="worker-name">${worker.fullName}</h2>
        <p class="worker-trade">${worker.tradeName}</p>
      </div>
      <span class="status-pill ${statusClass}">${statusText}</span>
    </div>
    <dl class="kv-list">
      <div class="kv-item">
        <dt class="kv-label">Phí kiểm tra</dt>
        <dd class="kv-value">${formatVnd(worker.baseFee)}</dd>
      </div>
      <div class="kv-item">
        <dt class="kv-label">Có mặt dự kiến</dt>
        <dd class="kv-value">~${worker.etaMinutes} phút</dd>
      </div>
      <div class="kv-item">
        <dt class="kv-label">Khu vực chính</dt>
        <dd class="kv-value">${worker.district}</dd>
      </div>
      <div class="kv-item">
        <dt class="kv-label">Đánh giá mẫu</dt>
        <dd class="kv-value">${worker.rating.toFixed(1)} / 5 (${worker.reviewCount} lượt)</dd>
      </div>
    </dl>
    <ul class="skill-list">
      ${worker.skills.map((s) => `<li>${s}</li>`).join("")}
    </ul>
  `;
}

function renderRecentCustomerOrders() {
  const container = document.getElementById("customer-recent-orders");
  const recent = state.orders.slice(0, 3);
  if (recent.length === 0) {
    container.innerHTML = `<p class="muted-text">Chưa có đơn đặt thợ nào.</p>`;
    return;
  }
  container.innerHTML = recent
    .map((order) => {
      const worker = getWorkerById(order.workerId);
      const workerText = worker ? `Thợ phụ trách: ${worker.fullName}` : "Đang chờ điều phối giao thợ";
      return `
        <div class="recent-order-item">
          <div class="recent-order-top">
            <span class="order-code">${order.id} · ${order.tradeCategory}</span>
            <span class="status-pill status-${order.status}">${STATUS_LABELS[order.status]}</span>
          </div>
          <p class="muted-text">${order.customerName} · ${order.district} · ${formatVnd(order.totalAmount)}</p>
          <p class="muted-text">${workerText}</p>
        </div>
      `;
    })
    .join("");
}

function getFilteredOrders() {
  const q = searchQuery.trim().toLowerCase();
  return state.orders.filter((order) => {
    const matchStatus = statusFilter === "all" || order.status === statusFilter;
    if (!matchStatus) return false;
    if (!q) return true;
    const haystack = [
      order.id,
      order.customerName,
      order.customerPhone,
      order.district,
      order.address,
      order.tradeCategory,
      order.note
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

function renderDispatchView() {
  const filtered = getFilteredOrders();

  // Reconcile totals against currently visible filtered orders
  const pending = filtered.filter((o) => o.status === "pending").length;
  const active = filtered.filter((o) => o.status === "assigned" || o.status === "in_progress").length;
  const completed = filtered.filter((o) => o.status === "completed").length;
  const revenue = filtered.reduce((sum, o) => sum + o.totalAmount, 0);

  const metricsEl = document.getElementById("dispatch-metrics");
  metricsEl.innerHTML = `
    <div class="metric-cell">
      <span class="metric-label">Đơn đang hiển thị</span>
      <strong class="metric-value">${filtered.length}</strong>
    </div>
    <div class="metric-cell">
      <span class="metric-label">Chờ điều phối</span>
      <strong class="metric-value">${pending}</strong>
    </div>
    <div class="metric-cell">
      <span class="metric-label">Đang xử lý</span>
      <strong class="metric-value">${active}</strong>
    </div>
    <div class="metric-cell">
      <span class="metric-label">Hoàn thành</span>
      <strong class="metric-value">${completed}</strong>
    </div>
    <div class="metric-cell">
      <span class="metric-label">Tổng giá trị đơn</span>
      <strong class="metric-value">${formatVnd(revenue)}</strong>
    </div>
  `;

  document.getElementById("filtered-count-label").textContent =
    `${filtered.length} / ${state.orders.length} đơn`;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.status === statusFilter));
  });

  const listEl = document.getElementById("orders-list");
  listEl.innerHTML = "";

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Không có đơn hàng nào khớp bộ lọc hiện tại.</div>`;
  } else {
    filtered.forEach((order) => {
      const row = document.createElement("article");
      row.className = "order-row";

      const materialSummary =
        order.materials.length > 0
          ? order.materials.map((m) => m.name).join(", ")
          : "Không đặt sẵn vật tư";

      const workerOptions = [
        `<option value="">-- Chọn thợ giao việc --</option>`,
        ...state.workers.map((w) => {
          const tag = w.isAvailable ? "Rảnh" : "Đang bận";
          const selected = order.workerId === w.id ? "selected" : "";
          return `<option value="${w.id}" ${selected}>${w.fullName} (${w.tradeCategory} · ${tag})</option>`;
        })
      ].join("");

      const statusOptions = Object.entries(STATUS_LABELS)
        .map(
          ([key, label]) =>
            `<option value="${key}" ${order.status === key ? "selected" : ""}>${label}</option>`
        )
        .join("");

      row.innerHTML = `
        <div class="order-row-top">
          <div>
            <span class="order-code">${order.id}</span> ·
            <span class="order-customer">${order.customerName}</span>
            <span class="muted-text">(${order.customerPhone})</span>
          </div>
          <span class="status-pill status-${order.status}">${STATUS_LABELS[order.status]}</span>
        </div>

        <div class="order-details">
          <span><strong>Dịch vụ:</strong> ${order.tradeCategory}</span>
          <span><strong>Khu vực:</strong> ${order.address}, ${order.district}</span>
          <span><strong>Lịch hẹn:</strong> ${order.timeSlot}</span>
          <span><strong>Vật tư:</strong> ${materialSummary}</span>
        </div>

        ${order.note ? `<p class="muted-text">Ghi chú: ${order.note}</p>` : ""}

        <div class="order-controls">
          <div class="control-col">
            <label for="worker-${order.id}">Phân công thợ 6K</label>
            <select id="worker-${order.id}" data-assign-order="${order.id}">
              ${workerOptions}
            </select>
          </div>
          <div class="control-col">
            <label for="status-${order.id}">Trạng thái đơn</label>
            <select id="status-${order.id}" data-status-order="${order.id}">
              ${statusOptions}
            </select>
          </div>
          <div class="order-amount">${formatVnd(order.totalAmount)}</div>
        </div>
      `;

      row.querySelector(`[data-assign-order="${order.id}"]`).addEventListener("change", (e) => {
        const chosenId = e.target.value;
        order.workerId = chosenId;
        if (chosenId && order.status === "pending") {
          order.status = "assigned";
        }
        recordAndMaybeSendWebhook("order.worker_assigned", order);
        const w = getWorkerById(chosenId);
        showNotice(
          w
            ? `Đã giao đơn ${order.id} cho ${w.fullName} và cập nhật gói Webhook n8n.`
            : `Đã bỏ phân công thợ cho đơn ${order.id}.`
        );
        renderAll();
      });

      row.querySelector(`[data-status-order="${order.id}"]`).addEventListener("change", (e) => {
        order.status = e.target.value;
        recordAndMaybeSendWebhook("order.status_updated", order);
        showNotice(`Đơn ${order.id} đã chuyển sang trạng thái "${STATUS_LABELS[order.status]}".`);
        renderAll();
      });

      listEl.appendChild(row);
    });
  }

  const webhookInput = document.getElementById("webhook-url-input");
  const webhookAuto = document.getElementById("webhook-auto-send");
  if (webhookInput && document.activeElement !== webhookInput) {
    webhookInput.value = state.webhookUrl || "";
  }
  if (webhookAuto) {
    webhookAuto.checked = Boolean(state.webhookAutoSend);
  }
  if (!state.webhookUrl) {
    setWebhookDeliveryStatus("Chưa cấu hình URL");
  }

  const webhookPayload =
    state.lastWebhookEvent ||
    (state.orders[0] ? buildWebhookEvent("order.created", state.orders[0]) : {});
  document.getElementById("webhook-preview").textContent = JSON.stringify(webhookPayload, null, 2);
}

function renderWorkersView() {
  const container = document.getElementById("workers-roster");
  container.innerHTML = "";

  state.workers.forEach((worker) => {
    const activeJobs = state.orders.filter(
      (o) => o.workerId === worker.id && o.status !== "completed"
    ).length;

    const row = document.createElement("article");
    row.className = "roster-row";
    row.innerHTML = `
      <div>
        <h2 class="worker-name">${worker.fullName}</h2>
        <p class="worker-trade">${worker.tradeCategory} · ${worker.address}</p>
        <p class="muted-text">SĐT: ${worker.phone} · Phí kiểm tra: ${formatVnd(worker.baseFee)} · Có mặt ~${worker.etaMinutes} phút</p>
      </div>
      <div>
        <p class="muted-text"><strong>Vật tư mang theo:</strong></p>
        <ul class="skill-list">
          ${worker.inventory.map((i) => `<li>${i.name} (${formatVnd(i.price)})</li>`).join("")}
        </ul>
      </div>
      <div class="roster-actions">
        <span class="status-pill ${worker.isAvailable ? "status-available" : "status-busy"}">
          ${worker.isAvailable ? "Sẵn sàng nhận việc" : "Đang bận"}
        </span>
        <span class="muted-text">Đang giữ ${activeJobs} đơn chưa hoàn thành</span>
        <button type="button" class="secondary-btn" data-toggle-worker="${worker.id}">
          ${worker.isAvailable ? "Chuyển sang Đang bận" : "Chuyển sang Sẵn sàng"}
        </button>
      </div>
    `;

    row.querySelector(`[data-toggle-worker="${worker.id}"]`).addEventListener("click", () => {
      worker.isAvailable = !worker.isAvailable;
      saveState();
      showNotice(
        `${worker.fullName} đã chuyển sang trạng thái "${worker.isAvailable ? "Sẵn sàng nhận việc" : "Đang bận"}".`
      );
      renderAll();
    });

    container.appendChild(row);
  });
}

function renderAll() {
  renderNavCounts();
  if (currentView === "booking") renderBookingView();
  if (currentView === "dispatch") renderDispatchView();
  if (currentView === "workers") renderWorkersView();
}

function clearFormErrors() {
  ["err-customer-name", "err-customer-phone", "err-customer-address"].forEach((id) => {
    document.getElementById(id).textContent = "";
  });
}

function initEvents() {
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => setView(tab.dataset.view));
  });

  document.querySelector("[data-view-link='booking']").addEventListener("click", (e) => {
    e.preventDefault();
    setView("booking");
  });

  document.getElementById("jump-to-dispatch").addEventListener("click", () => {
    setView("dispatch");
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      statusFilter = btn.dataset.status;
      renderDispatchView();
    });
  });

  document.getElementById("order-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderDispatchView();
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    state = {
      workers: structuredClone(DEFAULT_WORKERS),
      orders: structuredClone(DEFAULT_ORDERS),
      lastWebhookEvent: null,
      webhookUrl: state.webhookUrl || "",
      webhookAutoSend: Boolean(state.webhookAutoSend)
    };
    saveState();
    statusFilter = "all";
    searchQuery = "";
    document.getElementById("order-search").value = "";
    showNotice("Đã khôi phục dữ liệu mẫu ban đầu.");
    renderAll();
  });

  document.getElementById("webhook-url-input").addEventListener("input", (e) => {
    state.webhookUrl = e.target.value.trim();
    saveState();
    setWebhookDeliveryStatus(state.webhookUrl ? "Đã lưu URL, sẵn sàng gửi" : "Chưa cấu hình URL");
  });

  document.getElementById("webhook-auto-send").addEventListener("change", (e) => {
    state.webhookAutoSend = e.target.checked;
    saveState();
  });

  document.getElementById("test-webhook-btn").addEventListener("click", () => {
    const payload =
      state.lastWebhookEvent ||
      (state.orders[0] ? buildWebhookEvent("order.created", state.orders[0]) : null);
    if (!payload) {
      setWebhookDeliveryStatus("Chưa có dữ liệu đơn để gửi.");
      return;
    }
    void sendWebhookToN8n(payload, true);
  });

  document.getElementById("copy-webhook-btn").addEventListener("click", async () => {
    const text = document.getElementById("webhook-preview").textContent;
    try {
      await navigator.clipboard.writeText(text);
      showNotice("Đã sao chép gói JSON Webhook để dán thử vào n8n.");
    } catch {
      showNotice("Trình duyệt chặn tự sao chép; bạn có thể bôi đen khung JSON để copy.");
    }
  });

  document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormErrors();

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const district = document.getElementById("customer-district").value;
    const timeSlot = document.getElementById("time-slot").value;
    const address = document.getElementById("customer-address").value.trim();
    const note = document.getElementById("issue-note").value.trim();

    let hasError = false;
    if (!name) {
      document.getElementById("err-customer-name").textContent = "Vui lòng nhập tên người liên hệ.";
      hasError = true;
    }
    if (!phone || phone.replace(/\D/g, "").length < 9) {
      document.getElementById("err-customer-phone").textContent = "Vui lòng nhập số điện thoại hợp lệ (tối thiểu 9 số).";
      hasError = true;
    }
    if (!address) {
      document.getElementById("err-customer-address").textContent = "Vui lòng nhập địa chỉ để thợ 6K tìm đến.";
      hasError = true;
    }
    if (hasError) return;

    const activeWorker = getWorkerByTrade(selectedTrade);
    const chosenMaterials = activeWorker.inventory
      .filter((item) => selectedMaterialIds.has(item.id))
      .map((item) => ({ name: item.name, price: item.price }));

    const materialsSum = chosenMaterials.reduce((sum, item) => sum + item.price, 0);
    const maxNum = state.orders.reduce((max, o) => {
      const n = parseInt(o.id.replace(/\D/g, ""), 10);
      return Number.isNaN(n) ? max : Math.max(max, n);
    }, 105);

    const newOrder = {
      id: `DP-${maxNum + 1}`,
      createdAt: formatNow(),
      customerName: name,
      customerPhone: phone,
      district,
      address,
      tradeCategory: selectedTrade,
      timeSlot,
      note,
      materials: chosenMaterials,
      baseFee: activeWorker.baseFee,
      totalAmount: activeWorker.baseFee + materialsSum,
      workerId: "",
      status: "pending"
    };

    state.orders.unshift(newOrder);
    recordAndMaybeSendWebhook("order.created", newOrder);

    e.target.reset();
    selectedMaterialIds.clear();
    renderAll();
    showNotice(
      `Đã tạo đơn ${newOrder.id} (${formatVnd(newOrder.totalAmount)}). Mở "Bảng điều phối" để giao thợ ngay.`
    );
  });
}

initEvents();
renderAll();
