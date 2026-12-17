/* VinFast Quang Vinh 7 - Official VinFast Interactive Logic V4.0 */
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

  const STAGE_TIERS = {
    "cao-cap": [
      { label: "RASAD",     ids: ["rasad-2pin"] },
      { label: "SADIE",     ids: ["sadie-2pin"] },
      { label: "VIPER",     ids: ["viper-thue-pin", "viper-kem-pin"] },
      { label: "KINET",     ids: ["kinet-thue-pin", "kinet-kem-pin"] },
      { label: "KLARA NEO", ids: ["klara-neo"] }
    ],
    "trung-cap": [
      { label: "EVO GRAND II", ids: ["evo-grand-ii"] },
      { label: "EVO GRAND",    ids: ["evo-grand", "evo-grand-db"] },
      { label: "EVO PREMIA",   ids: ["evo-premia", "evo-premia-limited"] },
      { label: "EVO",          ids: ["evo-thue-pin", "evo-kem-pin"] },
      { label: "KYO",          ids: ["kyo-thue-pin", "kyo-kem-pin"] },
      { label: "FELIZ 2027",   ids: ["feliz-2027"] },
      { label: "FELIZ II",     ids: ["feliz-ii-thue-pin", "feliz-ii-kem-pin"] },
      { label: "FELIZ 2025",   ids: ["feliz-2025"] }
    ],
    "pho-thong": [
      { label: "EVO GRAND LITE", ids: ["evo-grandlite", "evo-grandlite-db"] },
      { label: "EVO LITE",       ids: ["evo-lite-thue-pin", "evo-lite-mua-pin"] },
      { label: "FLAZZ MAX",      ids: ["flazz-max-thue-pin", "flazz-max-mua-pin"] },
      { label: "FLAZZ",          ids: ["flazz"] },
      { label: "ZGOO",           ids: ["zgoo"] },
      { label: "AMIOS2",         ids: ["amios2"] },
      { label: "AMIOS",          ids: ["amios"] },
      { label: "AMIO BÀN ĐẠP",   ids: ["amio-ban-dap"] }
    ]
  };

  const state = {
    heroSlide: 0,
    tier: "trung-cap",
    groupIndex: 0,
    variantIndex: 0,
    stageColorIndex: 0,
    megaTier: "cao-cap",
    region: "tinh",
    catalogSeg: "all",
    search: "",
    sort: "default",
    viewMode: "grid",
    compareIds: [],
    selectedColorIndex: 0
  };

  function safeRun(name, fn) {
    try { fn(); } catch (err) { console.error("[VinFastQV7] " + name + ":", err); }
  }

  function formatVnd(amount) {
    return new Intl.NumberFormat("vi-VN").format(Math.round(amount || 0)) + "\u00A0đ";
  }

  function formatMillion(amount) {
    const m = amount / 1000000;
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

  /* ================= 1. MEGA MENU ("XE MÁY ĐIỆN") ================= */
  function renderMegaGrid() {
    const grid = document.getElementById("megaMenuGrid");
    if (!grid) return;
    const groups = STAGE_TIERS[state.megaTier] || STAGE_TIERS["cao-cap"];
    document.querySelectorAll(".vf-mega-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-mega-tier") === state.megaTier);
    });
    grid.innerHTML = groups.map(function (g) {
      const v = getVehicleById(g.ids[0]);
      if (!v) return "";
      return (
        '<div class="vf-mega-item" data-mega-open="' + escapeHtml(v.id) + '">' +
          '<img src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '">' +
          '<strong>' + escapeHtml(g.label) + '</strong>' +
          '<span>Từ ' + formatVnd(v.price) + '</span>' +
        '</div>'
      );
    }).join("");

    grid.querySelectorAll("[data-mega-open]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeMegaMenu();
        openDetailModal(el.getAttribute("data-mega-open"));
      });
    });
  }

  function closeMegaMenu() {
    const menu = document.getElementById("vfMegaMenu");
    const trig = document.getElementById("megaMenuTrigger");
    if (menu) { menu.classList.remove("open"); menu.setAttribute("aria-hidden", "true"); }
    if (trig) { trig.classList.remove("open"); trig.setAttribute("aria-expanded", "false"); }
  }

  function initMegaMenu() {
    const menu = document.getElementById("vfMegaMenu");
    const trig = document.getElementById("megaMenuTrigger");
    if (!menu || !trig) return;

    renderMegaGrid();
    trig.addEventListener("click", function (e) {
      e.stopPropagation();
      const willOpen = !menu.classList.contains("open");
      if (willOpen) {
        menu.classList.add("open");
        menu.setAttribute("aria-hidden", "false");
        trig.classList.add("open");
        trig.setAttribute("aria-expanded", "true");
      } else {
        closeMegaMenu();
      }
    });

    document.querySelectorAll(".vf-mega-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        state.megaTier = tab.getAttribute("data-mega-tier");
        renderMegaGrid();
      });
    });

    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMegaMenu);
    });

    document.addEventListener("click", function (e) {
      const header = document.getElementById("vfHeader");
      if (header && !header.contains(e.target)) closeMegaMenu();
    });
  }

  /* ================= 2. HERO FULL-BLEED SLIDER ================= */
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

    setInterval(function () { showSlide(state.heroSlide + 1); }, 7500);
  }

  /* ================= 3. OFFICIAL VINFAST VEHICLE STAGE ================= */
  function getActiveStageVehicle() {
    const groups = STAGE_TIERS[state.tier] || STAGE_TIERS["trung-cap"];
    const g = groups[state.groupIndex] || groups[0];
    const id = g.ids[state.variantIndex] || g.ids[0];
    return getVehicleById(id) || VEHICLES[0];
  }

  function renderStage() {
    const groups = STAGE_TIERS[state.tier] || STAGE_TIERS["trung-cap"];
    if (state.groupIndex >= groups.length) state.groupIndex = 0;
    const activeGroup = groups[state.groupIndex];
    if (state.variantIndex >= activeGroup.ids.length) state.variantIndex = 0;
    const v = getVehicleById(activeGroup.ids[state.variantIndex]) || VEHICLES[0];

    const colors = Array.isArray(v.colors) && v.colors.length ? v.colors : [{ name: "Mặc định", hex: "#111827" }];
    if (state.stageColorIndex >= colors.length) state.stageColorIndex = 0;
    const activeColor = colors[state.stageColorIndex];

    document.querySelectorAll(".vf-tier-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tier") === state.tier);
    });

    const ribbon = document.getElementById("modelRibbon");
    if (ribbon) {
      ribbon.innerHTML = groups.map(function (g, idx) {
        return '<button type="button" class="vf-ribbon-item ' + (idx === state.groupIndex ? "active" : "") + '" data-group-idx="' + idx + '">' + escapeHtml(g.label) + '</button>';
      }).join("");
      ribbon.querySelectorAll("[data-group-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.groupIndex = Number(btn.getAttribute("data-group-idx"));
          state.variantIndex = 0;
          state.stageColorIndex = 0;
          renderStage();
        });
      });
    }

    const colorBar = document.getElementById("stageColorBar");
    if (colorBar) {
      colorBar.innerHTML = colors.map(function (c, idx) {
        const active = idx === state.stageColorIndex;
        return '<button type="button" class="vf-swatch-pill ' + (active ? "active" : "") + '" aria-pressed="' + (active ? "true" : "false") + '" data-stage-color="' + idx + '" title="' + escapeHtml(c.name) + '">' +
          '<span class="dot" style="background:' + escapeHtml(c.hex) + ';"></span>' +
          '<span class="lbl">' + escapeHtml(c.name) + '</span>' +
        '</button>';
      }).join("");
      colorBar.querySelectorAll("[data-stage-color]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.stageColorIndex = Number(btn.getAttribute("data-stage-color"));
          renderStage();
        });
      });
    }

    const varBar = document.getElementById("variantBar");
    if (varBar) {
      if (activeGroup.ids.length > 1) {
        varBar.innerHTML = activeGroup.ids.map(function (vid, idx) {
          const item = getVehicleById(vid);
          if (!item) return "";
          const label = item.pinPlan === "thue-pin" ? "Thuê Pin" : (item.name.indexOf("DB") !== -1 ? "Bản Đặc Biệt" : "Mua Kèm Pin");
          return '<button type="button" class="vf-variant-pill ' + (idx === state.variantIndex ? "active" : "") + '" data-var-idx="' + idx + '">' + escapeHtml(label) + ' · ' + formatVnd(item.price) + '</button>';
        }).join("");
        varBar.querySelectorAll("[data-var-idx]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            state.variantIndex = Number(btn.getAttribute("data-var-idx"));
            state.stageColorIndex = 0;
            renderStage();
          });
        });
      } else {
        varBar.innerHTML = "";
      }
    }

    const imgEl = document.getElementById("stageMainImg");
    if (imgEl) {
      imgEl.src = (activeColor && activeColor.img) ? activeColor.img : v.images[0].src;
      imgEl.alt = v.name + (activeColor ? " - " + activeColor.name : "");
    }
    document.getElementById("stageSpeedNum").textContent = String(v.topSpeed);
    document.getElementById("stageRangeNum").textContent = String(v.rangeKm);
    document.getElementById("stageRangeSub").textContent = "Quãng đường (" + v.rangeText + ")";
    document.getElementById("stagePowerNum").textContent = new Intl.NumberFormat("vi-VN").format(v.maxPowerW);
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
        state.stageColorIndex = 0;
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
        state.stageColorIndex = 0;
        renderStage();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        const groups = STAGE_TIERS[state.tier];
        state.groupIndex = (state.groupIndex + 1) % groups.length;
        state.variantIndex = 0;
        state.stageColorIndex = 0;
        renderStage();
      });
    }

    const detailBtn = document.getElementById("stageDetailBtn");
    const mainImg = document.getElementById("stageMainImg");
    if (detailBtn) detailBtn.addEventListener("click", function () { openDetailModal(getActiveStageVehicle().id, state.stageColorIndex); });
    if (mainImg) mainImg.addEventListener("click", function () { openDetailModal(getActiveStageVehicle().id, state.stageColorIndex); });

    renderStage();
  }

  /* ================= 4. CATALOG GRID + 31-ROW TABLE ================= */
  function getFilteredVehicles() {
    const q = state.search.trim().toLowerCase();
    let list = VEHICLES.filter(function (v) {
      if (state.catalogSeg === "no-license" && v.licenseRequired) return false;
      if (state.catalogSeg === "a1" && !v.licenseRequired) return false;
      if (state.catalogSeg === "thue-pin" && v.pinPlan !== "thue-pin") return false;
      if (state.catalogSeg === "doi-pin") {
        const hay = (v.pinPlanLabel + " " + v.batterySpec + " " + v.chargeTime).toLowerCase();
        if (hay.indexOf("đổi pin") === -1 && hay.indexOf("v-green") === -1) return false;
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
    return list;
  }

  function renderCatalog() {
    const list = getFilteredVehicles();
    const rMeta = REGION_META[state.region] || REGION_META.tinh;
    const gridEl = document.getElementById("qvProductGrid");
    const tableCard = document.getElementById("priceTableCard");
    const tbody = document.getElementById("qvTableBody");

    if (gridEl && tableCard) {
      gridEl.style.display = state.viewMode === "grid" ? "grid" : "none";
      tableCard.style.display = state.viewMode === "table" ? "block" : "none";
    }

    if (gridEl) {
      if (!list.length) {
        gridEl.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:36px;background:#FFFFFF;border-radius:8px;color:#727272;">Không tìm thấy mẫu xe khớp bộ lọc.</div>';
      } else {
        gridEl.innerHTML = list.map(function (v) {
          const onRoadVal = v[rMeta.onRoadKey];
          const isCmp = state.compareIds.indexOf(v.id) !== -1;
          return (
            '<article class="qv-card">' +
              '<div class="qv-card-top">' +
                '<span class="qv-card-code">' + escapeHtml(v.code) + '</span>' +
                (v.licenseRequired ? '<span class="qv-tag-a1">Bằng lái A1</span>' : '<span class="qv-tag-nolicense">Không bằng lái</span>') +
              '</div>' +
              '<div class="qv-card-img-wrap" data-open-detail="' + escapeHtml(v.id) + '">' +
                '<img src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '" loading="lazy">' +
              '</div>' +
              '<div class="qv-card-title" data-open-detail="' + escapeHtml(v.id) + '">' + escapeHtml(v.name) + '</div>' +
              '<div class="qv-card-specs">' + v.topSpeed + ' km/h · ' + escapeHtml(v.rangeText) + ' · ' + new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + 'W</div>' +
              '<div class="qv-card-prices">' +
                '<div><span>Giá niêm yết</span><strong>' + formatVnd(v.price) + '</strong></div>' +
                '<div style="text-align:right;"><span>' + escapeHtml(rMeta.label) + '</span><strong class="green">' + (v[rMeta.feeKey] > 0 ? formatVnd(onRoadVal) : formatVnd(v.price) + '+') + '</strong></div>' +
              '</div>' +
              '<div class="qv-card-actions">' +
                '<button type="button" class="vf-btn vf-btn-soft vf-btn-sm" style="' + (isCmp ? "background:#ECFDF5;color:#059669;" : "") + '" data-toggle-compare="' + escapeHtml(v.id) + '">' + (isCmp ? "Đã chọn" : "+ So sánh") + '</button>' +
                '<button type="button" class="vf-btn vf-btn-blue vf-btn-sm" data-open-detail="' + escapeHtml(v.id) + '">Xem chi tiết</button>' +
              '</div>' +
            '</article>'
          );
        }).join("");
      }
    }

    if (tbody) {
      document.getElementById("thFeeLabel").textContent = rMeta.feeCol;
      document.getElementById("thOnRoadLabel").textContent = rMeta.onRoadCol;
      if (!list.length) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:28px;color:#727272;">Không tìm thấy mẫu xe khớp bộ lọc.</td></tr>';
      } else {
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
                  '<span style="font-size:12px;color:#727272;">' + escapeHtml(v.badge) + '</span>' +
                '</div>' +
              '</td>' +
              '<td style="font-size:12.5px;color:#3C3C3C;">' +
                '<strong>' + v.topSpeed + ' km/h</strong> · ' + escapeHtml(v.rangeText) + '<br>' +
                '<span style="color:#727272;">' + new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + 'W · Cốp ' + v.trunkLiters + 'L · Yên ' + v.seatHeightMm + ' mm</span>' +
              '</td>' +
              '<td class="num-col" style="font-weight:700;color:#0B0B0B;">' + formatVnd(v.price) + '</td>' +
              '<td class="num-col" style="color:#727272;">' + (feeVal > 0 ? formatVnd(feeVal) : "Chờ biểu phí") + '</td>' +
              '<td class="num-col" style="font-weight:800;color:#059669;">' + formatVnd(onRoadVal) + '</td>' +
              '<td style="text-align:center;white-space:nowrap;">' +
                '<button type="button" class="vf-btn vf-btn-blue vf-btn-sm" data-open-detail="' + escapeHtml(v.id) + '">Chi tiết</button> ' +
                '<button type="button" class="vf-btn vf-btn-outline vf-btn-sm" style="' + (isCmp ? "border-color:#059669;color:#059669;background:#ECFDF5;" : "") + '" data-toggle-compare="' + escapeHtml(v.id) + '">' + (isCmp ? "Đã chọn" : "+ So sánh") + '</button>' +
              '</td>' +
            '</tr>'
          );
        }).join("");
      }
    }

    document.querySelectorAll("#bang-gia-qv7 [data-open-detail]").forEach(function (el) {
      el.addEventListener("click", function () { openDetailModal(el.getAttribute("data-open-detail")); });
    });
    document.querySelectorAll("#bang-gia-qv7 [data-toggle-compare]").forEach(function (el) {
      el.addEventListener("click", function () { toggleCompare(el.getAttribute("data-toggle-compare")); });
    });
  }

  function initCatalogControls() {
    document.querySelectorAll(".vf-seg-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.catalogSeg = btn.getAttribute("data-seg");
        document.querySelectorAll(".vf-seg-pill").forEach(function (b) { b.classList.toggle("active", b === btn); });
        renderCatalog();
      });
    });

    document.querySelectorAll(".region-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.region = btn.getAttribute("data-region");
        document.querySelectorAll(".region-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
        renderCatalog();
      });
    });

    document.querySelectorAll(".view-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.viewMode = btn.getAttribute("data-view");
        document.querySelectorAll(".view-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
        renderCatalog();
      });
    });

    const searchEl = document.getElementById("tableSearch");
    const sortEl = document.getElementById("tableSort");
    if (searchEl) searchEl.addEventListener("input", function () { state.search = searchEl.value; renderCatalog(); });
    if (sortEl) sortEl.addEventListener("change", function () { state.sort = sortEl.value; renderCatalog(); });

    renderCatalog();
  }

  /* ================= 5. DETAILED PDP MODAL (COLOR SYNCED) ================= */
  function buildSpecTableHtml(title, rows) {
    const trs = rows.map(function (p) {
      return '<tr><td>' + escapeHtml(p[0]) + '</td><td>' + escapeHtml(p[1]) + '</td></tr>';
    }).join("");
    return '<div class="spec-group-card"><div class="spec-group-head">' + escapeHtml(title) + '</div><table class="spec-table"><tbody>' + trs + '</tbody></table></div>';
  }

  function openDetailModal(vehicleId, initialColorIdx) {
    const v = getVehicleById(vehicleId);
    if (!v) return;
    const colors = Array.isArray(v.colors) && v.colors.length ? v.colors : [{ name: "Tiêu chuẩn", hex: "#111827" }];
    state.selectedColorIndex = (typeof initialColorIdx === "number" && initialColorIdx < colors.length) ? initialColorIdx : 0;
    const initColor = colors[state.selectedColorIndex];
    const startImg = (initColor && initColor.img) ? initColor.img : v.images[0].src;

    const modal = document.getElementById("detailModal");
    const segEl = document.getElementById("detailModalSeg");
    const titleEl = document.getElementById("detailModalTitle");
    const bodyEl = document.getElementById("detailModalBody");
    if (!modal || !bodyEl) return;

    segEl.textContent = "Mã " + v.code + " · " + v.segmentLabel + " · " + v.badge;
    titleEl.textContent = v.name;

    const thumbsHtml = v.images.map(function (img, idx) {
      return '<button type="button" class="thumb-btn ' + (img.src === startImg ? "active" : "") + '" data-thumb-idx="' + idx + '"><img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption) + '"></button>';
    }).join("");

    const swatchesHtml = colors.map(function (c, idx) {
      const act = idx === state.selectedColorIndex;
      return '<button type="button" class="swatch-btn ' + (act ? "active" : "") + '" aria-pressed="' + (act ? "true" : "false") + '" data-color-idx="' + idx + '"><span class="color-dot" style="background:' + escapeHtml(c.hex) + ';"></span><span class="swatch-lbl">' + escapeHtml(c.name) + '</span></button>';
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
          '<div class="gallery-main"><img id="detailMainImg" src="' + escapeHtml(startImg) + '" alt="' + escapeHtml(v.name) + '"></div>' +
          '<div id="detailImgCaption" class="gallery-caption">' + escapeHtml(v.name + " — Màu " + initColor.name) + '</div>' +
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
            '<div class="detail-kpi"><span>Cốp / Chiều cao yên</span><strong>' + escapeHtml(v.trunkNote || (v.trunkLiters + "L")) + ' · ' + v.seatHeightMm + ' mm</strong></div>' +
          '</div>' +
          '<div style="font-size:13px;font-weight:700;color:#0B0B0B;">Chọn màu sắc (<span id="selectedColorName">' + escapeHtml(initColor.name) + '</span>):</div>' +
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
        const col = colors[idx];
        state.selectedColorIndex = idx;
        document.getElementById("selectedColorName").textContent = col.name;
        bodyEl.querySelectorAll("[data-color-idx]").forEach(function (b) {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-pressed", isAct ? "true" : "false");
        });
        if (col.img) {
          document.getElementById("detailMainImg").src = col.img;
          document.getElementById("detailImgCaption").textContent = v.name + " — Màu " + col.name;
        }
      });
    });

    document.getElementById("detailBookRideBtn").addEventListener("click", function () {
      const color = colors[state.selectedColorIndex] ? colors[state.selectedColorIndex].name : "";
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

  function closeModal(modalId) {
    const m = document.getElementById(modalId);
    if (m) m.classList.remove("open");
    if (!document.querySelector(".modal-backdrop.open")) document.body.style.overflow = "";
  }

  /* ================= 6. COMPARISON ================= */
  function toggleCompare(vehicleId) {
    const idx = state.compareIds.indexOf(vehicleId);
    if (idx !== -1) state.compareIds.splice(idx, 1);
    else {
      if (state.compareIds.length >= 3) {
        alert("Chỉ chọn tối đa 3 mẫu xe để đối chiếu rõ ràng nhất.");
        return;
      }
      state.compareIds.push(vehicleId);
    }
    renderCompareBar();
    renderCatalog();
  }

  function renderCompareBar() {
    const bar = document.getElementById("compareBar");
    const chips = document.getElementById("compareChips");
    const count = document.getElementById("compareCount");
    if (!bar || !chips) return;
    count.textContent = String(state.compareIds.length);
    bar.classList.toggle("visible", state.compareIds.length > 0);
    chips.innerHTML = state.compareIds.map(function (id) {
      const v = getVehicleById(id);
      if (!v) return "";
      return '<span class="compare-chip">' + escapeHtml(v.name.replace("VinFast ", "")) + '<button type="button" data-rm-cmp="' + escapeHtml(id) + '">&times;</button></span>';
    }).join("");
    chips.querySelectorAll("[data-rm-cmp]").forEach(function (b) {
      b.addEventListener("click", function () { toggleCompare(b.getAttribute("data-rm-cmp")); });
    });
  }

  function openCompareModal() {
    const items = state.compareIds.map(getVehicleById).filter(Boolean);
    if (items.length < 2) { alert("Vui lòng chọn ít nhất 2 mẫu xe để so sánh."); return; }
    const modal = document.getElementById("compareModal");
    const body = document.getElementById("compareModalBody");

    function row(label, fn) {
      return "<tr><td><strong>" + escapeHtml(label) + "</strong></td>" + items.map(function (v) { return "<td>" + fn(v) + "</td>"; }).join("") + "</tr>";
    }

    const headCols = items.map(function (v) {
      return '<th style="text-align:center;"><img src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '"><div>' + escapeHtml(v.name) + '</div></th>';
    }).join("");

    body.innerHTML = '<div style="overflow-x:auto;"><table class="compare-table"><thead><tr><th>Tiêu chí đối chiếu</th>' + headCols + '</tr></thead><tbody>' +
      row("Giá Niêm Yết", function (v) { return "<strong>" + formatVnd(v.price) + "</strong>"; }) +
      row("Bao tên Tuyến tỉnh", function (v) { return "<strong style='color:#059669;'>" + formatVnd(v.onRoadTinh) + "</strong>"; }) +
      row("Bao tên Hải Phòng", function (v) { return formatVnd(v.onRoadHP); }) +
      row("Bao tên Hà Nội", function (v) { return formatVnd(v.onRoadHN); }) +
      row("Yêu cầu bằng lái", function (v) { return v.licenseRequired ? "Cần bằng A1" : "Không cần bằng lái"; }) +
      row("Hình thức Pin", function (v) { return escapeHtml(v.pinPlanLabel); }) +
      row("Quãng đường / 1 lần sạc", function (v) { return escapeHtml(v.rangeText); }) +
      row("Tốc độ tối đa", function (v) { return v.topSpeed + " km/h"; }) +
      row("Công suất tối đa", function (v) { return new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + " W"; }) +
      row("Thể tích cốp", function (v) { return escapeHtml(v.trunkNote || (v.trunkLiters + " lít")); }) +
      row("Chiều cao yên / Nặng", function (v) { return v.seatHeightMm + " mm / " + v.weightKg + " kg"; }) +
      '</tbody></table></div>';

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  /* ================= 7. CALCULATORS ================= */
  function updateInstallmentCalc() {
    const sel = document.getElementById("calcVehicleSelect");
    const downEl = document.getElementById("calcDownPct");
    const monthsEl = document.getElementById("calcMonths");
    const rateEl = document.getElementById("calcRate");
    if (!sel || !downEl || !monthsEl || !rateEl) return;

    const v = getVehicleById(sel.value) || VEHICLES[0];
    const base = v.onRoadTinh > v.price ? v.onRoadTinh : v.price;
    const downPct = Number(downEl.value || 30);
    const months = Number(monthsEl.value || 12);
    const ratePct = Number(rateEl.value || 1.5);

    document.getElementById("calcDownPctLabel").textContent = downPct + "%";
    document.getElementById("calcRateLabel").textContent = ratePct.toFixed(1).replace(".", ",") + "%/tháng";

    const downPayment = Math.round(base * (downPct / 100));
    const loanAmount = base - downPayment;
    const monthlyPayment = Math.round((loanAmount / months) + (loanAmount * (ratePct / 100)));

    document.getElementById("resDownPayment").textContent = formatVnd(downPayment);
    document.getElementById("resLoan").textContent = formatVnd(loanAmount);
    document.getElementById("resMonthly").textContent = formatVnd(monthlyPayment);
  }

  function updateSavingsCalc() {
    const kmEl = document.getElementById("kmPerDayRange");
    if (!kmEl) return;
    const kmPerDay = Number(kmEl.value || 20);
    document.getElementById("kmPerDayLabel").textContent = kmPerDay + " km/ngày";

    const kmMonth = kmPerDay * 30;
    const gasMonth = Math.round((kmMonth / 100) * 60000);
    const evMonth = Math.round((kmMonth / 100) * 9000);
    const yearSave = (gasMonth - evMonth) * 12;

    document.getElementById("savGasMonthly").textContent = formatVnd(gasMonth);
    document.getElementById("savEvMonthly").textContent = formatVnd(evMonth);
    document.getElementById("savYearly").textContent = formatVnd(yearSave) + " / năm";
    document.getElementById("sav8Years").textContent = "Sau 8 năm sử dụng tiết kiệm: " + formatVnd(yearSave * 8);
  }

  function initCalculators() {
    const calcSel = document.getElementById("calcVehicleSelect");
    const leadSel = document.getElementById("leadVehicle");
    if (calcSel) {
      calcSel.innerHTML = VEHICLES.map(function (v) {
        return '<option value="' + escapeHtml(v.id) + '">' + escapeHtml(v.code + " - " + v.name) + ' (Bao tên tỉnh: ' + formatVnd(v.onRoadTinh) + ')</option>';
      }).join("");
      calcSel.value = "evo-grand-ii";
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

  /* ================= 8. FLOATING AI ADVISOR ================= */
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
      picks = ["evo-grand-ii", "evo-grand", "evo-kem-pin", "feliz-2027"].map(getVehicleById).filter(Boolean);
      intro = "Các mẫu đi làm cốp siêu rộng 34-35L, đi xa tới 262 km bán chạy nhất:";
    } else {
      const found = VEHICLES.filter(function (v) { return v.name.toLowerCase().indexOf(q) !== -1; });
      picks = found.length ? found.slice(0, 4) : ["evo-grand-ii", "evo-grandlite", "kyo-kem-pin", "kinet-kem-pin"].map(getVehicleById).filter(Boolean);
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

  /* ================= 9. FAQ, LEAD FORM & MODALS ================= */
  function initFaqAccordion() {
    document.querySelectorAll(".vf-faq-q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const item = btn.closest(".vf-faq-item");
        if (!item) return;
        const willOpen = !item.classList.contains("open");
        document.querySelectorAll(".vf-faq-item").forEach(function (i) { i.classList.remove("open"); });
        if (willOpen) item.classList.add("open");
      });
    });
  }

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
          statusEl.innerHTML =
            'Đã ghi nhận lịch của <strong>' + escapeHtml(lead.name) + '</strong> (' + escapeHtml(lead.phone) + ') quan tâm <strong>' + escapeHtml(lead.vehicle) + '</strong>.' +
            '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">' +
              '<a href="' + escapeHtml(STORE.zaloUrl || "https://zalo.me/0329734916") + '" target="_blank" rel="noopener" class="vf-btn vf-btn-zalo vf-btn-sm">Nhắn Zalo Minh Tú (0329.734.916) ngay</a>' +
              '<a href="tel:0329734916" class="vf-btn vf-btn-blue vf-btn-sm">Gọi xác nhận suất quà ngay</a>' +
            '</div>';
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
    if (clearCompareBtn) clearCompareBtn.addEventListener("click", function () { state.compareIds = []; renderCompareBar(); renderCatalog(); });

    ["detailModal", "compareModal"].forEach(function (id) {
      const m = document.getElementById(id);
      if (m) m.addEventListener("click", function (e) { if (e.target === m) closeModal(id); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMegaMenu(); closeModal("detailModal"); closeModal("compareModal"); }
    });
  }

  /* ================= 10. MOBILE DRAWER & TOUCH SWIPE ================= */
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

    attachHorizontalSwipe(document.querySelector(".vf-stage-canvas"), function () {
      const btn = document.getElementById("stageNextBtn");
      if (btn) btn.click();
    }, function () {
      const btn = document.getElementById("stagePrevBtn");
      if (btn) btn.click();
    });

    attachHorizontalSwipe(document.getElementById("top"), function () {
      const btn = document.getElementById("heroNextBtn");
      if (btn) btn.click();
    }, function () {
      const btn = document.getElementById("heroPrevBtn");
      if (btn) btn.click();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    safeRun("MegaMenu", initMegaMenu);
    safeRun("HeroSlider", initHeroSlider);
    safeRun("StageCarousel", initStageControls);
    safeRun("Catalog", initCatalogControls);
    safeRun("Calculators", initCalculators);
    safeRun("AiAdvisor", initAiAdvisor);
    safeRun("FaqAccordion", initFaqAccordion);
    safeRun("LeadAndModals", initLeadAndModals);
    safeRun("MobileExperience", initMobileExperience);
  });
})();
