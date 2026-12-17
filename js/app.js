/* VinFast Quang Vinh 7 - Official Flagship Showcase Logic V3.0 */
(function () {
  "use strict";

  const VEHICLES = window.VINFAST_VEHICLES || [];
  const STORE = window.VINFAST_STORE_CONFIG || {};
  const LEADS_STORAGE_KEY = "vinfast_qv7_vuthu_leads_v3";

  const REGION_META = {
    tinh: { label: "Tuyến tỉnh (Vũ Thư)", feeCol: "Phí ĐK Tuyến tỉnh", onRoadCol: "Giá Bao Tên Tuyến tỉnh", feeKey: "feeTinh", onRoadKey: "onRoadTinh" },
    hp:   { label: "Hải Phòng",           feeCol: "Phí ĐK Hải Phòng",  onRoadCol: "Giá Bao Tên Hải Phòng",  feeKey: "feeHP",   onRoadKey: "onRoadHP" },
    hn:   { label: "Hà Nội",              feeCol: "Phí ĐK Hà Nội",     onRoadCol: "Giá Bao Tên Hà Nội",     feeKey: "feeHN",   onRoadKey: "onRoadHN" }
  };

  /* Grouping all 31 official Quang Vinh 7 models into the exact 3 VinFast Official Showcase Tiers */
  const STAGE_TIERS = {
    "cao-cap": [
      { label: "KLARA NEO", ids: ["klara-neo"] },
      { label: "KYO",       ids: ["kyo-kem-pin", "kyo-thue-pin"] },
      { label: "VIPER",     ids: ["viper-kem-pin", "viper-thue-pin"] },
      { label: "KINET",     ids: ["kinet-kem-pin", "kinet-thue-pin"] },
      { label: "SADIE",     ids: ["sadie-2pin"] },
      { label: "RASAD",     ids: ["rasad-2pin"] }
    ],
    "trung-cap": [
      { label: "EVO",                ids: ["evo-kem-pin", "evo-thue-pin"] },
      { label: "EVO GRAND",          ids: ["evo-grand", "evo-grand-db"] },
      { label: "EVO GRAND II",       ids: ["evo-grand-ii"] },
      { label: "EVO PREMIA",         ids: ["evo-premia", "evo-premia-limited"] },
      { label: "FELIZ 2025",         ids: ["feliz-2025"] },
      { label: "FELIZ 2027",         ids: ["feliz-2027"] },
      { label: "FELIZ II",           ids: ["feliz-ii-kem-pin", "feliz-ii-thue-pin"] }
    ],
    "pho-thong": [
      { label: "AMIO BÀN ĐẠP",       ids: ["amio-ban-dap"] },
      { label: "AMIOS",              ids: ["amios"] },
      { label: "AMIOS2",             ids: ["amios2"] },
      { label: "ZGOO",               ids: ["zgoo"] },
      { label: "FLAZZ",              ids: ["flazz"] },
      { label: "FLAZZ MAX",          ids: ["flazz-max-mua-pin", "flazz-max-thue-pin"] },
      { label: "EVO GRAND LITE",     ids: ["evo-grandlite", "evo-grandlite-db"] },
      { label: "EVO LITE",           ids: ["evo-lite-mua-pin", "evo-lite-thue-pin"] }
    ]
  };

  const state = {
    heroSlide: 0,
    tier: "pho-thong",
    groupIndex: 6, // Start on EVO GRAND LITE (just like Anh Tu's VinFast screenshot!)
    variantIndex: 0,
    region: "tinh",
    search: "",
    license: "all",
    pinPlan: "all",
    sort: "default",
    compareIds: [],
    selectedColorIndex: 0
  };

  function safeRun(name, fn) {
    try { fn(); } catch (err) { console.error("[VinFastQV7] " + name + ":", err); }
  }

  function formatVnd(amount) {
    return new Intl.NumberFormat("vi-VN").format(Math.round(amount || 0)) + " đ";
  }

  function formatMillion(amount) {
    const m = (amount / 1000000);
    return (Number.isInteger(m) ? String(m) : m.toFixed(1).replace(".", ",")) + " triệu đồng";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function getVehicleById(id) {
    return VEHICLES.find(function (v) { return v.id === id; }) || null;
  }

  /* ================= 1. HERO FULL-BLEED SLIDER ================= */
  function initHeroSlider() {
    const slides = document.querySelectorAll(".vf-slide");
    const dots = document.querySelectorAll("[data-slide-dot]");
    const prevBtn = document.getElementById("heroPrevBtn");
    const nextBtn = document.getElementById("heroNextBtn");
    if (!slides.length) return;

    function showSlide(idx) {
      state.heroSlide = (idx + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("active", i === state.heroSlide); });
      dots.forEach(function (d, i) { d.classList.toggle("active", i === state.heroSlide); });
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { showSlide(state.heroSlide - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { showSlide(state.heroSlide + 1); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () { showSlide(Number(d.getAttribute("data-slide-dot"))); });
    });

    document.querySelectorAll("[data-hero-open]").forEach(function (btn) {
      btn.addEventListener("click", function () { openDetailModal(btn.getAttribute("data-hero-open")); });
    });

    setInterval(function () { showSlide(state.heroSlide + 1); }, 7000);
  }

  /* ================= 2. SIGNATURE VINFAST 3-TIER STAGE CAROUSEL ================= */
  function getActiveStageVehicle() {
    const groups = STAGE_TIERS[state.tier] || STAGE_TIERS["pho-thong"];
    const g = groups[state.groupIndex] || groups[0];
    const id = g.ids[state.variantIndex] || g.ids[0];
    return getVehicleById(id) || VEHICLES[0];
  }

  function renderStage() {
    const groups = STAGE_TIERS[state.tier] || STAGE_TIERS["pho-thong"];
    if (state.groupIndex >= groups.length) state.groupIndex = 0;
    const activeGroup = groups[state.groupIndex];
    if (state.variantIndex >= activeGroup.ids.length) state.variantIndex = 0;
    const v = getVehicleById(activeGroup.ids[state.variantIndex]) || VEHICLES[0];

    // 1. Tier tabs active state
    document.querySelectorAll(".vf-tier-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tier") === state.tier);
    });

    // 2. Horizontal model name ribbon
    const ribbon = document.getElementById("modelRibbon");
    if (ribbon) {
      ribbon.innerHTML = groups.map(function (g, idx) {
        return '<button type="button" class="vf-ribbon-item ' + (idx === state.groupIndex ? "active" : "") + '" data-group-idx="' + idx + '">' + escapeHtml(g.label) + '</button>';
      }).join("");
      ribbon.querySelectorAll("[data-group-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.groupIndex = Number(btn.getAttribute("data-group-idx"));
          state.variantIndex = 0;
          renderStage();
        });
      });
    }

    // 3. Variant pills (if > 1 pin/edition option)
    const varBar = document.getElementById("variantBar");
    if (varBar) {
      if (activeGroup.ids.length > 1) {
        varBar.innerHTML = activeGroup.ids.map(function (vid, idx) {
          const item = getVehicleById(vid);
          if (!item) return "";
          const shortName = item.name.replace("VinFast ", "");
          return '<button type="button" class="vf-variant-pill ' + (idx === state.variantIndex ? "active" : "") + '" data-var-idx="' + idx + '">' + escapeHtml(shortName) + ' — ' + formatVnd(item.price) + '</button>';
        }).join("");
        varBar.querySelectorAll("[data-var-idx]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            state.variantIndex = Number(btn.getAttribute("data-var-idx"));
            renderStage();
          });
        });
      } else {
        varBar.innerHTML = '<span style="font-size:12.5px;color:#6B7280;font-weight:500;">' + escapeHtml(v.tagline) + '</span>';
      }
    }

    // 4. Centerpiece scooter image & bottom minimalist spec bar
    const imgEl = document.getElementById("stageMainImg");
    if (imgEl) {
      imgEl.src = v.images[0].src;
      imgEl.alt = v.name;
    }
    document.getElementById("stageSpeedNum").textContent = String(v.topSpeed);
    document.getElementById("stageRangeNum").textContent = String(v.rangeKm);
    document.getElementById("stageRangeSub").textContent = "Quãng đường 1 lần sạc (" + v.rangeText + ")";
    document.getElementById("stageTrunkNum").textContent = String(v.trunkLiters);
    document.getElementById("stagePriceListed").textContent = "Giá niêm yết " + formatMillion(v.price);
    document.getElementById("stagePriceOnRoad").textContent = v.feeTinh > 0
      ? ("Bao tên tuyến tỉnh Vũ Thư: " + formatVnd(v.onRoadTinh))
      : ("Giá kèm 2 Pin · Phí ĐK cập nhật tại Showroom");
  }

  function initStageControls() {
    document.querySelectorAll(".vf-tier-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.tier = btn.getAttribute("data-tier");
        state.groupIndex = 0;
        state.variantIndex = 0;
        renderStage();
      });
    });

    const prevBtn = document.getElementById("stagePrevBtn");
    const nextBtn = document.getElementById("stageNextBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        const groups = STAGE_TIERS[state.tier];
        state.groupIndex = (state.groupIndex - 1 + groups.length) % groups.length;
        state.variantIndex = 0;
        renderStage();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        const groups = STAGE_TIERS[state.tier];
        state.groupIndex = (state.groupIndex + 1) % groups.length;
        state.variantIndex = 0;
        renderStage();
      });
    }

    const detailBtn = document.getElementById("stageDetailBtn");
    const mainImg = document.getElementById("stageMainImg");
    if (detailBtn) detailBtn.addEventListener("click", function () { openDetailModal(getActiveStageVehicle().id); });
    if (mainImg) mainImg.addEventListener("click", function () { openDetailModal(getActiveStageVehicle().id); });

    renderStage();
  }

  /* ================= 3. FULL 31-MODEL OFFICIAL TABLE ================= */
  function renderPriceTable() {
    const tbody = document.getElementById("qvTableBody");
    if (!tbody) return;
    const rMeta = REGION_META[state.region] || REGION_META.tinh;
    document.getElementById("thFeeLabel").textContent = rMeta.feeCol;
    document.getElementById("thOnRoadLabel").textContent = rMeta.onRoadCol;

    const q = state.search.trim().toLowerCase();
    let list = VEHICLES.filter(function (v) {
      if (state.license === "no" && v.licenseRequired) return false;
      if (state.license === "yes" && !v.licenseRequired) return false;
      if (state.pinPlan !== "all") {
        if (state.pinPlan === "doi-pin") {
          const hay = (v.pinPlanLabel + " " + v.batterySpec + " " + v.chargeTime).toLowerCase();
          if (hay.indexOf("đổi pin") === -1 && hay.indexOf("v-green") === -1) return false;
        } else if (v.pinPlan !== state.pinPlan) return false;
      }
      if (q) {
        const hay = (v.code + " " + v.name + " " + v.tagline + " " + v.pinPlanLabel).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") list = list.slice().sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "price-desc") list = list.slice().sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === "speed-desc") list = list.slice().sort(function (a, b) { return b.topSpeed - a.topSpeed; });

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:28px;color:#6B7280;">Không tìm thấy mẫu xe khớp bộ lọc.</td></tr>';
      return;
    }

    tbody.innerHTML = list.map(function (v) {
      const feeVal = v[rMeta.feeKey];
      const onRoadVal = v[rMeta.onRoadKey];
      const isCmp = state.compareIds.indexOf(v.id) !== -1;
      return (
        '<tr>' +
          '<td><strong>' + escapeHtml(v.code) + '</strong></td>' +
          '<td><img class="qv-thumb" src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '" data-open-detail="' + escapeHtml(v.id) + '" loading="lazy"></td>' +
          '<td>' +
            '<div class="qv-model-link" data-open-detail="' + escapeHtml(v.id) + '">' + escapeHtml(v.name) + '</div>' +
            '<div style="margin-top:3px;">' +
              (v.licenseRequired ? '<span class="qv-tag-a1">Bằng lái A1</span> ' : '<span class="qv-tag-nolicense">Không bằng lái</span> ') +
              '<span style="font-size:12px;color:#6B7280;">' + escapeHtml(v.badge) + '</span>' +
            '</div>' +
          '</td>' +
          '<td style="font-size:12.5px;color:#374151;">' +
            '<strong>' + v.topSpeed + ' km/h</strong> · ' + escapeHtml(v.rangeText) + '<br>' +
            '<span style="color:#6B7280;">' + new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + 'W · Cốp ' + v.trunkLiters + 'L · Yên ' + v.seatHeightMm + ' mm</span>' +
          '</td>' +
          '<td class="num-col" style="font-weight:700;color:#111827;">' + formatVnd(v.price) + '</td>' +
          '<td class="num-col" style="color:#6B7280;">' + (feeVal > 0 ? formatVnd(feeVal) : "Chờ biểu phí") + '</td>' +
          '<td class="num-col" style="font-weight:800;color:#059669;">' + formatVnd(onRoadVal) + '</td>' +
          '<td style="text-align:center;white-space:nowrap;">' +
            '<button type="button" class="vf-btn vf-btn-blue vf-btn-sm" data-open-detail="' + escapeHtml(v.id) + '">Chi tiết</button> ' +
            '<button type="button" class="vf-btn vf-btn-outline vf-btn-sm" style="' + (isCmp ? "border-color:#059669;color:#059669;background:#ECFDF5;" : "") + '" data-toggle-compare="' + escapeHtml(v.id) + '">' + (isCmp ? "Đã chọn" : "+ So sánh") + '</button>' +
          '</td>' +
        '</tr>'
      );
    }).join("");

    tbody.querySelectorAll("[data-open-detail]").forEach(function (el) {
      el.addEventListener("click", function () { openDetailModal(el.getAttribute("data-open-detail")); });
    });
    tbody.querySelectorAll("[data-toggle-compare]").forEach(function (el) {
      el.addEventListener("click", function () { toggleCompare(el.getAttribute("data-toggle-compare")); });
    });

    // Also render crisp Mobile Cards for phone screens <= 768px
    const mobileWrap = document.getElementById("qvMobileCards");
    if (mobileWrap) {
      if (!list.length) {
        mobileWrap.innerHTML = '<div style="text-align:center;padding:24px;background:#FFFFFF;border-radius:10px;color:#6B7280;">Không tìm thấy mẫu xe khớp bộ lọc.</div>';
      } else {
        mobileWrap.innerHTML = list.map(function (v) {
          const onRoadVal = v[rMeta.onRoadKey];
          const isCmp = state.compareIds.indexOf(v.id) !== -1;
          return (
            '<div class="qv-mcard">' +
              '<div class="qv-mcard-top">' +
                '<img class="qv-mcard-img" src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '" data-open-detail="' + escapeHtml(v.id) + '" loading="lazy">' +
                '<div>' +
                  '<div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">' +
                    '<span style="font-size:11px;font-weight:800;color:#6B7280;">' + escapeHtml(v.code) + '</span>' +
                    (v.licenseRequired ? '<span class="qv-tag-a1">Bằng A1</span>' : '<span class="qv-tag-nolicense">Không bằng lái</span>') +
                  '</div>' +
                  '<div class="qv-model-link" style="font-size:15.5px;" data-open-detail="' + escapeHtml(v.id) + '">' + escapeHtml(v.name) + '</div>' +
                  '<div style="font-size:12px;color:#6B7280;margin-top:2px;">' + v.topSpeed + ' km/h · ' + escapeHtml(v.rangeText) + ' · Cốp ' + v.trunkLiters + 'L</div>' +
                '</div>' +
              '</div>' +
              '<div class="qv-mcard-prices">' +
                '<div><span style="color:#6B7280;display:block;font-size:11px;">Giá niêm yết</span><strong>' + formatVnd(v.price) + '</strong></div>' +
                '<div style="text-align:right;"><span style="color:#6B7280;display:block;font-size:11px;">' + escapeHtml(rMeta.onRoadCol) + '</span><strong style="color:#059669;">' + formatVnd(onRoadVal) + '</strong></div>' +
              '</div>' +
              '<div class="qv-mcard-actions">' +
                '<button type="button" class="vf-btn vf-btn-blue vf-btn-sm" data-open-detail="' + escapeHtml(v.id) + '">Xem Chi Tiết &amp; Thông Số</button>' +
                '<button type="button" class="vf-btn vf-btn-outline vf-btn-sm" style="' + (isCmp ? "border-color:#059669;color:#059669;background:#ECFDF5;" : "") + '" data-toggle-compare="' + escapeHtml(v.id) + '">' + (isCmp ? "Đã chọn" : "+ So sánh") + '</button>' +
              '</div>' +
            '</div>'
          );
        }).join("");

        mobileWrap.querySelectorAll("[data-open-detail]").forEach(function (el) {
          el.addEventListener("click", function () { openDetailModal(el.getAttribute("data-open-detail")); });
        });
        mobileWrap.querySelectorAll("[data-toggle-compare]").forEach(function (el) {
          el.addEventListener("click", function () { toggleCompare(el.getAttribute("data-toggle-compare")); });
        });
      }
    }
  }

  function initTableControls() {
    document.querySelectorAll(".region-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.region = btn.getAttribute("data-region");
        document.querySelectorAll(".region-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
        renderPriceTable();
      });
    });

    const binds = [
      ["tableSearch", "input", "search"],
      ["tableLicense", "change", "license"],
      ["tablePin", "change", "pinPlan"],
      ["tableSort", "change", "sort"]
    ];
    binds.forEach(function (b) {
      const el = document.getElementById(b[0]);
      if (el) el.addEventListener(b[1], function () { state[b[2]] = el.value; renderPriceTable(); });
    });

    renderPriceTable();
  }

  /* ================= 4. DETAILED PRODUCT MODAL ================= */
  function buildSpecTableHtml(title, rows) {
    const trs = rows.map(function (p) {
      return '<tr><td>' + escapeHtml(p[0]) + '</td><td>' + escapeHtml(p[1]) + '</td></tr>';
    }).join("");
    return '<div class="spec-group-card"><div class="spec-group-head">' + escapeHtml(title) + '</div><table class="spec-table"><tbody>' + trs + '</tbody></table></div>';
  }

  function openDetailModal(vehicleId) {
    const v = getVehicleById(vehicleId);
    if (!v) return;
    state.selectedColorIndex = 0;

    const modal = document.getElementById("detailModal");
    const segEl = document.getElementById("detailModalSeg");
    const titleEl = document.getElementById("detailModalTitle");
    const bodyEl = document.getElementById("detailModalBody");
    if (!modal || !bodyEl) return;

    segEl.textContent = "Mã " + v.code + " · " + v.segmentLabel + " · " + v.badge;
    titleEl.textContent = v.name;

    const thumbsHtml = v.images.map(function (img, idx) {
      return '<button type="button" class="thumb-btn ' + (idx === 0 ? "active" : "") + '" data-thumb-idx="' + idx + '"><img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption) + '"></button>';
    }).join("");

    const swatchesHtml = v.colors.map(function (c, idx) {
      return '<button type="button" class="swatch-btn ' + (idx === 0 ? "active" : "") + '" data-color-idx="' + idx + '"><span class="color-dot" style="background:' + escapeHtml(c.hex) + ';"></span><span>' + escapeHtml(c.name) + '</span></button>';
    }).join("");

    const highlightsHtml = v.highlights.map(function (h) { return "<li>" + escapeHtml(h) + "</li>"; }).join("");
    const giftsHtml = (STORE.gifts || []).map(function (g) { return "<li>" + escapeHtml(g) + "</li>"; }).join("");
    const isCmp = state.compareIds.indexOf(v.id) !== -1;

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
          '<div style="margin-top:14px;background:#F8FAFF;border:1px solid #DBEAFE;border-radius:6px;padding:12px 14px;">' +
            '<div style="font-size:12px;font-weight:700;color:#1464F4;margin-bottom:6px;text-transform:uppercase;">Quà tặng &amp; Đặc quyền tại VinFast Quang Vinh 7:</div>' +
            '<ul class="detail-highlights" style="margin-bottom:0;">' + giftsHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div style="font-size:12px;font-weight:700;color:#1464F4;text-transform:uppercase;">Bảng giá chính thức Quang Vinh 7 (14/12 - 18/12/2026)</div>' +
          priceTableHtml +
          '<div class="detail-kpis">' +
            '<div class="detail-kpi"><span>Quãng đường / 1 lần sạc</span><strong>' + escapeHtml(v.rangeText) + '</strong></div>' +
            '<div class="detail-kpi"><span>Tốc độ tối đa</span><strong>' + v.topSpeed + ' km/h</strong></div>' +
            '<div class="detail-kpi"><span>Công suất (Danh định / Tối đa)</span><strong>' + v.ratedPowerW + 'W / ' + v.maxPowerW + 'W</strong></div>' +
            '<div class="detail-kpi"><span>Cốp / Chiều cao yên</span><strong>' + v.trunkLiters + 'L · ' + v.seatHeightMm + ' mm</strong></div>' +
          '</div>' +
          '<div style="font-size:12.5px;font-weight:700;">Màu sắc chính hãng (<span id="selectedColorName">' + escapeHtml(v.colors[0].name) + '</span>):</div>' +
          '<div class="color-swatches">' + swatchesHtml + '</div>' +
          '<ul class="detail-highlights">' + highlightsHtml + '</ul>' +
          '<div style="background:#ECFDF5;border-left:4px solid #059669;padding:10px 13px;border-radius:4px;font-size:13px;color:#065F46;margin-bottom:14px;"><strong>Phù hợp nhất cho:</strong> ' + escapeHtml(v.fitFor) + '</div>' +
          '<div class="detail-cta-grid">' +
            '<button type="button" class="vf-btn vf-btn-blue" id="detailBookRideBtn">Đặt Lịch Lái Thử Xe Này</button>' +
            '<a href="' + escapeHtml(STORE.zaloUrl) + '" target="_blank" rel="noopener" class="vf-btn vf-btn-zalo">Zalo Minh Tú: ' + escapeHtml(STORE.hotlinePrimary || "0329.734.916") + '</a>' +
            '<button type="button" class="vf-btn vf-btn-outline" id="detailCalcInstallmentBtn">Tính Trả Góp Mẫu Này</button>' +
            '<button type="button" class="vf-btn vf-btn-outline" id="detailCompareBtn">' + (isCmp ? "Đã thêm vào So sánh" : "+ Thêm vào So sánh") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<h3 class="spec-sheet-title">Bảng Thông Số Kỹ Thuật Chi Tiết — ' + escapeHtml(v.name) + '</h3>' +
      '<div class="spec-groups-grid">' +
        buildSpecTableHtml("1. Động Cơ & Vận Hành", v.specs.motor) +
        buildSpecTableHtml("2. Pin / Hình Thức Thuê - Đổi Pin", v.specs.battery) +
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
      const color = v.colors[state.selectedColorIndex] ? v.colors[state.selectedColorIndex].name : "";
      const leadVeh = document.getElementById("leadVehicle");
      const leadNote = document.getElementById("leadNote");
      if (leadVeh) leadVeh.value = v.name;
      if (leadNote) leadNote.value = "Quan tâm " + v.name + " (Màu: " + color + ", Bao tên tuyến tỉnh: " + formatVnd(v.onRoadTinh) + "). Muốn lái thử tại Showroom Vũ Thư.";
      closeModal("detailModal");
      document.getElementById("showroom-vu-thu").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("detailCalcInstallmentBtn").addEventListener("click", function () {
      const calcVeh = document.getElementById("calcVehicleSelect");
      if (calcVeh) { calcVeh.value = v.id; updateInstallmentCalc(); }
      closeModal("detailModal");
      document.getElementById("tinh-tra-gop").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("detailCompareBtn").addEventListener("click", function () {
      toggleCompare(v.id);
      this.textContent = state.compareIds.indexOf(v.id) !== -1 ? "Đã thêm vào So sánh" : "+ Thêm vào So sánh";
    });

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ================= 5. COMPARISON TOOL ================= */
  function toggleCompare(vehicleId) {
    const idx = state.compareIds.indexOf(vehicleId);
    if (idx !== -1) state.compareIds.splice(idx, 1);
    else {
      if (state.compareIds.length >= 3) { alert("Chỉ nên chọn tối đa 3 xe để so sánh rõ nhất."); return; }
      state.compareIds.push(vehicleId);
    }
    renderCompareBar();
    renderPriceTable();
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
      return v ? '<span class="compare-chip">' + escapeHtml(v.name) + ' <button type="button" data-rm-cmp="' + escapeHtml(v.id) + '">&times;</button></span>' : "";
    }).join("");
    chipsEl.querySelectorAll("[data-rm-cmp]").forEach(function (b) {
      b.addEventListener("click", function () { toggleCompare(b.getAttribute("data-rm-cmp")); });
    });
  }

  function openCompareModal() {
    if (state.compareIds.length < 2) { alert("Chọn ít nhất 2 phiên bản để mở bảng đối chiếu."); return; }
    const list = state.compareIds.map(getVehicleById).filter(Boolean);
    const bodyEl = document.getElementById("compareModalBody");
    const modal = document.getElementById("compareModal");
    function row(lbl, fn) {
      return '<tr><th>' + escapeHtml(lbl) + '</th>' + list.map(function (v) { return '<td>' + fn(v) + '</td>'; }).join("") + '</tr>';
    }
    const headers = list.map(function (v) {
      return '<th style="text-align:center;"><img src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '"><div>' + escapeHtml(v.name) + '</div><div style="color:#1464F4;">' + formatVnd(v.price) + '</div></th>';
    }).join("");
    bodyEl.innerHTML = (
      '<div style="overflow-x:auto;"><table class="compare-table"><thead><tr><th style="width:170px;">Tiêu chí</th>' + headers + '</tr></thead><tbody>' +
        row("Bao tên Tuyến tỉnh", function (v) { return "<strong style='color:#059669;'>" + formatVnd(v.onRoadTinh) + "</strong>"; }) +
        row("Bao tên Hải Phòng", function (v) { return formatVnd(v.onRoadHP); }) +
        row("Bao tên Hà Nội", function (v) { return formatVnd(v.onRoadHN); }) +
        row("Bằng lái A1", function (v) { return v.licenseRequired ? "Cần A1" : "<strong style='color:#059669;'>Không cần</strong>"; }) +
        row("Pin / Hình thức", function (v) { return escapeHtml(v.pinPlanLabel); }) +
        row("Quãng đường", function (v) { return "<strong>" + escapeHtml(v.rangeText) + "</strong>"; }) +
        row("Tốc độ tối đa", function (v) { return "<strong>" + v.topSpeed + " km/h</strong>"; }) +
        row("Công suất tối đa", function (v) { return new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + " W"; }) +
        row("Thể tích cốp", function (v) { return "<strong>" + v.trunkLiters + " lít</strong>"; }) +
        row("Chiều cao yên / Trọng lượng", function (v) { return v.seatHeightMm + " mm · " + v.weightKg + " kg"; }) +
      '</tbody></table></div>'
    );
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  /* ================= 6. CALCULATORS ================= */
  function updateInstallmentCalc() {
    const sel = document.getElementById("calcVehicleSelect");
    const downSel = document.getElementById("calcDownPct");
    const monthsSel = document.getElementById("calcMonths");
    const rateInput = document.getElementById("calcRate");
    if (!sel) return;
    const v = getVehicleById(sel.value) || VEHICLES[0];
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
    const kmDay = Number(kmRange.value);
    const kmMonth = kmDay * 30;
    const gasMonth = (kmMonth / 100) * 60000;
    const evMonth = (kmMonth / 100) * 9000;
    const saveYear = (gasMonth - evMonth) * 12;
    document.getElementById("kmPerDayLabel").textContent = kmDay + " km/ngày (" + kmMonth + " km/tháng)";
    document.getElementById("savGasMonthly").textContent = formatVnd(gasMonth) + " / tháng";
    document.getElementById("savEvMonthly").textContent = formatVnd(evMonth) + " / tháng";
    document.getElementById("savYearly").textContent = formatVnd(saveYear) + " / năm";
    document.getElementById("sav8Years").textContent = "Sau 8 năm tiết kiệm khoảng " + formatVnd(saveYear * 8) + " (chuẩn bảng so sánh Quang Vinh 7).";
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

  /* ================= 7. FLOATING AI ADVISOR ================= */
  function buildAiReply(query) {
    const q = query.toLowerCase();
    let picks = [];
    let intro = "";
    if (q.indexOf("kinet") !== -1 || q.indexOf("kyo") !== -1 || q.indexOf("viper") !== -1) {
      picks = ["kinet-kem-pin", "kyo-kem-pin", "viper-kem-pin"].map(getVehicleById).filter(Boolean);
      intro = "Bộ 3 mẫu xe đời mới nổi bật nhất tại VinFast Quang Vinh 7:";
    } else if (q.indexOf("học sinh") !== -1 || q.indexOf("không bằng") !== -1 || q.indexOf("15") !== -1) {
      picks = ["amio-ban-dap", "zgoo", "flazz", "evo-grandlite"].map(getVehicleById).filter(Boolean);
      intro = "Top xe học sinh không cần bằng lái giá bao tên dưới 16 triệu tại Vũ Thư:";
    } else if (q.indexOf("đổi pin") !== -1 || q.indexOf("v-green") !== -1 || q.indexOf("thuê pin") !== -1) {
      picks = ["evo-thue-pin", "feliz-ii-thue-pin", "kyo-thue-pin", "viper-thue-pin", "kinet-thue-pin"].map(getVehicleById).filter(Boolean);
      intro = "Các mẫu hỗ trợ Thuê pin & Đổi pin nhanh < 2 phút tại trạm V-Green:";
    } else if (q.indexOf("đi làm") !== -1 || q.indexOf("cốp") !== -1 || q.indexOf("20") !== -1 || q.indexOf("26") !== -1) {
      picks = ["evo-grand", "evo-kem-pin", "feliz-2025", "feliz-2027"].map(getVehicleById).filter(Boolean);
      intro = "Các mẫu đi làm cốp siêu rộng 34-35L, đi xa tới 262 km bán chạy nhất:";
    } else {
      const found = VEHICLES.filter(function (v) { return v.name.toLowerCase().indexOf(q) !== -1; });
      picks = found.length ? found.slice(0, 4) : ["evo-grandlite", "evo-grand", "kyo-kem-pin", "kinet-kem-pin"].map(getVehicleById).filter(Boolean);
      intro = found.length ? "Thông tin mẫu xe anh/chị tìm:" : "Gợi ý các dòng xe nổi bật tại VinFast Quang Vinh 7:";
    }

    return '<div>' + escapeHtml(intro) + picks.map(function (v) {
      return '<div style="margin-top:6px;padding-top:6px;border-top:1px dashed #E5E7EB;">' +
        '<strong>' + escapeHtml(v.name) + '</strong><br>' +
        'Niêm yết: ' + formatVnd(v.price) + ' · Bao tên tỉnh: <strong style="color:#059669;">' + formatVnd(v.onRoadTinh) + '</strong><br>' +
        '<span class="ai-rec-link" data-ai-open="' + escapeHtml(v.id) + '">Xem chi tiết &amp; Thông số &rarr;</span>' +
      '</div>';
    }).join("") + '</div>';
  }

  function initAiAdvisor() {
    const fab = document.getElementById("aiFabBtn");
    const panel = document.getElementById("aiPanel");
    const closeBtn = document.getElementById("aiCloseBtn");
    const msgsEl = document.getElementById("aiMessages");
    const form = document.getElementById("aiForm");
    const input = document.getElementById("aiInput");
    if (!fab || !panel) return;

    function addMsg(role, html) {
      const div = document.createElement("div");
      div.className = "ai-msg " + role;
      div.innerHTML = html;
      msgsEl.appendChild(div);
      div.querySelectorAll("[data-ai-open]").forEach(function (el) {
        el.addEventListener("click", function () { openDetailModal(el.getAttribute("data-ai-open")); });
      });
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    addMsg("bot", "Chào anh/chị! Em là <strong>Trợ lý Tư vấn VinFast Quang Vinh 7</strong>. Anh/chị cần tư vấn xe học sinh, đi làm, đổi pin V-Green hay so sánh dòng nào cứ nhắn em nhé.");
    fab.addEventListener("click", function () { panel.classList.toggle("open"); });
    if (closeBtn) closeBtn.addEventListener("click", function () { panel.classList.remove("open"); });

    document.querySelectorAll("[data-ai-q]").forEach(function (c) {
      c.addEventListener("click", function () {
        const q = c.getAttribute("data-ai-q");
        addMsg("user", escapeHtml(q));
        addMsg("bot", buildAiReply(q));
      });
    });

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const q = input.value.trim();
        if (!q) return;
        addMsg("user", escapeHtml(q));
        addMsg("bot", buildAiReply(q));
        input.value = "";
      });
    }
  }

  /* ================= 8. LEAD FORM & MODALS ================= */
  function loadLeads() {
    try { return JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveLeads(list) { try { localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(list)); } catch (e) {} }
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
    a.href = url; a.download = "KHTN_VinFast_Quang_Vinh_7_Vu_Thu.csv";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function initLeadAndModals() {
    updateLeadBadge();
    const exportBtn = document.getElementById("exportLeadsBtn");
    if (exportBtn) exportBtn.addEventListener("click", exportLeadsCsv);

    const form = document.getElementById("leadForm");
    const statusEl = document.getElementById("leadFormStatus");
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

    const closeDetail = document.getElementById("closeDetailModal");
    const closeCompare = document.getElementById("closeCompareModal");
    const openCompareBtn = document.getElementById("openCompareModalBtn");
    const clearCompareBtn = document.getElementById("clearCompareBtn");
    if (closeDetail) closeDetail.addEventListener("click", function () { closeModal("detailModal"); });
    if (closeCompare) closeCompare.addEventListener("click", function () { closeModal("compareModal"); });
    if (openCompareBtn) openCompareBtn.addEventListener("click", openCompareModal);
    if (clearCompareBtn) clearCompareBtn.addEventListener("click", function () { state.compareIds = []; renderCompareBar(); renderPriceTable(); });

    ["detailModal", "compareModal"].forEach(function (id) {
      const m = document.getElementById(id);
      if (m) m.addEventListener("click", function (e) { if (e.target === m) closeModal(id); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeModal("detailModal"); closeModal("compareModal"); }
    });
  }

  /* ================= 9. MOBILE DRAWER & TOUCH SWIPE ================= */
  function attachHorizontalSwipe(el, onLeft, onRight) {
    if (!el) return;
    let startX = 0;
    let startY = 0;
    el.addEventListener("touchstart", function (e) {
      if (!e.touches || !e.touches.length) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onLeft();
        else onRight();
      }
    }, { passive: true });
  }

  function initMobileExperience() {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () { drawer.classList.toggle("open"); });
      drawer.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { drawer.classList.remove("open"); });
      });
    }

    const stageCanvas = document.querySelector(".vf-stage-canvas");
    attachHorizontalSwipe(stageCanvas, function () {
      const btn = document.getElementById("stageNextBtn");
      if (btn) btn.click();
    }, function () {
      const btn = document.getElementById("stagePrevBtn");
      if (btn) btn.click();
    });

    const heroEl = document.getElementById("top");
    attachHorizontalSwipe(heroEl, function () {
      const btn = document.getElementById("heroNextBtn");
      if (btn) btn.click();
    }, function () {
      const btn = document.getElementById("heroPrevBtn");
      if (btn) btn.click();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    safeRun("HeroSlider", initHeroSlider);
    safeRun("StageCarousel", initStageControls);
    safeRun("PriceTable", initTableControls);
    safeRun("Calculators", initCalculators);
    safeRun("AiAdvisor", initAiAdvisor);
    safeRun("LeadAndModals", initLeadAndModals);
    safeRun("MobileExperience", initMobileExperience);
  });
})();
