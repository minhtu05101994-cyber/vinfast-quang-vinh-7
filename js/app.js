/* VinFast Quang Vinh 7 - Vu Thu Showroom Application Logic V2.0 (31 Official Models) */
(function () {
  "use strict";

  const VEHICLES = window.VINFAST_VEHICLES || [];
  const STORE = window.VINFAST_STORE_CONFIG || {};
  const LEADS_STORAGE_KEY = "vinfast_qv7_vuthu_leads_v2";

  const REGION_META = {
    tinh: { label: "Bao tên Tuyến tỉnh", short: "Tuyến tỉnh (Vũ Thư)", feeKey: "feeTinh", onRoadKey: "onRoadTinh" },
    hp:   { label: "Bao tên Hải Phòng",  short: "Hải Phòng",          feeKey: "feeHP",   onRoadKey: "onRoadHP" },
    hn:   { label: "Bao tên Hà Nội",     short: "Hà Nội",             feeKey: "feeHN",   onRoadKey: "onRoadHN" }
  };

  const state = {
    region: "tinh",
    segment: "all",
    search: "",
    license: "all",
    pinPlan: "all",
    sort: "default",
    compareIds: [],
    selectedVehicleId: null,
    selectedColorIndex: 0
  };

  function safeRun(label, fn) {
    try { fn(); } catch (err) { console.error("[VinFastQV7] " + label + ":", err); }
  }

  function formatVnd(amount) {
    return new Intl.NumberFormat("vi-VN").format(Math.round(amount || 0)) + " đ";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getVehicleById(id) {
    return VEHICLES.find(function (v) { return v.id === id; }) || null;
  }

  function getOnRoadPrice(v, regionKey) {
    const meta = REGION_META[regionKey || state.region] || REGION_META.tinh;
    return v[meta.onRoadKey];
  }

  /* ================= 1. HERO SHOWCASE ================= */
  function initHeroShowcase() {
    const btns = document.querySelectorAll(".hero-switch-btn");
    const imgEl = document.getElementById("heroShowcaseImg");
    const nameEl = document.getElementById("heroShowcaseName");
    const specEl = document.getElementById("heroShowcaseSpec");
    if (!btns.length || !imgEl) return;

    function selectHero(id) {
      const v = getVehicleById(id);
      if (!v) return;
      imgEl.src = v.images[0].src;
      imgEl.alt = v.name;
      nameEl.textContent = v.name + " — " + formatVnd(v.price);
      specEl.textContent = "Bao tên tỉnh: " + formatVnd(v.onRoadTinh) + " · " +
        new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + "W · " + v.topSpeed + " km/h · " + v.rangeText;
      btns.forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-hero-id") === id);
      });
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () { selectHero(btn.getAttribute("data-hero-id")); });
    });

    imgEl.style.cursor = "pointer";
    imgEl.addEventListener("click", function () {
      const activeBtn = document.querySelector(".hero-switch-btn.active");
      openDetailModal(activeBtn ? activeBtn.getAttribute("data-hero-id") : "kinet-kem-pin");
    });
  }

  /* ================= 2. CATALOG FILTERING & RENDERING ================= */
  function getFilteredVehicles() {
    const q = state.search.trim().toLowerCase();
    let list = VEHICLES.filter(function (v) {
      if (state.segment !== "all" && v.segment !== state.segment) return false;
      if (state.license === "no" && v.licenseRequired) return false;
      if (state.license === "yes" && !v.licenseRequired) return false;
      if (state.pinPlan !== "all") {
        if (state.pinPlan === "doi-pin") {
          const txt = (v.pinPlanLabel + " " + v.batterySpec + " " + v.chargeTime).toLowerCase();
          if (txt.indexOf("đổi pin") === -1 && txt.indexOf("v-green") === -1) return false;
        } else if (v.pinPlan !== state.pinPlan) {
          return false;
        }
      }
      if (q) {
        const hay = [v.code, v.name, v.tagline, v.segmentLabel, v.badge, v.pinPlanLabel, v.batterySpec, v.fitFor, v.highlights.join(" ")].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") {
      list = list.slice().sort(function (a, b) { return a.price - b.price; });
    } else if (state.sort === "price-desc") {
      list = list.slice().sort(function (a, b) { return b.price - a.price; });
    } else if (state.sort === "range-desc") {
      list = list.slice().sort(function (a, b) { return b.rangeKm - a.rangeKm; });
    } else if (state.sort === "speed-desc") {
      list = list.slice().sort(function (a, b) { return b.topSpeed - a.topSpeed; });
    }
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("vehicleGrid");
    const countEl = document.getElementById("resultCountText");
    if (!grid) return;

    const rMeta = REGION_META[state.region] || REGION_META.tinh;
    const list = getFilteredVehicles();
    if (countEl) {
      countEl.textContent = "Đang hiển thị " + list.length + " / " + VEHICLES.length + " phiên bản · Khu vực bao tên: " + rMeta.short;
    }

    if (!list.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:34px;text-align:center;">' +
        '<h3 style="margin-bottom:8px;">Không tìm thấy phiên bản xe khớp bộ lọc</h3>' +
        '<button type="button" class="btn btn-primary btn-sm" id="inlineResetBtn">Hiển thị đủ 31 phiên bản</button>' +
        '</div>';
      const btn = document.getElementById("inlineResetBtn");
      if (btn) btn.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = list.map(function (v) {
      const isCompared = state.compareIds.indexOf(v.id) !== -1;
      const onRoad = getOnRoadPrice(v, state.region);
      const feeVal = v[rMeta.feeKey];
      const onRoadText = feeVal > 0 ? formatVnd(onRoad) : (formatVnd(v.price) + " (chờ phí ĐK)");

      return (
        '<article class="v-card">' +
          '<div class="v-card-media" data-open-detail="' + escapeHtml(v.id) + '">' +
            '<span class="v-badge ' + (!v.licenseRequired ? "no-license" : "") + '">' + escapeHtml(v.badge) + '</span>' +
            '<span class="v-code-pill">' + escapeHtml(v.code) + '</span>' +
            '<img src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '" loading="lazy">' +
          '</div>' +
          '<div class="v-card-body">' +
            '<div class="v-seg">' + escapeHtml(v.segmentLabel) + '</div>' +
            '<h3 class="v-name" data-open-detail="' + escapeHtml(v.id) + '">' + escapeHtml(v.name) + '</h3>' +
            '<p class="v-tagline">' + escapeHtml(v.tagline) + '</p>' +
            '<div class="v-price-box">' +
              '<div class="v-price-line">' +
                '<span class="v-price-label">Giá niêm yết:</span>' +
                '<span class="v-price-main">' + formatVnd(v.price) + '</span>' +
              '</div>' +
              '<div class="v-price-line" style="margin-top:4px;padding-top:4px;border-top:1px dashed #CBD5E1;">' +
                '<span class="v-price-label">' + escapeHtml(rMeta.label) + ':</span>' +
                '<span class="v-price-onroad">' + onRoadText + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="v-specs-mini">' +
              '<div class="v-spec-pill"><span>Quãng đường</span><strong>' + escapeHtml(v.rangeText) + '</strong></div>' +
              '<div class="v-spec-pill"><span>Tốc độ tối đa</span><strong>' + v.topSpeed + ' km/h</strong></div>' +
              '<div class="v-spec-pill"><span>Công suất tối đa</span><strong>' + new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + ' W</strong></div>' +
              '<div class="v-spec-pill"><span>Cốp / Yên xe</span><strong>' + v.trunkLiters + 'L · ' + v.seatHeightMm + ' mm</strong></div>' +
            '</div>' +
            '<div class="v-card-actions">' +
              '<button type="button" class="btn btn-primary btn-sm" data-open-detail="' + escapeHtml(v.id) + '">Chi Tiết &amp; Thông Số</button>' +
              '<button type="button" class="btn btn-outline btn-sm btn-compare ' + (isCompared ? "active" : "") + '" data-toggle-compare="' + escapeHtml(v.id) + '">' + (isCompared ? "Đã chọn" : "+ So sánh") + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    grid.querySelectorAll("[data-open-detail]").forEach(function (el) {
      el.addEventListener("click", function () { openDetailModal(el.getAttribute("data-open-detail")); });
    });
    grid.querySelectorAll("[data-toggle-compare]").forEach(function (el) {
      el.addEventListener("click", function () { toggleCompare(el.getAttribute("data-toggle-compare")); });
    });
  }

  function resetFilters() {
    state.segment = "all";
    state.search = "";
    state.license = "all";
    state.pinPlan = "all";
    state.sort = "default";
    document.querySelectorAll(".seg-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-segment") === "all");
    });
    ["searchInput", "licenseFilter", "pinPlanFilter", "sortSelect"].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.value = id === "searchInput" ? "" : (id === "sortSelect" ? "default" : "all");
    });
    renderCatalog();
  }

  function initFilters() {
    document.querySelectorAll(".region-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.region = btn.getAttribute("data-region");
        document.querySelectorAll(".region-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
        renderCatalog();
      });
    });

    document.querySelectorAll(".seg-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        state.segment = tab.getAttribute("data-segment");
        document.querySelectorAll(".seg-tab").forEach(function (t) { t.classList.toggle("active", t === tab); });
        renderCatalog();
      });
    });

    const map = [
      ["searchInput", "input", "search"],
      ["licenseFilter", "change", "license"],
      ["pinPlanFilter", "change", "pinPlan"],
      ["sortSelect", "change", "sort"]
    ];
    map.forEach(function (m) {
      const el = document.getElementById(m[0]);
      if (el) el.addEventListener(m[1], function () { state[m[2]] = el.value; renderCatalog(); });
    });

    const resetBtn = document.getElementById("resetFilterBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);
  }

  /* ================= 3. DETAILED PRODUCT MODAL ================= */
  function buildSpecTableHtml(title, rows) {
    const trs = rows.map(function (pair) {
      return '<tr><td>' + escapeHtml(pair[0]) + '</td><td>' + escapeHtml(pair[1]) + '</td></tr>';
    }).join("");
    return '<div class="spec-group-card"><div class="spec-group-head">' + escapeHtml(title) + '</div><table class="spec-table"><tbody>' + trs + '</tbody></table></div>';
  }

  function openDetailModal(vehicleId) {
    const v = getVehicleById(vehicleId);
    if (!v) return;
    state.selectedVehicleId = v.id;
    state.selectedColorIndex = 0;

    const modal = document.getElementById("detailModal");
    const segEl = document.getElementById("detailModalSeg");
    const titleEl = document.getElementById("detailModalTitle");
    const bodyEl = document.getElementById("detailModalBody");
    if (!modal || !bodyEl) return;

    segEl.textContent = "Mã bảng giá " + v.code + " · " + v.segmentLabel + " · " + v.badge;
    titleEl.textContent = v.name;

    const thumbsHtml = v.images.map(function (img, idx) {
      return '<button type="button" class="thumb-btn ' + (idx === 0 ? "active" : "") + '" data-thumb-idx="' + idx + '"><img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption) + '"></button>';
    }).join("");

    const swatchesHtml = v.colors.map(function (c, idx) {
      return '<button type="button" class="swatch-btn ' + (idx === 0 ? "active" : "") + '" data-color-idx="' + idx + '"><span class="color-dot" style="background:' + escapeHtml(c.hex) + ';"></span><span>' + escapeHtml(c.name) + '</span></button>';
    }).join("");

    const highlightsHtml = v.highlights.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("");
    const giftsHtml = (STORE.gifts || []).map(function (g) { return "<li>" + escapeHtml(g) + "</li>"; }).join("");
    const isCompared = state.compareIds.indexOf(v.id) !== -1;

    const priceTableHtml = (
      '<table class="detail-price-table">' +
        '<thead><tr><th>Khu vực đăng ký</th><th style="text-align:right;">Giá Niêm Yết</th><th style="text-align:right;">Phí ĐK đã giảm</th><th style="text-align:right;">Giá Bao Tên</th></tr></thead>' +
        '<tbody>' +
          '<tr class="hl-row"><td><strong>Tuyến tỉnh (Vũ Thư)</strong></td><td class="num">' + formatVnd(v.price) + '</td><td class="num">' + (v.feeTinh > 0 ? formatVnd(v.feeTinh) : "Chờ biểu phí") + '</td><td class="num">' + formatVnd(v.onRoadTinh) + '</td></tr>' +
          '<tr><td>Hải Phòng</td><td class="num">' + formatVnd(v.price) + '</td><td class="num">' + (v.feeHP > 0 ? formatVnd(v.feeHP) : "Chờ biểu phí") + '</td><td class="num">' + formatVnd(v.onRoadHP) + '</td></tr>' +
          '<tr><td>Hà Nội</td><td class="num">' + formatVnd(v.price) + '</td><td class="num">' + (v.feeHN > 0 ? formatVnd(v.feeHN) : "Chờ biểu phí") + '</td><td class="num">' + formatVnd(v.onRoadHN) + '</td></tr>' +
        '</tbody>' +
      '</table>'
    );

    bodyEl.innerHTML = (
      '<div class="detail-top">' +
        '<div>' +
          '<div class="gallery-main"><img id="detailMainImg" src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '"></div>' +
          '<div id="detailImgCaption" class="gallery-caption">' + escapeHtml(v.images[0].caption) + '</div>' +
          '<div class="gallery-thumbs">' + thumbsHtml + '</div>' +
          '<div style="margin-top:14px;background:#FFFBEB;border:1px solid #FDE68A;border-radius:10px;padding:12px 14px;">' +
            '<div style="font-size:12.5px;font-weight:800;color:#B45309;margin-bottom:6px;text-transform:uppercase;">Quà tặng &amp; Đặc quyền khi mua tại VinFast Quang Vinh 7:</div>' +
            '<ul class="detail-highlights" style="margin-bottom:0;">' + giftsHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div style="font-size:12px;font-weight:700;color:#1464F4;text-transform:uppercase;">Bảng giá đóng dấu Quang Vinh 7 (14/12 - 18/12/2026)</div>' +
          priceTableHtml +
          '<div class="detail-kpis">' +
            '<div class="detail-kpi"><span>Quãng đường / 1 lần sạc</span><strong>' + escapeHtml(v.rangeText) + '</strong></div>' +
            '<div class="detail-kpi"><span>Tốc độ tối đa</span><strong>' + v.topSpeed + ' km/h</strong></div>' +
            '<div class="detail-kpi"><span>Công suất (Danh định / Tối đa)</span><strong>' + v.ratedPowerW + 'W / ' + v.maxPowerW + 'W</strong></div>' +
            '<div class="detail-kpi"><span>Cốp / Chiều cao yên</span><strong>' + v.trunkLiters + 'L · ' + v.seatHeightMm + ' mm</strong></div>' +
          '</div>' +
          '<div class="color-picker-wrap">' +
            '<div class="color-picker-label">Màu sắc tùy chọn (<span id="selectedColorName">' + escapeHtml(v.colors[0].name) + '</span>):</div>' +
            '<div class="color-swatches">' + swatchesHtml + '</div>' +
          '</div>' +
          '<ul class="detail-highlights">' + highlightsHtml + '</ul>' +
          '<div class="detail-fit-box"><strong>Phù hợp nhất cho:</strong> ' + escapeHtml(v.fitFor) + '</div>' +
          '<div class="detail-cta-grid">' +
            '<button type="button" class="btn btn-primary" id="detailBookRideBtn">Đặt Lịch Lái Thử Xe Này</button>' +
            '<a href="' + escapeHtml(STORE.zaloUrl) + '" target="_blank" rel="noopener" class="btn btn-zalo">Nhắn Zalo ' + escapeHtml(STORE.hotline) + '</a>' +
            '<button type="button" class="btn btn-outline" id="detailCalcInstallmentBtn">Tính Trả Góp Mẫu Này</button>' +
            '<button type="button" class="btn btn-outline" id="detailCompareBtn">' + (isCompared ? "Đã thêm vào So sánh" : "+ Thêm vào So sánh") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<h3 class="spec-sheet-title">Bảng Thông Số Kỹ Thuật Chi Tiết — ' + escapeHtml(v.name) + '</h3>' +
      '<div class="spec-groups-grid">' +
        buildSpecTableHtml("1. Động Cơ & Khả Năng Vận Hành", v.specs.motor) +
        buildSpecTableHtml("2. Pin / Hình Thức Thuê-Đổi Pin & Sạc", v.specs.battery) +
        buildSpecTableHtml("3. Kích Thước, Trọng Lượng & Cốp Xe", v.specs.dimensions) +
        buildSpecTableHtml("4. Khung Gầm, Phanh, Công Nghệ & Bảo Hành", v.specs.chassis) +
      '</div>'
    );

    bodyEl.querySelectorAll("[data-thumb-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-thumb-idx"));
        document.getElementById("detailMainImg").src = v.images[idx].src;
        document.getElementById("detailImgCaption").textContent = v.images[idx].caption;
        bodyEl.querySelectorAll("[data-thumb-idx]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      });
    });

    bodyEl.querySelectorAll("[data-color-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-color-idx"));
        state.selectedColorIndex = idx;
        document.getElementById("selectedColorName").textContent = v.colors[idx].name;
        bodyEl.querySelectorAll("[data-color-idx]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      });
    });

    document.getElementById("detailBookRideBtn").addEventListener("click", function () {
      const selectedColor = v.colors[state.selectedColorIndex] ? v.colors[state.selectedColorIndex].name : "";
      const leadVeh = document.getElementById("leadVehicle");
      const leadNote = document.getElementById("leadNote");
      if (leadVeh) leadVeh.value = v.name;
      if (leadNote) leadNote.value = "Quan tâm " + v.name + " (Màu: " + selectedColor + ", Bao tên tuyến tỉnh: " + formatVnd(v.onRoadTinh) + "). Muốn đặt lịch lái thử và nhận quà tặng QV7.";
      closeModal("detailModal");
      document.getElementById("lien-he").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("detailCalcInstallmentBtn").addEventListener("click", function () {
      const calcVeh = document.getElementById("calcVehicleSelect");
      if (calcVeh) { calcVeh.value = v.id; updateInstallmentCalc(); }
      closeModal("detailModal");
      document.getElementById("cong-cu-tai-chinh").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("detailCompareBtn").addEventListener("click", function () {
      toggleCompare(v.id);
      this.textContent = state.compareIds.indexOf(v.id) !== -1 ? "Đã thêm vào So sánh" : "+ Thêm vào So sánh";
    });

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalId) {
    const m = document.getElementById(modalId);
    if (m) m.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ================= 4. COMPARISON TOOL ================= */
  function toggleCompare(vehicleId) {
    const idx = state.compareIds.indexOf(vehicleId);
    if (idx !== -1) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 3) {
        alert("Chỉ chọn tối đa 3 phiên bản để bảng so sánh hiển thị rõ nét nhất.");
        return;
      }
      state.compareIds.push(vehicleId);
    }
    renderCompareBar();
    renderCatalog();
  }

  function renderCompareBar() {
    const bar = document.getElementById("compareBar");
    const countEl = document.getElementById("compareCount");
    const chipsEl = document.getElementById("compareChips");
    if (!bar || !chipsEl) return;

    countEl.textContent = String(state.compareIds.length);
    bar.classList.toggle("visible", state.compareIds.length > 0);

    chipsEl.innerHTML = state.compareIds.map(function (id) {
      const v = getVehicleById(id);
      if (!v) return "";
      return '<span class="compare-chip">' + escapeHtml(v.name) + ' <button type="button" data-remove-compare="' + escapeHtml(v.id) + '">&times;</button></span>';
    }).join("");

    chipsEl.querySelectorAll("[data-remove-compare]").forEach(function (btn) {
      btn.addEventListener("click", function () { toggleCompare(btn.getAttribute("data-remove-compare")); });
    });
  }

  function openCompareModal() {
    if (state.compareIds.length < 2) {
      alert("Vui lòng chọn ít nhất 2 mẫu xe để đối chiếu thông số.");
      return;
    }
    const vehicles = state.compareIds.map(getVehicleById).filter(Boolean);
    const bodyEl = document.getElementById("compareModalBody");
    const modal = document.getElementById("compareModal");
    if (!bodyEl || !modal) return;

    function row(label, getter) {
      return '<tr><th>' + escapeHtml(label) + '</th>' + vehicles.map(function (v) { return '<td>' + getter(v) + '</td>'; }).join("") + '</tr>';
    }

    const headers = vehicles.map(function (v) {
      return '<th style="text-align:center;min-width:190px;"><img src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '"><div style="font-size:15px;font-weight:800;">' + escapeHtml(v.name) + '</div><div style="font-size:15px;font-weight:800;color:#1464F4;">' + formatVnd(v.price) + '</div></th>';
    }).join("");

    bodyEl.innerHTML = (
      '<div class="compare-table-wrap"><table class="compare-table"><thead><tr><th style="width:170px;">Tiêu chí</th>' + headers + '</tr></thead><tbody>' +
        row("Bao tên Tuyến tỉnh", function (v) { return "<strong style='color:#059669;'>" + formatVnd(v.onRoadTinh) + "</strong>"; }) +
        row("Bao tên Hải Phòng", function (v) { return formatVnd(v.onRoadHP); }) +
        row("Bao tên Hà Nội", function (v) { return formatVnd(v.onRoadHN); }) +
        row("Yêu cầu bằng lái", function (v) { return v.licenseRequired ? "Cần bằng lái A1" : "<strong style='color:#059669;'>Không cần bằng lái</strong>"; }) +
        row("Hình thức Pin", function (v) { return escapeHtml(v.pinPlanLabel); }) +
        row("Quãng đường", function (v) { return "<strong>" + escapeHtml(v.rangeText) + "</strong>"; }) +
        row("Tốc độ tối đa", function (v) { return "<strong>" + v.topSpeed + " km/h</strong>"; }) +
        row("Công suất tối đa", function (v) { return new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + " W"; }) +
        row("Thể tích cốp", function (v) { return "<strong>" + v.trunkLiters + " lít</strong>"; }) +
        row("Chiều cao yên / Trọng lượng", function (v) { return v.seatHeightMm + " mm · " + v.weightKg + " kg"; }) +
        row("Phù hợp nhất cho", function (v) { return escapeHtml(v.fitFor); }) +
      '</tbody></table></div>'
    );

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  /* ================= 5. CALCULATORS ================= */
  function updateInstallmentCalc() {
    const sel = document.getElementById("calcVehicleSelect");
    const downSel = document.getElementById("calcDownPct");
    const monthsSel = document.getElementById("calcMonths");
    const rateInput = document.getElementById("calcRate");
    if (!sel || !downSel || !monthsSel || !rateInput) return;

    const v = getVehicleById(sel.value) || VEHICLES[0];
    if (!v) return;
    const basePrice = v.onRoadTinh;
    const downPct = Number(downSel.value);
    const months = Number(monthsSel.value);
    const rateMonthly = Number(rateInput.value) / 100;

    const downPayment = basePrice * (downPct / 100);
    const loanAmount = basePrice - downPayment;
    const monthlyPay = (loanAmount * (1 + rateMonthly * months)) / months;

    document.getElementById("calcDownPctLabel").textContent = downPct + "%";
    document.getElementById("calcRateLabel").textContent = rateInput.value.replace(".", ",") + "%/tháng";
    document.getElementById("resDownPayment").textContent = formatVnd(downPayment);
    document.getElementById("resLoan").textContent = formatVnd(loanAmount);
    document.getElementById("resMonthly").textContent = formatVnd(monthlyPay);
  }

  function updateSavingsCalc() {
    const kmRange = document.getElementById("kmPerDayRange");
    if (!kmRange) return;
    const kmPerDay = Number(kmRange.value);
    const kmPerMonth = kmPerDay * 30;
    // Chuẩn Quang Vinh 7: Xe xăng 60.000đ/100km vs VinFast 9.000đ/100km
    const gasCostMonth = (kmPerMonth / 100) * 60000;
    const evCostMonth = (kmPerMonth / 100) * 9000;
    const saveYear = (gasCostMonth - evCostMonth) * 12;
    const save8Years = saveYear * 8;

    document.getElementById("kmPerDayLabel").textContent = kmPerDay + " km/ngày (" + kmPerMonth + " km/tháng)";
    document.getElementById("savGasMonthly").textContent = formatVnd(gasCostMonth) + " / tháng";
    document.getElementById("savEvMonthly").textContent = formatVnd(evCostMonth) + " / tháng";
    document.getElementById("savYearly").textContent = formatVnd(saveYear) + " / năm";
    document.getElementById("sav8Years").textContent = "Sau 8 năm sử dụng tiết kiệm khoảng " + formatVnd(save8Years) + " — mua lại được cả xe mới!";
  }

  function initCalculators() {
    const calcSel = document.getElementById("calcVehicleSelect");
    const leadSel = document.getElementById("leadVehicle");
    if (calcSel) {
      calcSel.innerHTML = VEHICLES.map(function (v) {
        return '<option value="' + escapeHtml(v.id) + '">' + escapeHtml(v.code + " - " + v.name) + ' (Bao tên tỉnh: ' + formatVnd(v.onRoadTinh) + ')</option>';
      }).join("");
      calcSel.value = "evo-grand";
      calcSel.addEventListener("change", updateInstallmentCalc);
    }
    if (leadSel) {
      leadSel.innerHTML = VEHICLES.map(function (v) {
        return '<option value="' + escapeHtml(v.name) + '">' + escapeHtml(v.code + " - " + v.name) + ' — Bao tên tỉnh: ' + formatVnd(v.onRoadTinh) + '</option>';
      }).join("");
    }
    ["calcDownPct", "calcMonths", "calcRate"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) { el.addEventListener("input", updateInstallmentCalc); el.addEventListener("change", updateInstallmentCalc); }
    });
    const kmEl = document.getElementById("kmPerDayRange");
    if (kmEl) kmEl.addEventListener("input", updateSavingsCalc);

    updateInstallmentCalc();
    updateSavingsCalc();
  }

  /* ================= 6. AI ADVISOR WIDGET (LOCAL SMART MATCHER ON 31 MODELS) ================= */
  function buildAiReply(query) {
    const q = query.toLowerCase();
    let picks = [];
    let intro = "";

    if (q.indexOf("kinet") !== -1 || q.indexOf("kyo") !== -1 || q.indexOf("viper") !== -1) {
      picks = ["kinet-kem-pin", "kyo-kem-pin", "viper-kem-pin"].map(getVehicleById).filter(Boolean);
      intro = "So sánh nhanh 3 mẫu đời mới hot nhất tại Quang Vinh 7:";
    } else if (q.indexOf("học sinh") !== -1 || q.indexOf("không bằng") !== -1 || q.indexOf("15") !== -1 || q.indexOf("amio") !== -1 || q.indexOf("zgoo") !== -1) {
      picks = VEHICLES.filter(function (v) { return !v.licenseRequired && v.onRoadTinh <= 16500000; }).slice(0, 4);
      intro = "Các mẫu xe học sinh không cần bằng lái giá bao tên tốt nhất tại Vũ Thư:";
    } else if (q.indexOf("đổi pin") !== -1 || q.indexOf("v-green") !== -1 || q.indexOf("thuê pin") !== -1) {
      picks = ["evo-thue-pin", "feliz-ii-thue-pin", "kyo-thue-pin", "viper-thue-pin", "kinet-thue-pin"].map(getVehicleById).filter(Boolean);
      intro = "Các mẫu hỗ trợ Thuê pin & Đổi pin nhanh < 2 phút tại trạm V-Green:";
    } else if (q.indexOf("khuyến mại") !== -1 || q.indexOf("quà") !== -1 || q.indexOf("ưu đãi") !== -1) {
      return "<strong>Ưu đãi độc quyền tại VinFast Quang Vinh 7:</strong><br>- Tặng 01 Bếp từ Sunhouse + 01 Mũ BH QV + Thảm để chân + Móc khóa + TTTC 6th<br>- Thẻ VIP bảo dưỡng miễn phí 3 năm (1,2 triệu)<br>- Cứu hộ miễn phí 1 năm không giới hạn bán kính 10 km (1 triệu)<br>- Hỗ trợ mất xe lên tới 50% (tối đa 20 triệu).";
    } else if (q.indexOf("đi làm") !== -1 || q.indexOf("cốp") !== -1 || q.indexOf("20") !== -1 || q.indexOf("25") !== -1 || q.indexOf("công nhân") !== -1) {
      picks = ["evo-grand", "evo-kem-pin", "feliz-2025", "feliz-2027"].map(getVehicleById).filter(Boolean);
      intro = "Gợi ý các mẫu đi làm cốp siêu rộng 34-35L, đi xa tới 262 km bán chạy nhất tại Vũ Thư:";
    } else {
      const direct = VEHICLES.filter(function (v) { return v.name.toLowerCase().indexOf(q) !== -1; });
      if (direct.length) {
        picks = direct.slice(0, 4);
        intro = "Thông tin chi tiết mẫu xe anh/chị đang tìm:";
      } else {
        picks = ["amios2", "evo-grand", "feliz-2027", "kyo-kem-pin"].map(getVehicleById).filter(Boolean);
        intro = "Em gợi ý 4 mẫu tiêu biểu theo từng tầm giá tại VinFast Quang Vinh 7 (anh/chị có thể nhắn thêm ngân sách hoặc hỏi Học sinh / Đi làm / Đổi pin):";
      }
    }

    const items = picks.map(function (v) {
      return '<div style="margin-top:6px;padding-top:6px;border-top:1px dashed #E2E8F0;">' +
        '<strong>' + escapeHtml(v.name) + '</strong><br>' +
        'Niêm yết: ' + formatVnd(v.price) + ' · Bao tên tỉnh: <strong style="color:#059669;">' + formatVnd(v.onRoadTinh) + '</strong><br>' +
        '<span style="color:#64748B;">' + escapeHtml(v.rangeText) + ' · ' + v.topSpeed + ' km/h · Cốp ' + v.trunkLiters + 'L</span><br>' +
        '<span class="ai-rec-link" data-ai-open="' + escapeHtml(v.id) + '">Xem chi tiết &amp; Thông số &rarr;</span>' +
      '</div>';
    }).join("");

    return '<div>' + escapeHtml(intro) + items + '</div>';
  }

  function initAiAdvisor() {
    const fab = document.getElementById("aiFabBtn");
    const panel = document.getElementById("aiPanel");
    const closeBtn = document.getElementById("aiCloseBtn");
    const msgsEl = document.getElementById("aiMessages");
    const form = document.getElementById("aiForm");
    const input = document.getElementById("aiInput");
    if (!fab || !panel || !msgsEl) return;

    function appendMsg(role, htmlContent) {
      const div = document.createElement("div");
      div.className = "ai-msg " + role;
      div.innerHTML = htmlContent;
      msgsEl.appendChild(div);
      div.querySelectorAll("[data-ai-open]").forEach(function (lnk) {
        lnk.addEventListener("click", function () {
          openDetailModal(lnk.getAttribute("data-ai-open"));
        });
      });
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    appendMsg("bot", "Chào anh/chị! Em là <strong>Trợ lý Tư vấn VinFast Quang Vinh 7</strong>. Anh/chị cần tìm xe cho học sinh, đi làm, đổi pin V-Green hay tầm giá bao nhiêu cứ nhắn em tra đúng bảng giá 31 phiên bản ngay nhé.");

    fab.addEventListener("click", function () { panel.classList.toggle("open"); });
    if (closeBtn) closeBtn.addEventListener("click", function () { panel.classList.remove("open"); });

    document.querySelectorAll("[data-ai-q]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const q = chip.getAttribute("data-ai-q");
        appendMsg("user", escapeHtml(q));
        appendMsg("bot", buildAiReply(q));
      });
    });

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const q = input.value.trim();
        if (!q) return;
        appendMsg("user", escapeHtml(q));
        appendMsg("bot", buildAiReply(q));
        input.value = "";
      });
    }
  }

  /* ================= 7. LEAD FORM (QUANG VINH KHTN STANDARD) ================= */
  function loadLeads() {
    try { return JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveLeads(list) {
    try { localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function updateLeadBadge() {
    const b = document.getElementById("leadCountBadge");
    if (b) b.textContent = String(loadLeads().length);
  }
  function exportLeadsCsv() {
    const leads = loadLeads();
    if (!leads.length) { alert("Chưa có KHTN nào được ghi nhận trên trình duyệt này."); return; }
    const header = ["Thời gian", "Họ tên KH", "Số điện thoại", "Địa chỉ", "Loại xe quan tâm", "Thời gian dự định mua", "Ghi chú"];
    const rows = leads.map(function (l) {
      return [l.time, l.name, l.phone, l.address, l.vehicle, l.timeline, l.note].map(function (v) {
        return '"' + String(v || "").replace(/"/g, '""') + '"';
      }).join(",");
    });
    const blob = new Blob(["\uFEFF" + header.join(",") + "\n" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "KHTN_VinFast_Quang_Vinh_7_Vu_Thu.csv";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function initLeadForm() {
    const form = document.getElementById("leadForm");
    const statusEl = document.getElementById("leadFormStatus");
    const exportBtn = document.getElementById("exportLeadsBtn");
    updateLeadBadge();
    if (exportBtn) exportBtn.addEventListener("click", exportLeadsCsv);

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const lead = {
          time: new Date().toLocaleString("vi-VN"),
          name: document.getElementById("leadName").value.trim(),
          phone: document.getElementById("leadPhone").value.trim(),
          address: document.getElementById("leadAddress").value.trim(),
          vehicle: document.getElementById("leadVehicle").value,
          timeline: document.getElementById("leadTimeline").value,
          note: document.getElementById("leadNote").value.trim()
        };
        if (!lead.name || !lead.phone) return;
        const leads = loadLeads();
        leads.unshift(lead);
        saveLeads(leads);
        updateLeadBadge();

        if (statusEl) {
          statusEl.className = "form-status success";
          statusEl.textContent = "Đã lưu thông tin khách " + lead.name + " (" + lead.phone + ") quan tâm " + lead.vehicle + ". Showroom Quang Vinh 7 sẽ liên hệ trong 5 phút.";
        }
        form.reset();
      });
    }
  }

  /* ================= 8. MODALS ================= */
  function initModals() {
    const closeDetail = document.getElementById("closeDetailModal");
    const closeCompare = document.getElementById("closeCompareModal");
    const openCompareBtn = document.getElementById("openCompareModalBtn");
    const clearCompareBtn = document.getElementById("clearCompareBtn");

    if (closeDetail) closeDetail.addEventListener("click", function () { closeModal("detailModal"); });
    if (closeCompare) closeCompare.addEventListener("click", function () { closeModal("compareModal"); });
    if (openCompareBtn) openCompareBtn.addEventListener("click", openCompareModal);
    if (clearCompareBtn) clearCompareBtn.addEventListener("click", function () { state.compareIds = []; renderCompareBar(); renderCatalog(); });

    ["detailModal", "compareModal"].forEach(function (id) {
      const m = document.getElementById(id);
      if (m) m.addEventListener("click", function (e) { if (e.target === m) closeModal(id); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeModal("detailModal"); closeModal("compareModal"); }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    safeRun("HeroShowcase", initHeroShowcase);
    safeRun("Filters", initFilters);
    safeRun("Catalog", renderCatalog);
    safeRun("Calculators", initCalculators);
    safeRun("AiAdvisor", initAiAdvisor);
    safeRun("LeadForm", initLeadForm);
    safeRun("Modals", initModals);
  });
})();
