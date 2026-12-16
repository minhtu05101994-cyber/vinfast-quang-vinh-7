/* VinFast Quang Vinh 7 - Vu Thu Showroom Application Logic */
(function () {
  "use strict";

  const VEHICLES = window.VINFAST_VEHICLES || [];
  const STORE = window.VINFAST_STORE_CONFIG || {};
  const LEADS_STORAGE_KEY = "vinfast_qv7_vuthu_leads_v1";

  const state = {
    segment: "all",
    search: "",
    license: "all",
    battery: "all",
    sort: "default",
    compareIds: [],
    selectedVehicleId: null,
    selectedColorIndex: 0,
    selectedImageIndex: 0
  };

  function safeRun(label, fn) {
    try {
      fn();
    } catch (err) {
      console.error("[VinFastQV7] Error in " + label + ":", err);
    }
  }

  function formatVnd(amount) {
    return new Intl.NumberFormat("vi-VN").format(Math.round(amount)) + " đ";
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

  /* ================= 1. HERO SHOWCASE SWITCHER ================= */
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
      nameEl.textContent = v.name + " — " + v.priceText;
      specEl.textContent = (v.batteryType === "lfp" ? "Pin LFP" : "Ắc-quy 60V") +
        " · Đi xa " + v.rangeKm + " km · Tốc độ " + v.topSpeed + " km/h";
      btns.forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-hero-id") === id);
      });
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectHero(btn.getAttribute("data-hero-id"));
      });
    });

    imgEl.style.cursor = "pointer";
    imgEl.addEventListener("click", function () {
      const activeBtn = document.querySelector(".hero-switch-btn.active");
      const id = activeBtn ? activeBtn.getAttribute("data-hero-id") : "evo200";
      openDetailModal(id);
    });
  }

  /* ================= 2. CATALOG FILTERING & RENDERING ================= */
  function getFilteredVehicles() {
    const q = state.search.trim().toLowerCase();
    let list = VEHICLES.filter(function (v) {
      if (state.segment !== "all" && v.segment !== state.segment) return false;
      if (state.license === "no" && v.licenseRequired) return false;
      if (state.license === "yes" && !v.licenseRequired) return false;
      if (state.battery !== "all" && v.batteryType !== state.battery) return false;
      if (q) {
        const hay = [
          v.name, v.tagline, v.segmentLabel, v.badge, v.batteryLabel,
          v.fitFor, v.highlights.join(" ")
        ].join(" ").toLowerCase();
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

    const list = getFilteredVehicles();
    if (countEl) {
      countEl.textContent = "Đang hiển thị " + list.length + " / " + VEHICLES.length + " dòng xe máy điện VinFast chính hãng";
    }

    if (!list.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:36px;text-align:center;">' +
        '<h3 style="margin-bottom:8px;">Không tìm thấy mẫu xe phù hợp bộ lọc hiện tại</h3>' +
        '<p style="color:#64748B;margin-bottom:14px;">Anh/Chị hãy bấm Đặt lại bộ lọc để xem đầy đủ 11 dòng xe máy điện VinFast.</p>' +
        '<button type="button" class="btn btn-primary btn-sm" id="inlineResetBtn">Xem tất cả 11 dòng xe</button>' +
        '</div>';
      const btn = document.getElementById("inlineResetBtn");
      if (btn) btn.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = list.map(function (v) {
      const isCompared = state.compareIds.indexOf(v.id) !== -1;
      const colorDots = v.colors.slice(0, 5).map(function (c) {
        return '<span class="color-dot" title="' + escapeHtml(c.name) + '" style="background:' + escapeHtml(c.hex) + ';"></span>';
      }).join("");

      return (
        '<article class="v-card">' +
          '<div class="v-card-media" data-open-detail="' + escapeHtml(v.id) + '">' +
            '<span class="v-badge ' + (!v.licenseRequired ? "no-license" : "") + '">' + escapeHtml(v.badge) + '</span>' +
            '<img src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '" loading="lazy">' +
          '</div>' +
          '<div class="v-card-body">' +
            '<div class="v-seg">' + escapeHtml(v.segmentLabel) + '</div>' +
            '<h3 class="v-name" data-open-detail="' + escapeHtml(v.id) + '">' + escapeHtml(v.name) + '</h3>' +
            '<p class="v-tagline">' + escapeHtml(v.tagline) + '</p>' +
            '<div class="v-price-row">' +
              '<div class="v-price">' + escapeHtml(v.priceText) + '</div>' +
              '<div class="v-colors">' + colorDots + '</div>' +
            '</div>' +
            '<div class="v-specs-mini">' +
              '<div class="v-spec-pill"><span>Quãng đường</span><strong>' + v.rangeKm + ' km / lần sạc</strong></div>' +
              '<div class="v-spec-pill"><span>Tốc độ tối đa</span><strong>' + v.topSpeed + ' km/h</strong></div>' +
              '<div class="v-spec-pill"><span>Công suất tối đa</span><strong>' + new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + ' W</strong></div>' +
              '<div class="v-spec-pill"><span>Cốp / Bằng lái</span><strong>' + v.trunkLiters + 'L · ' + (v.licenseRequired ? "Cần A1" : "Không cần") + '</strong></div>' +
            '</div>' +
            '<div class="v-card-actions">' +
              '<button type="button" class="btn btn-primary btn-sm" data-open-detail="' + escapeHtml(v.id) + '">Xem Chi Tiết &amp; Thông Số</button>' +
              '<button type="button" class="btn btn-outline btn-sm btn-compare ' + (isCompared ? "active" : "") + '" data-toggle-compare="' + escapeHtml(v.id) + '">' + (isCompared ? "Đã chọn" : "+ So sánh") + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    grid.querySelectorAll("[data-open-detail]").forEach(function (el) {
      el.addEventListener("click", function () {
        openDetailModal(el.getAttribute("data-open-detail"));
      });
    });

    grid.querySelectorAll("[data-toggle-compare]").forEach(function (el) {
      el.addEventListener("click", function () {
        toggleCompare(el.getAttribute("data-toggle-compare"));
      });
    });
  }

  function resetFilters() {
    state.segment = "all";
    state.search = "";
    state.license = "all";
    state.battery = "all";
    state.sort = "default";

    document.querySelectorAll(".seg-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-segment") === "all");
    });
    const sInput = document.getElementById("searchInput");
    const lSel = document.getElementById("licenseFilter");
    const bSel = document.getElementById("batteryFilter");
    const sortSel = document.getElementById("sortSelect");
    if (sInput) sInput.value = "";
    if (lSel) lSel.value = "all";
    if (bSel) bSel.value = "all";
    if (sortSel) sortSel.value = "default";
    renderCatalog();
  }

  function initFilters() {
    document.querySelectorAll(".seg-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        state.segment = tab.getAttribute("data-segment");
        document.querySelectorAll(".seg-tab").forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        renderCatalog();
      });
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.search = searchInput.value;
        renderCatalog();
      });
    }

    const licenseFilter = document.getElementById("licenseFilter");
    if (licenseFilter) {
      licenseFilter.addEventListener("change", function () {
        state.license = licenseFilter.value;
        renderCatalog();
      });
    }

    const batteryFilter = document.getElementById("batteryFilter");
    if (batteryFilter) {
      batteryFilter.addEventListener("change", function () {
        state.battery = batteryFilter.value;
        renderCatalog();
      });
    }

    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    const resetBtn = document.getElementById("resetFilterBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetFilters);
    }
  }

  /* ================= 3. DETAILED PRODUCT MODAL ================= */
  function buildSpecTableHtml(title, rows) {
    const trs = rows.map(function (pair) {
      return '<tr><td>' + escapeHtml(pair[0]) + '</td><td>' + escapeHtml(pair[1]) + '</td></tr>';
    }).join("");
    return (
      '<div class="spec-group-card">' +
        '<div class="spec-group-head">' + escapeHtml(title) + '</div>' +
        '<table class="spec-table"><tbody>' + trs + '</tbody></table>' +
      '</div>'
    );
  }

  function openDetailModal(vehicleId) {
    const v = getVehicleById(vehicleId);
    if (!v) return;
    state.selectedVehicleId = v.id;
    state.selectedColorIndex = 0;
    state.selectedImageIndex = 0;

    const modal = document.getElementById("detailModal");
    const segEl = document.getElementById("detailModalSeg");
    const titleEl = document.getElementById("detailModalTitle");
    const bodyEl = document.getElementById("detailModalBody");
    if (!modal || !bodyEl) return;

    segEl.textContent = v.segmentLabel + " · " + v.badge;
    titleEl.textContent = v.name;

    const thumbsHtml = v.images.map(function (img, idx) {
      return (
        '<button type="button" class="thumb-btn ' + (idx === 0 ? "active" : "") + '" data-thumb-idx="' + idx + '">' +
          '<img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption) + '">' +
        '</button>'
      );
    }).join("");

    const swatchesHtml = v.colors.map(function (c, idx) {
      return (
        '<button type="button" class="swatch-btn ' + (idx === 0 ? "active" : "") + '" data-color-idx="' + idx + '">' +
          '<span class="color-dot" style="background:' + escapeHtml(c.hex) + ';"></span>' +
          '<span>' + escapeHtml(c.name) + '</span>' +
        '</button>'
      );
    }).join("");

    const highlightsHtml = v.highlights.map(function (item) {
      return "<li>" + escapeHtml(item) + "</li>";
    }).join("");

    const isCompared = state.compareIds.indexOf(v.id) !== -1;

    bodyEl.innerHTML = (
      '<div class="detail-top">' +
        '<div>' +
          '<div class="gallery-main">' +
            '<img id="detailMainImg" src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '">' +
          '</div>' +
          '<div id="detailImgCaption" class="gallery-caption">' + escapeHtml(v.images[0].caption) + '</div>' +
          '<div class="gallery-thumbs">' + thumbsHtml + '</div>' +
        '</div>' +

        '<div>' +
          '<div style="font-size:13px;color:#64748B;font-weight:600;">Giá bán niêm yết tham khảo</div>' +
          '<div class="detail-price">' + escapeHtml(v.priceText) + '</div>' +
          '<div class="detail-price-note">' + escapeHtml(v.priceNote) + '</div>' +

          '<div class="detail-kpis">' +
            '<div class="detail-kpi"><span>Quãng đường / 1 lần sạc</span><strong>' + v.rangeKm + ' km</strong></div>' +
            '<div class="detail-kpi"><span>Tốc độ tối đa</span><strong>' + v.topSpeed + ' km/h</strong></div>' +
            '<div class="detail-kpi"><span>Công suất tối đa</span><strong>' + new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + ' W</strong></div>' +
            '<div class="detail-kpi"><span>Thể tích cốp xe</span><strong>' + v.trunkLiters + ' lít</strong></div>' +
          '</div>' +

          '<div class="color-picker-wrap">' +
            '<div class="color-picker-label">Màu sắc chính hãng (<span id="selectedColorName">' + escapeHtml(v.colors[0].name) + '</span>):</div>' +
            '<div class="color-swatches">' + swatchesHtml + '</div>' +
          '</div>' +

          '<ul class="detail-highlights">' + highlightsHtml + '</ul>' +

          '<div class="detail-fit-box"><strong>Phù hợp nhất cho:</strong> ' + escapeHtml(v.fitFor) + '</div>' +

          '<div class="detail-cta-grid">' +
            '<button type="button" class="btn btn-primary" id="detailBookRideBtn">Đặt Lịch Lái Thử Xe Này</button>' +
            '<a href="' + escapeHtml(STORE.zaloUrl) + '" target="_blank" rel="noopener" class="btn btn-zalo">Tư Vấn Zalo ' + escapeHtml(STORE.hotline) + '</a>' +
            '<button type="button" class="btn btn-outline" id="detailCalcInstallmentBtn">Tính Trả Góp Mẫu Này</button>' +
            '<button type="button" class="btn btn-outline" id="detailCompareBtn">' + (isCompared ? "Đã thêm vào So sánh" : "+ Thêm vào So sánh") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<h3 class="spec-sheet-title">Bảng Thông Số Kỹ Thuật Chi Tiết — ' + escapeHtml(v.name) + '</h3>' +
      '<div class="spec-groups-grid">' +
        buildSpecTableHtml("1. Động Cơ & Khả Năng Vận Hành", v.specs.motor) +
        buildSpecTableHtml("2. Pin / Ắc-Quy & Sạc Điện", v.specs.battery) +
        buildSpecTableHtml("3. Kích Thước, Trọng Lượng & Cốp Xe", v.specs.dimensions) +
        buildSpecTableHtml("4. Khung Gầm, Phanh & Công Nghệ", v.specs.chassis) +
      '</div>'
    );

    // Gallery thumbnail switching
    bodyEl.querySelectorAll("[data-thumb-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-thumb-idx"));
        state.selectedImageIndex = idx;
        const imgObj = v.images[idx];
        document.getElementById("detailMainImg").src = imgObj.src;
        document.getElementById("detailImgCaption").textContent = imgObj.caption;
        bodyEl.querySelectorAll("[data-thumb-idx]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
      });
    });

    // Color swatch selection
    bodyEl.querySelectorAll("[data-color-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-color-idx"));
        state.selectedColorIndex = idx;
        document.getElementById("selectedColorName").textContent = v.colors[idx].name;
        bodyEl.querySelectorAll("[data-color-idx]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
      });
    });

    // Book test ride action -> prefill lead form & scroll
    document.getElementById("detailBookRideBtn").addEventListener("click", function () {
      const selectedColor = v.colors[state.selectedColorIndex] ? v.colors[state.selectedColorIndex].name : "";
      const leadVeh = document.getElementById("leadVehicle");
      const leadNote = document.getElementById("leadNote");
      if (leadVeh) leadVeh.value = v.name;
      if (leadNote) leadNote.value = "Quan tâm mẫu " + v.name + " (Màu: " + selectedColor + "). Muốn đặt lịch lái thử và nhận báo giá lăn bánh tốt nhất.";
      closeModal("detailModal");
      document.getElementById("lien-he").scrollIntoView({ behavior: "smooth" });
    });

    // Calculate installment action -> preselect vehicle & scroll
    document.getElementById("detailCalcInstallmentBtn").addEventListener("click", function () {
      const calcVeh = document.getElementById("calcVehicleSelect");
      if (calcVeh) {
        calcVeh.value = v.id;
        updateInstallmentCalc();
      }
      closeModal("detailModal");
      document.getElementById("cong-cu-tai-chinh").scrollIntoView({ behavior: "smooth" });
    });

    // Compare button inside modal
    document.getElementById("detailCompareBtn").addEventListener("click", function () {
      toggleCompare(v.id);
      const nowCompared = state.compareIds.indexOf(v.id) !== -1;
      this.textContent = nowCompared ? "Đã thêm vào So sánh" : "+ Thêm vào So sánh";
    });

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalId) {
    const m = document.getElementById(modalId);
    if (m) m.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ================= 4. VEHICLE COMPARISON TOOL ================= */
  function toggleCompare(vehicleId) {
    const idx = state.compareIds.indexOf(vehicleId);
    if (idx !== -1) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 3) {
        alert("Anh/Chị chỉ nên so sánh tối đa 3 mẫu xe cùng lúc để dễ quan sát thông số nhất.");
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
      return (
        '<span class="compare-chip">' +
          escapeHtml(v.name) +
          ' <button type="button" data-remove-compare="' + escapeHtml(v.id) + '" aria-label="Bỏ chọn">&times;</button>' +
        '</span>'
      );
    }).join("");

    chipsEl.querySelectorAll("[data-remove-compare]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleCompare(btn.getAttribute("data-remove-compare"));
      });
    });
  }

  function openCompareModal() {
    if (state.compareIds.length < 2) {
      alert("Vui lòng chọn ít nhất 2 mẫu xe để mở bảng đối chiếu thông số.");
      return;
    }
    const vehicles = state.compareIds.map(getVehicleById).filter(Boolean);
    const bodyEl = document.getElementById("compareModalBody");
    const modal = document.getElementById("compareModal");
    if (!bodyEl || !modal) return;

    function row(label, getter) {
      return (
        '<tr>' +
          '<th>' + escapeHtml(label) + '</th>' +
          vehicles.map(function (v) { return '<td>' + getter(v) + '</td>'; }).join("") +
        '</tr>'
      );
    }

    const headers = vehicles.map(function (v) {
      return (
        '<th style="text-align:center;min-width:200px;">' +
          '<img src="' + escapeHtml(v.images[0].src) + '" alt="' + escapeHtml(v.name) + '">' +
          '<div style="font-size:16px;font-weight:800;color:#0A1628;">' + escapeHtml(v.name) + '</div>' +
          '<div style="font-size:16px;font-weight:800;color:#1464F4;margin-top:4px;">' + escapeHtml(v.priceText) + '</div>' +
        '</th>'
      );
    }).join("");

    bodyEl.innerHTML = (
      '<div class="compare-table-wrap">' +
        '<table class="compare-table">' +
          '<thead><tr><th style="width:180px;">Tiêu chí so sánh</th>' + headers + '</tr></thead>' +
          '<tbody>' +
            row("Phân khúc", function (v) { return escapeHtml(v.segmentLabel); }) +
            row("Yêu cầu bằng lái", function (v) { return v.licenseRequired ? "Cần bằng lái A1" : "<strong style='color:#059669;'>Không cần bằng lái</strong>"; }) +
            row("Loại Pin / Ắc-quy", function (v) { return escapeHtml(v.batteryLabel); }) +
            row("Quãng đường / 1 lần sạc", function (v) { return "<strong>" + v.rangeKm + " km</strong>"; }) +
            row("Tốc độ tối đa", function (v) { return "<strong>" + v.topSpeed + " km/h</strong>"; }) +
            row("Công suất tối đa", function (v) { return new Intl.NumberFormat("vi-VN").format(v.maxPowerW) + " W"; }) +
            row("Thể tích cốp xe", function (v) { return "<strong>" + v.trunkLiters + " lít</strong>"; }) +
            row("Kích thước (D x R x C)", function (v) { return escapeHtml(v.specs.dimensions[0][1]); }) +
            row("Chiều cao yên", function (v) { return escapeHtml(v.specs.dimensions[1][1]); }) +
            row("Trọng lượng bản thân", function (v) { return escapeHtml(v.specs.dimensions[3][1]); }) +
            row("Hệ thống phanh", function (v) { return escapeHtml(v.specs.chassis[0][1]); }) +
            row("Phù hợp nhất cho", function (v) { return escapeHtml(v.fitFor); }) +
          '</tbody>' +
        '</table>' +
      '</div>'
    );

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  /* ================= 5. INSTALLMENT & SAVINGS CALCULATORS ================= */
  function updateInstallmentCalc() {
    const sel = document.getElementById("calcVehicleSelect");
    const downSel = document.getElementById("calcDownPct");
    const monthsSel = document.getElementById("calcMonths");
    const rateInput = document.getElementById("calcRate");
    if (!sel || !downSel || !monthsSel || !rateInput) return;

    const v = getVehicleById(sel.value) || VEHICLES[0];
    if (!v) return;

    const downPct = Number(downSel.value);
    const months = Number(monthsSel.value);
    const rateMonthly = Number(rateInput.value) / 100;

    const downPayment = v.price * (downPct / 100);
    const loanAmount = v.price - downPayment;
    const totalInterest = loanAmount * rateMonthly * months;
    const monthlyPay = (loanAmount + totalInterest) / months;

    document.getElementById("calcDownPctLabel").textContent = downPct + "%";
    document.getElementById("calcRateLabel").textContent = rateInput.value.replace(".", ",") + "%/tháng";
    document.getElementById("resDownPayment").textContent = formatVnd(downPayment);
    document.getElementById("resLoan").textContent = formatVnd(loanAmount);
    document.getElementById("resMonthly").textContent = formatVnd(monthlyPay);
  }

  function updateSavingsCalc() {
    const kmRange = document.getElementById("kmPerDayRange");
    const gasInput = document.getElementById("gasPriceInput");
    const elecInput = document.getElementById("elecPriceInput");
    if (!kmRange || !gasInput || !elecInput) return;

    const kmPerDay = Number(kmRange.value);
    const kmPerMonth = kmPerDay * 30;
    const gasPrice = Number(gasInput.value) || 22000;
    const elecPrice = Number(elecInput.value) || 2800;

    // Xe ga phổ thông ~2,2 lít / 100 km + thay dầu ~120.000 đ / 1.500 km
    const gasCostMonth = (kmPerMonth / 100) * 2.2 * gasPrice + (kmPerMonth / 1500) * 120000;
    // Xe điện VinFast ~2,0 kWh / 100 km (thực tế có hao hụt sạc)
    const evCostMonth = (kmPerMonth / 100) * 2.0 * elecPrice;
    const saveMonth = Math.max(0, gasCostMonth - evCostMonth);
    const saveYear = saveMonth * 12;
    const save3Years = saveYear * 3;

    document.getElementById("kmPerDayLabel").textContent = kmPerDay + " km/ngày (" + kmPerMonth + " km/tháng)";
    document.getElementById("savGasMonthly").textContent = formatVnd(gasCostMonth) + " / tháng";
    document.getElementById("savEvMonthly").textContent = formatVnd(evCostMonth) + " / tháng";
    document.getElementById("savYearly").textContent = formatVnd(saveYear) + " / năm";
    document.getElementById("sav3Years").textContent = "Sau 3 năm tiết kiệm khoảng " + formatVnd(save3Years) + " — tương đương chi phí đầu tư một chiếc xe máy điện mới.";
  }

  function initCalculators() {
    const calcSel = document.getElementById("calcVehicleSelect");
    const leadSel = document.getElementById("leadVehicle");
    const optsHtml = VEHICLES.map(function (v) {
      return '<option value="' + escapeHtml(v.id) + '">' + escapeHtml(v.name) + ' — ' + escapeHtml(v.priceText) + '</option>';
    }).join("");

    if (calcSel) {
      calcSel.innerHTML = optsHtml;
      calcSel.value = "evo200";
      calcSel.addEventListener("change", updateInstallmentCalc);
    }
    if (leadSel) {
      leadSel.innerHTML = VEHICLES.map(function (v) {
        return '<option value="' + escapeHtml(v.name) + '">' + escapeHtml(v.name) + ' (' + escapeHtml(v.priceText) + ')</option>';
      }).join("");
    }

    ["calcDownPct", "calcMonths", "calcRate"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateInstallmentCalc);
      if (el) el.addEventListener("change", updateInstallmentCalc);
    });

    ["kmPerDayRange", "gasPriceInput", "elecPriceInput"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateSavingsCalc);
    });

    updateInstallmentCalc();
    updateSavingsCalc();
  }

  /* ================= 6. LEAD FORM & CSV EXPORT ================= */
  function loadLeads() {
    try {
      const raw = localStorage.getItem(LEADS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveLeads(list) {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn("Could not persist leads:", e);
    }
  }

  function updateLeadBadge() {
    const badge = document.getElementById("leadCountBadge");
    if (badge) badge.textContent = String(loadLeads().length);
  }

  function exportLeadsCsv() {
    const leads = loadLeads();
    if (!leads.length) {
      alert("Chưa có khách hàng đăng ký nào được lưu trên trình duyệt này.");
      return;
    }
    const header = ["Thời gian", "Họ và tên", "Số điện thoại", "Mẫu xe quan tâm", "Nhu cầu", "Ghi chú"];
    const rows = leads.map(function (l) {
      return [l.time, l.name, l.phone, l.vehicle, l.need, l.note].map(function (val) {
        return '"' + String(val || "").replace(/"/g, '""') + '"';
      }).join(",");
    });
    const csvContent = "\uFEFF" + header.join(",") + "\n" + rows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Khach_Hang_Tiem_Nang_VinFast_Quang_Vinh_7.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function initLeadForm() {
    const form = document.getElementById("leadForm");
    const statusEl = document.getElementById("leadFormStatus");
    const exportBtn = document.getElementById("exportLeadsBtn");
    updateLeadBadge();

    if (exportBtn) {
      exportBtn.addEventListener("click", exportLeadsCsv);
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("leadName").value.trim();
        const phone = document.getElementById("leadPhone").value.trim();
        const vehicle = document.getElementById("leadVehicle").value;
        const need = document.getElementById("leadNeed").value;
        const note = document.getElementById("leadNote").value.trim();

        if (!name || !phone) return;

        const leads = loadLeads();
        leads.unshift({
          time: new Date().toLocaleString("vi-VN"),
          name: name,
          phone: phone,
          vehicle: vehicle,
          need: need,
          note: note
        });
        saveLeads(leads);
        updateLeadBadge();

        if (statusEl) {
          statusEl.className = "form-status success";
          statusEl.textContent = "Đã tiếp nhận yêu cầu của " + name + " (" + phone + ") cho mẫu " + vehicle + ". Showroom VinFast Quang Vinh 7 sẽ liên hệ xác nhận trong 5 phút.";
        }
        form.reset();
      });
    }
  }

  /* ================= 7. MODAL & GLOBAL CONTROLS ================= */
  function initModals() {
    const closeDetail = document.getElementById("closeDetailModal");
    const closeCompare = document.getElementById("closeCompareModal");
    const openCompareBtn = document.getElementById("openCompareModalBtn");
    const clearCompareBtn = document.getElementById("clearCompareBtn");

    if (closeDetail) closeDetail.addEventListener("click", function () { closeModal("detailModal"); });
    if (closeCompare) closeCompare.addEventListener("click", function () { closeModal("compareModal"); });
    if (openCompareBtn) openCompareBtn.addEventListener("click", openCompareModal);
    if (clearCompareBtn) {
      clearCompareBtn.addEventListener("click", function () {
        state.compareIds = [];
        renderCompareBar();
        renderCatalog();
      });
    }

    ["detailModal", "compareModal"].forEach(function (id) {
      const m = document.getElementById(id);
      if (m) {
        m.addEventListener("click", function (e) {
          if (e.target === m) closeModal(id);
        });
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal("detailModal");
        closeModal("compareModal");
      }
    });
  }

  /* ================= BOOTSTRAP ================= */
  document.addEventListener("DOMContentLoaded", function () {
    safeRun("HeroShowcase", initHeroShowcase);
    safeRun("Filters", initFilters);
    safeRun("Catalog", renderCatalog);
    safeRun("Calculators", initCalculators);
    safeRun("LeadForm", initLeadForm);
    safeRun("Modals", initModals);
  });
})();
