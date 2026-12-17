/* Dữ liệu chuẩn 100% Bảng Giá Đóng Dấu VinFast Quang Vinh 7 - Vũ Thư (Áp dụng 14/12 - 18/12/2026) */
window.VINFAST_STORE_CONFIG = {
  storeName: "VinFast Quang Vinh 7 - Vũ Thư",
  companyName: "Công ty TNHH Kinh doanh Dịch vụ Quang Vinh",
  taxCode: "1001012641",
  priceEffective: "Áp dụng: 14/12 - 18/12/2026",
  address: "33/2 khu Minh Tân 2, xã Vũ Thư, tỉnh Hưng Yên (Thị trấn Vũ Thư cũ)",
  hotline: "0329.734.916 - 0886.838.194",
  hotlinePrimary: "0329.734.916",
  hotlineSecondary: "0886.838.194",
  storePhone: "0372.116.288",
  hotlineRaw: "0329734916",
  hotlineSecondaryRaw: "0886838194",
  zaloUrl: "https://zalo.me/0329734916",
  managerName: "Minh Tú",
  openHours: "07:00 - 20:30 (Thứ 2 - Chủ Nhật)",
  gifts: [
    "01 Mũ bảo hiểm chính hãng Quang Vinh",
    "01 Bếp từ Sunhouse cao cấp",
    "01 Thảm để chân theo xe",
    "01 Móc khóa thương hiệu",
    "01 Gói TTTC 6 tháng",
    "01 Năm cứu hộ xe miễn phí 10 km (trị giá 1.000.000 đ)",
    "01 Thẻ VIP bảo dưỡng miễn phí 3 năm (trị giá 1.200.000 đ)",
    "Thỏa thuận hỗ trợ mất xe lên đến 50% giá trị xe (tối đa 20.000.000 đ)"
  ]
};

(function () {
  function makeVehicle(cfg) {
    return {
      id: cfg.id,
      code: cfg.code,
      name: cfg.name,
      tagline: cfg.tagline,
      segment: cfg.segment, // khong-bang-lai | di-lam | doi-pin | cao-cap
      segmentLabel: cfg.segmentLabel,
      badge: cfg.badge,
      licenseRequired: cfg.licenseRequired,
      pinPlan: cfg.pinPlan, // kem-pin | thue-pin | doi-pin
      pinPlanLabel: cfg.pinPlanLabel,
      price: cfg.price,
      feeTinh: cfg.feeTinh,
      feeHP: cfg.feeHP,
      feeHN: cfg.feeHN,
      onRoadTinh: cfg.price + cfg.feeTinh,
      onRoadHP: cfg.price + cfg.feeHP,
      onRoadHN: cfg.price + cfg.feeHN,
      rangeKm: cfg.rangeKm,
      rangeText: cfg.rangeText || (cfg.rangeKm + " km"),
      topSpeed: cfg.topSpeed,
      ratedPowerW: cfg.ratedPowerW,
      maxPowerW: cfg.maxPowerW,
      trunkLiters: cfg.trunkLiters,
      weightKg: cfg.weightKg,
      seatHeightMm: cfg.seatHeightMm,
      clearanceMm: cfg.clearanceMm,
      dimensionsMm: cfg.dimensionsMm,
      chargeTime: cfg.chargeTime,
      batterySpec: cfg.batterySpec,
      images: cfg.images,
      colors: cfg.colors,
      highlights: cfg.highlights,
      fitFor: cfg.fitFor,
      specs: {
        motor: [
          ["Loại động cơ", cfg.motorType || "Động cơ điện BLDC không chổi than tích hợp vành (In-hub)"],
          ["Công suất danh định", new Intl.NumberFormat("vi-VN").format(cfg.ratedPowerW) + " W"],
          ["Công suất tối đa", new Intl.NumberFormat("vi-VN").format(cfg.maxPowerW) + " W"],
          ["Tốc độ tối đa", cfg.topSpeed + " km/h"],
          ["Chế độ lái", cfg.driveModes || "2 chế độ linh hoạt (Eco / Sport)"],
          ["Chuẩn kháng nước", cfg.ipRating || "IP67 (hoạt động ổn định ngập sâu 0,5 m trong 30 phút)"],
          ["Yêu cầu bằng lái", cfg.licenseRequired ? "Cần bằng lái hạng A1" : "Không cần bằng lái xe"]
        ],
        battery: [
          ["Hình thức sở hữu Pin", cfg.pinPlanLabel],
          ["Loại Pin & Dung lượng", cfg.batterySpec],
          ["Quãng đường / 1 lần sạc", (cfg.rangeText || (cfg.rangeKm + " km")) + " (điều kiện tiêu chuẩn)"],
          ["Thời gian sạc / Đổi pin", cfg.chargeTime],
          ["Chi phí điện tham khảo", "Chỉ ~9.000 đ / 100 km (rẻ hơn xe xăng tới 6,6 lần)"]
        ],
        dimensions: [
          ["Kích thước (D x R x C)", cfg.dimensionsMm + " mm"],
          ["Chiều cao yên xe", cfg.seatHeightMm + " mm"],
          ["Khoảng sáng gầm xe", cfg.clearanceMm + " mm"],
          ["Trọng lượng bản thân", cfg.weightKg + " kg"],
          ["Tải trọng cho phép", cfg.payload || "130 kg"],
          ["Thể tích cốp xe", cfg.trunkNote || (cfg.trunkLiters + " lít")]
        ],
        chassis: [
          ["Hệ thống phanh", cfg.brakes || "Phanh đĩa trước / Phanh cơ tang trống sau"],
          ["Giảm xóc trước / sau", cfg.suspension || "Ống lồng giảm chấn thủy lực / Giảm xóc đôi lò xo trụ"],
          ["Hệ thống đèn", cfg.lights || "Full LED + Đèn pha Projector cường độ cao"],
          ["Công nghệ thông minh", cfg.smartTech || "Đồng hồ kỹ thuật số HMI sắc nét, kết nối ứng dụng VinFast"],
          ["Bảo hành & Ưu đãi QV7", cfg.warranty || "Bảo hành chính hãng VinFast + Thẻ VIP bảo dưỡng 3 năm & Cứu hộ 1 năm tại Quang Vinh 7"]
        ]
      }
    };
  }

  const COLORS_STD = [
    { name: "Trắng ngọc trai", hex: "#F8FAFC" },
    { name: "Đen nhám", hex: "#111827" },
    { name: "Đỏ tươi", hex: "#DC2626" },
    { name: "Xanh ô-liu", hex: "#556B2F" },
    { name: "Vàng cát", hex: "#D97706" }
  ];

  window.VINFAST_VEHICLES = [
    /* ==================== I. DANH MỤC XE KHÔNG BẰNG LÁI (11 PHIÊN BẢN) ==================== */
    makeVehicle({
      id: "amio-ban-dap", code: "I.1", name: "VinFast AMIO Bàn Đạp",
      tagline: "Xe điện học sinh có bàn đạp trợ lực - Giá mềm nhất hệ sinh thái VinFast",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Không bằng lái · Có bàn đạp",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 1,024 kWh",
      price: 9600000, feeTinh: 900000, feeHP: 1100000, feeHN: 1750000,
      rangeKm: 65, topSpeed: 32, ratedPowerW: 350, maxPowerW: 800, trunkLiters: 12,
      weightKg: 68, seatHeightMm: 750, clearanceMm: 130, dimensionsMm: "1.850 x 675 x 1.130",
      chargeTime: "~6 giờ (0 - 100%)", batterySpec: "Pin LFP 1,024 kWh (51,2V - 20Ah)",
      images: [
        { src: "assets/images/amio-s2.webp", caption: "VinFast AMIO - Gọn nhẹ có bàn đạp trợ lực cho học sinh" },
        { src: "assets/images/tech-pin-lfp.webp", caption: "Trang bị Pin LFP chính hãng an toàn chống cháy nổ" },
        { src: "assets/images/tech-motor.webp", caption: "Động cơ In-hub chống nước chuẩn IP67" }
      ],
      colors: [
        { name: "Trắng tím", hex: "#E9D5FF" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC" },
        { name: "Đen nhám", hex: "#1E293B" },
        { name: "Đỏ tươi", hex: "#DC2626" }
      ],
      highlights: [
        "Tích hợp bàn đạp trợ lực cơ học, yên tâm di chuyển về nhà ngay cả khi quên sạc điện.",
        "Giá niêm yết chỉ 9.600.000 đ (bao tên tuyến tỉnh chỉ 10.500.000 đ) kèm trọn bộ quà tặng Quang Vinh 7.",
        "Trang bị Pin LFP cao cấp bền bỉ hơn hẳn ắc-quy trôi nổi ngoài thị trường.",
        "Tốc độ an toàn 30-32 km/h, chiều cao yên 750 mm cực kỳ phù hợp học sinh THCS & THPT."
      ],
      fitFor: "Học sinh cấp 2, cấp 3 đi học gần nhà (5-15 km/ngày) và phụ huynh cần xe chính hãng dưới 11 triệu bao tên."
    }),
    makeVehicle({
      id: "amios", code: "I.2", name: "VinFast AMIOS",
      tagline: "Nhỏ gọn thanh thoát cho học sinh - Pin LFP an toàn tuyệt đối",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Không bằng lái · 9,6 triệu",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 1,024 kWh",
      price: 9600000, feeTinh: 900000, feeHP: 1100000, feeHN: 2270000,
      rangeKm: 65, topSpeed: 32, ratedPowerW: 350, maxPowerW: 800, trunkLiters: 12,
      weightKg: 66, seatHeightMm: 750, clearanceMm: 130, dimensionsMm: "1.715 x 675 x 1.130",
      chargeTime: "~6 giờ", batterySpec: "Pin LFP 1,024 kWh (51,2V - 20Ah)",
      images: [
        { src: "assets/images/amio-s2.webp", caption: "VinFast AMIOS - Phom dáng mini thanh thoát cho học sinh" },
        { src: "assets/images/tech-pin-lfp.webp", caption: "Pin LFP tuổi thọ cao, không lo chai nhanh như ắc-quy" }
      ],
      colors: COLORS_STD.slice(0, 4),
      highlights: [
        "Trọng lượng siêu nhẹ chỉ 66 kg giúp học sinh nữ dễ dàng dắt xe vào nhà xe trường học.",
        "Giá bao tên tuyến tỉnh chỉ 10.500.000 đ kèm Bếp từ Sunhouse, Mũ BH QV và Thẻ VIP bảo dưỡng 3 năm.",
        "Động cơ In-hub 800W vận hành êm ái, đạt chuẩn chống nước IP67 đi mưa không lo chết máy."
      ],
      fitFor: "Học sinh THCS/THPT muốn xe điện gọn gàng không bàn đạp, chi phí đầu tư tiết kiệm nhất."
    }),
    makeVehicle({
      id: "amios2", code: "I.3", name: "VinFast AMIOS2",
      tagline: "Phiên bản nâng cấp Amio 2026 - Phối màu trẻ trung, cốp rộng hơn",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Mới 2026 · Không bằng lái",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP thế hệ mới",
      price: 12500000, feeTinh: 900000, feeHP: 1100000, feeHN: 2270000,
      rangeKm: 70, topSpeed: 35, ratedPowerW: 500, maxPowerW: 1000, trunkLiters: 14,
      weightKg: 70, seatHeightMm: 750, clearanceMm: 135, dimensionsMm: "1.730 x 680 x 1.130",
      chargeTime: "~6 giờ", batterySpec: "Pin LFP thế hệ mới (1,2 kWh)",
      images: [
        { src: "assets/images/amio-s2.webp", caption: "VinFast AMIOS2 - Phiên bản Trắng Tím trẻ trung nổi bật" },
        { src: "assets/images/tech-pin-lfp.webp", caption: "Pin LFP an toàn chuẩn hãng VinFast" }
      ],
      colors: [
        { name: "Trắng tím", hex: "#C084FC" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC" },
        { name: "Hồng pastel", hex: "#F472B6" },
        { name: "Đen nhám", hex: "#1E293B" }
      ],
      highlights: [
        "Nâng cấp động cơ tối đa 1.000W khỏe hơn, đi êm và leo dốc cầu tốt hơn thế hệ trước.",
        "Phối màu thời trang cá tính (Trắng Tím, Hồng Pastel), cực kỳ được lòng học sinh cấp 3.",
        "Sở hữu trọn đời Pin LFP an toàn, bảo hành chính hãng dài hạn tại VinFast Quang Vinh 7."
      ],
      fitFor: "Học sinh THPT thích ngoại hình trẻ trung nổi bật, dễ điều khiển và không cần bằng lái."
    }),
    makeVehicle({
      id: "zgoo", code: "I.4", name: "VinFast ZGOO",
      tagline: "Mini-scooter 71 kg siêu linh hoạt - Pin LFP 1,2 kWh đi 70 km",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Siêu nhẹ 71 kg · Pin LFP",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 1,2 kWh",
      price: 11300000, feeTinh: 950000, feeHP: 1200000, feeHN: 2300000,
      rangeKm: 70, topSpeed: 39, ratedPowerW: 600, maxPowerW: 1100, trunkLiters: 14,
      weightKg: 71, seatHeightMm: 760, clearanceMm: 137, dimensionsMm: "1.720 x 700 x 1.050",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 1,2 kWh",
      images: [
        { src: "assets/images/zgoo.webp", caption: "VinFast ZGOO - Phong cách mini-scooter năng động" },
        { src: "assets/images/tech-pin-lfp.webp", caption: "Pin LFP 1,2 kWh chống cháy nổ, độ bền cao" }
      ],
      colors: COLORS_STD.slice(0, 4),
      highlights: [
        "Trọng lượng tổng chỉ 71 kg (tải trọng 130 kg), dễ dắt, dễ quay đầu trong ngõ hẹp.",
        "Động cơ In-hub tối đa 1.100W đạt 39 km/h, không cần bằng lái A1.",
        "Giá bao tên tuyến tỉnh Vũ Thư chỉ 12.250.000 đ — kèm đủ bộ 8 ưu đãi Quang Vinh 7."
      ],
      fitFor: "Học sinh cấp 2/3, người nội trợ đi chợ khu dân cư Minh Tân & các xã lân cận Vũ Thư."
    }),
    makeVehicle({
      id: "flazz", code: "I.5", name: "VinFast FLAZZ",
      tagline: "Thiết kế cá tính - Hỗ trợ 2 pin LFP mở rộng quãng đường tới 135 km",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Hỗ trợ 2 Pin · 135 km",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 1,2 kWh (+khay pin phụ)",
      price: 12200000, feeTinh: 950000, feeHP: 1200000, feeHN: 2340000,
      rangeKm: 135, rangeText: "70 km (1 pin) / 135 km (2 pin)", topSpeed: 39, ratedPowerW: 600, maxPowerW: 1100, trunkLiters: 14,
      weightKg: 72, seatHeightMm: 760, clearanceMm: 137, dimensionsMm: "1.745 x 700 x 1.050",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 1,2 kWh (hỗ trợ gắn thêm 1 pin phụ 1,2 kWh)",
      images: [
        { src: "assets/images/flazz.webp", caption: "VinFast FLAZZ - Thiết kế góc cạnh hiện đại, hỗ trợ 2 pin" },
        { src: "assets/images/flazz-max.webp", caption: "Phối màu nổi bật đậm chất Gen Z" }
      ],
      colors: [
        { name: "Cam năng động", hex: "#EA580C" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC" },
        { name: "Đen nhám", hex: "#111827" },
        { name: "Xanh dương", hex: "#2563EB" }
      ],
      highlights: [
        "Hỗ trợ lắp thêm pin phụ thứ 2 để nâng quãng đường từ 70 km lên tới 135 km/lần sạc.",
        "Ngoại hình cá tính, sắc nét, phù hợp cả học sinh nam lẫn học sinh nữ.",
        "Giá bao tên tuyến tỉnh chỉ 13.150.000 đ — sử dụng Pin LFP bền bỉ, kháng nước IP67."
      ],
      fitFor: "Học sinh THPT đi học xa nhà (10-20 km/ngày) thích kiểu dáng cá tính, năng động."
    }),
    makeVehicle({
      id: "flazz-max-thue-pin", code: "I.6", name: "VinFast FLAZZ MAX (Thuê Pin)",
      tagline: "Bản nâng cấp Flazz Max - Giá khởi điểm chỉ 10,5 triệu nhờ thuê pin",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Thuê Pin · 10,5 triệu",
      licenseRequired: false, pinPlan: "thue-pin", pinPlanLabel: "Thuê Pin LFP linh hoạt (hỗ trợ 2 pin)",
      price: 10500000, feeTinh: 950000, feeHP: 1200000, feeHN: 2300000,
      rangeKm: 135, rangeText: "Tới 135 km (2 pin)", topSpeed: 45, ratedPowerW: 600, maxPowerW: 1200, trunkLiters: 14,
      weightKg: 75, seatHeightMm: 760, clearanceMm: 137, dimensionsMm: "1.745 x 700 x 1.050",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 1,2 kWh (Thuê pin chính hãng VinFast)",
      images: [
        { src: "assets/images/flazz-max.webp", caption: "VinFast FLAZZ MAX - Bản màu Cam thể thao cá tính" },
        { src: "assets/images/flazz.webp", caption: "Thiết kế tối ưu cho học sinh không cần bằng lái" }
      ],
      colors: [
        { name: "Cam thể thao", hex: "#EA580C" },
        { name: "Đen nhám", hex: "#111827" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC" }
      ],
      highlights: [
        "Giảm ngay 4.800.000 đ chi phí đầu tư ban đầu so với bản mua pin — bao tên tuyến tỉnh chỉ 11.450.000 đ.",
        "Hãng chịu toàn bộ rủi ro bảo hành chai pin trong suốt thời gian thuê pin.",
        "Động cơ nâng cấp 1.200W đạt 45 km/h bốc khỏe hơn mà vẫn không cần bằng lái A1."
      ],
      fitFor: "Gia đình muốn tiết kiệm chi phí bỏ ra ban đầu nhưng vẫn cho con chạy bản Flazz Max khỏe đẹp."
    }),
    makeVehicle({
      id: "flazz-max-mua-pin", code: "I.7", name: "VinFast FLAZZ MAX (Mua Pin)",
      tagline: "Sở hữu trọn đời Pin LFP - Không tốn cước thuê bao hàng tháng",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Mua đứt Pin LFP",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt Pin LFP chính hãng",
      price: 15300000, feeTinh: 950000, feeHP: 1200000, feeHN: 2400000,
      rangeKm: 135, rangeText: "Tới 135 km (2 pin)", topSpeed: 45, ratedPowerW: 600, maxPowerW: 1200, trunkLiters: 14,
      weightKg: 75, seatHeightMm: 760, clearanceMm: 137, dimensionsMm: "1.745 x 700 x 1.050",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 1,2 kWh (Sở hữu vĩnh viễn, hỗ trợ 2 pin)",
      images: [
        { src: "assets/images/flazz-max.webp", caption: "VinFast FLAZZ MAX (Mua Pin) - Hoàn thiện sắc nét" },
        { src: "assets/images/tech-pin-lfp.webp", caption: "Mua đứt pin LFP, bảo hành dài hạn, bán lại giữ giá" }
      ],
      colors: [
        { name: "Cam thể thao", hex: "#EA580C" },
        { name: "Đen nhám", hex: "#111827" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC" }
      ],
      highlights: [
        "Mua đứt Pin LFP 1 lần, không phải đóng phí thuê pin hàng tháng, sạc điện tại nhà chỉ 9.000đ/100km.",
        "Động cơ 1.200W vận hành mạnh mẽ 45 km/h, không cần bằng lái A1.",
        "Giá bao tên tuyến tỉnh 16.250.000 đ — hưởng trọn gói quà tặng và thẻ VIP bảo dưỡng 3 năm."
      ],
      fitFor: "Phụ huynh muốn mua đứt trọn gói 1 lần để con sử dụng lâu dài không phát sinh cước tháng."
    }),
    makeVehicle({
      id: "evo-grandlite-db", code: "I.8", name: "VinFast EVO GRANDLITE DB",
      tagline: "Phiên bản Đặc Biệt - Cốp siêu lớn 35 lít, pin tháo rời, không bằng lái",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Bản Đặc Biệt · Cốp 35L",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt Pin LFP tháo rời (hỗ trợ 2 pin)",
      price: 16300000, feeTinh: 1000000, feeHP: 1300000, feeHN: 2400000,
      rangeKm: 134, rangeText: "Tới 134 km (lắp 2 pin)", topSpeed: 48, ratedPowerW: 1200, maxPowerW: 1900, trunkLiters: 35,
      weightKg: 90, seatHeightMm: 770, clearanceMm: 133, dimensionsMm: "1.856 x 683 x 1.133",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 1,2 kWh tháo rời (+khay pin phụ)",
      images: [
        { src: "assets/images/evo-grand-limited.webp", caption: "VinFast EVO GRANDLITE DB - Phối màu Đặc Biệt sang trọng" },
        { src: "assets/images/evo-grand-olive.webp", caption: "Thiết kế cốp 35 lít rộng nhất phân khúc xe học sinh" }
      ],
      colors: [
        { name: "Trắng sữa Đặc Biệt", hex: "#F5F5F4", img: "assets/images/evo-grand-limited.webp" },
        { name: "Xanh ô-liu", hex: "#556B2F", img: "assets/images/evo-grand-olive.webp" },
        { name: "Đen nhám", hex: "#111827", img: "assets/images/evo-grand-black.webp" }
      ],
      highlights: [
        "Cốp xe siêu khổng lồ 35 lít (khi dùng 1 pin) đựng trọn balo, 2 mũ bảo hiểm và áo mưa.",
        "Động cơ công suất tối đa 1.900W khỏe vượt trội trong phân khúc không cần bằng lái (giới hạn 48 km/h).",
        "Phiên bản Đặc Biệt màu sơn cao cấp, pin tháo rời mang vào nhà sạc cực kỳ thuận tiện."
      ],
      fitFor: "Học sinh THPT cấp 3 (THPT Hùng Vương, Nguyễn Trãi, Vũ Tiên) cần xe dáng to đẹp, cốp rộng nhất."
    }),
    makeVehicle({
      id: "evo-grandlite", code: "I.9", name: "VinFast EVO GRANDLITE",
      tagline: "Bản tiêu chuẩn cốp 35 lít - Động cơ 1.900W khỏe, giá chỉ 14,5 triệu",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Cốp 35L · Không bằng lái",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt Pin LFP tháo rời (hỗ trợ 2 pin)",
      price: 14500000, feeTinh: 1000000, feeHP: 1300000, feeHN: 2400000,
      rangeKm: 134, rangeText: "Tới 134 km (lắp 2 pin)", topSpeed: 48, ratedPowerW: 1200, maxPowerW: 1900, trunkLiters: 35,
      weightKg: 90, seatHeightMm: 770, clearanceMm: 133, dimensionsMm: "1.856 x 683 x 1.133",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 1,2 kWh tháo rời (+khay pin phụ)",
      images: [
        { src: "assets/images/evo-grand-black.webp", caption: "VinFast EVO GRANDLITE - Dáng xe trường rộng, cốp 35L" },
        { src: "assets/images/evo-grand-olive.webp", caption: "Phanh đĩa trước an toàn, gầm thoáng, chuẩn IP67" }
      ],
      colors: [
        { name: "Đen nhám", hex: "#111827", img: "assets/images/evo-grand-black.webp" },
        { name: "Xanh ô-liu", hex: "#556B2F", img: "assets/images/evo-grand-olive.webp" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC", img: "assets/images/evo-grand-limited.webp" }
      ],
      highlights: [
        "Mức giá cực tốt chỉ 14.500.000 đ (bao tên tuyến tỉnh 15.500.000 đ) cho mẫu xe cốp 35L.",
        "Động cơ 1.900W chở 2 học sinh leo cầu Tân Đệ nhẹ nhàng, tốc độ an toàn 48 km/h.",
        "Hỗ trợ mở rộng thêm khay pin thứ 2 bất cứ lúc nào khi nhu cầu đi xa tăng lên."
      ],
      fitFor: "Học sinh cấp 3 cần xe bền đẹp, cốp rộng tối đa với tầm ngân sách quanh 15 triệu bao tên."
    }),
    makeVehicle({
      id: "evo-lite-thue-pin", code: "I.10", name: "VinFast EVO LITE (Thuê Pin)",
      tagline: "Dáng Vespa Evo quốc dân - Hỗ trợ đổi pin nhanh, bao tên chỉ 14,15 triệu",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Thuê Pin · Đổi pin V-Green",
      licenseRequired: false, pinPlan: "thue-pin", pinPlanLabel: "Thuê Pin LFP / Tương thích đổi pin V-Green",
      price: 13200000, feeTinh: 950000, feeHP: 1300000, feeHN: 2350000,
      rangeKm: 156, rangeText: "Tới 156 - 200 km", topSpeed: 49, ratedPowerW: 1200, maxPowerW: 1600, trunkLiters: 22,
      weightKg: 98, seatHeightMm: 750, clearanceMm: 150, dimensionsMm: "1.806 x 678 x 1.132",
      chargeTime: "~4,5 giờ hoặc đổi pin 2 phút", batterySpec: "Pin LFP chính hãng (Thuê pin / Đổi pin V-Green)",
      images: [
        { src: "assets/images/evo-lite-neo.webp", caption: "VinFast EVO LITE - Bản Xanh ô-liu hỗ trợ đổi pin tiện lợi" },
        { src: "assets/images/evo200-lite.png", caption: "Yên thấp 750 mm cực kỳ tôn dáng và dễ chống chân" }
      ],
      colors: [
        { name: "Xanh ô-liu", hex: "#556B2F", img: "assets/images/evo-lite-neo.webp" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC", img: "assets/images/evo200-lite.png" },
        { name: "Đỏ tươi", hex: "#DC2626", img: "assets/images/evo-max-red.webp" }
      ],
      highlights: [
        "Yên thấp 750 mm chuẩn vóc dáng học sinh Việt, kiểu dáng Evo cổ điển đẹp bền theo thời gian.",
        "Phương án thuê pin giúp giảm ngay 4.600.000 đ tiền xe ban đầu (bao tên tuyến tỉnh chỉ 14.150.000 đ).",
        "Hỗ trợ đổi pin nhanh tại trạm V-Green hoặc sạc trực tiếp tại nhà linh hoạt."
      ],
      fitFor: "Học sinh cấp 3 yêu thích kiểu dáng thanh lịch dòng Evo với chi phí đầu vào tối ưu."
    }),
    makeVehicle({
      id: "evo-lite-mua-pin", code: "I.11", name: "VinFast EVO LITE (Mua Pin)",
      tagline: "Mua đứt Pin LFP trọn đời - Mẫu xe học sinh đi xa, bền bỉ nhất dòng Evo",
      segment: "khong-bang-lai", segmentLabel: "I. Không bằng lái", badge: "Bán chạy · Mua đứt Pin",
      licenseRequired: false, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP chính hãng",
      price: 17800000, feeTinh: 950000, feeHP: 1300000, feeHN: 2350000,
      rangeKm: 200, rangeText: "Tới 156 - 200 km", topSpeed: 49, ratedPowerW: 1200, maxPowerW: 1600, trunkLiters: 22,
      weightKg: 98, seatHeightMm: 750, clearanceMm: 150, dimensionsMm: "1.806 x 678 x 1.132",
      chargeTime: "~4,5 - 6 giờ", batterySpec: "Pin LFP chính hãng (Sở hữu trọn đời)",
      images: [
        { src: "assets/images/evo200-lite.png", caption: "VinFast EVO LITE (Mua Pin) - Quãng đường dài, bền bỉ 8 năm" },
        { src: "assets/images/evo-lite-neo.webp", caption: "Phiên bản màu Xanh ô-liu thời thượng" }
      ],
      colors: [
        { name: "Trắng ngọc trai", hex: "#F8FAFC", img: "assets/images/evo200-lite.png" },
        { name: "Xanh ô-liu", hex: "#556B2F", img: "assets/images/evo-lite-neo.webp" },
        { name: "Đỏ tươi", hex: "#DC2626", img: "assets/images/evo-max-red.webp" }
      ],
      highlights: [
        "Sở hữu vĩnh viễn khối Pin LFP, sạc 1 lần đi học cả tuần không lo hết điện.",
        "Giới hạn tốc độ an toàn 49 km/h, phanh đĩa trước, đèn Full LED Projector, kháng nước IP67.",
        "Giá bao tên tuyến tỉnh 18.750.000 đ — sử dụng ổn định suốt 3 năm cấp 3 lên tới đại học."
      ],
      fitFor: "Phụ huynh đầu tư 1 lần xe mua đứt pin bền 6-8 năm cho con học THPT tại Vũ Thư."
    }),

    /* ==================== II. DANH MỤC XE CÓ BẰNG LÁI A1 (20 PHIÊN BẢN) ==================== */
    makeVehicle({
      id: "evo-grand", code: "II.1", name: "VinFast EVO GRAND",
      tagline: "Xe đi làm cốp siêu đại 35 lít - 2 pin đi tới 262 km, tốc độ 70 km/h",
      segment: "di-lam", segmentLabel: "II. Có bằng lái A1", badge: "Bán chạy · Cốp 35L",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 2,4 kWh (+khay pin 2)",
      price: 19500000, feeTinh: 1150000, feeHP: 1450000, feeHN: 2500000,
      rangeKm: 262, rangeText: "134 km (1 pin) / 262 km (2 pin)", topSpeed: 70, ratedPowerW: 1500, maxPowerW: 2250, trunkLiters: 35,
      weightKg: 92, seatHeightMm: 770, clearanceMm: 133, dimensionsMm: "1.856 x 683 x 1.133",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 2,4 kWh tháo rời (+1 khay pin phụ nâng tổng 4,8 kWh)",
      images: [
        { src: "assets/images/evo-grand-black.webp", caption: "VinFast EVO GRAND - Đen nhám mạnh mẽ, cốp 35 lít" },
        { src: "assets/images/evo-grand-olive.webp", caption: "Kiểu dáng Evo Grand trường xe, cân đối" },
        { src: "assets/images/tech-pin-lfp.webp", caption: "Pin LFP tháo rời tiện sạc tại nhà hoặc nhà trọ" }
      ],
      colors: [
        { name: "Đen nhám", hex: "#111827", img: "assets/images/evo-grand-black.webp" },
        { name: "Xanh ô-liu", hex: "#556B2F", img: "assets/images/evo-grand-olive.webp" },
        { name: "Đỏ tươi", hex: "#DC2626", img: "assets/images/evo-max-red.webp" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC", img: "assets/images/evo-grand-limited.webp" }
      ],
      highlights: [
        "Cốp xe cực đại 35 lít rộng bậc nhất thị trường xe máy điện, để gọn 2 mũ bảo hiểm + túi đồ đi làm.",
        "Hỗ trợ lắp 2 pin LFP đạt quãng đường kỷ lục 262 km/lần sạc, tốc độ 70 km/h chạy QL10 thoải mái.",
        "Giá bao tên tuyến tỉnh Vũ Thư chỉ 20.650.000 đ — trả góp trước 30% chỉ ~6,2 triệu nhận xe ngay."
      ],
      fitFor: "Công nhân 7 CCN Vũ Thư, người đi làm liên huyện Nam Định - Thái Bình cần cốp lớn & đi xa."
    }),
    makeVehicle({
      id: "evo-grand-db", code: "II.2", name: "VinFast EVO GRAND DB",
      tagline: "Bản Đặc Biệt dòng Evo Grand - Hoàn thiện sơn cao cấp, cốp 35L",
      segment: "di-lam", segmentLabel: "II. Có bằng lái A1", badge: "Bản Đặc Biệt · 262 km",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 2,4 kWh (Bản Đặc Biệt)",
      price: 21300000, feeTinh: 1150000, feeHP: 1450000, feeHN: 2500000,
      rangeKm: 262, rangeText: "134 km (1 pin) / 262 km (2 pin)", topSpeed: 70, ratedPowerW: 1500, maxPowerW: 2250, trunkLiters: 35,
      weightKg: 92, seatHeightMm: 770, clearanceMm: 133, dimensionsMm: "1.856 x 683 x 1.133",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 2,4 kWh tháo rời (+khay pin phụ)",
      images: [
        { src: "assets/images/evo-grand-olive.webp", caption: "VinFast EVO GRAND DB - Phiên bản màu Đặc Biệt" },
        { src: "assets/images/evo-grand-black.webp", caption: "Trang bị đầy đủ Full LED, phanh đĩa trước, IP67" }
      ],
      colors: [
        { name: "Xanh ô-liu Đặc Biệt", hex: "#556B2F" },
        { name: "Trắng sữa", hex: "#F5F5F4" },
        { name: "Đen nhám", hex: "#111827" }
      ],
      highlights: [
        "Phiên bản Đặc Biệt nâng tầm thẩm mỹ với nước sơn và tem xe riêng biệt nổi bật.",
        "Giữ nguyên cốp siêu rộng 35 lít, tốc độ 70 km/h và khả năng nâng cấp 2 pin đi 262 km.",
        "Giá bao tên tuyến tỉnh 22.450.000 đ kèm trọn bộ quà tặng Quang Vinh 7."
      ],
      fitFor: "Người đi làm trẻ chuộng bản màu Đặc Biệt khác biệt số đông nhưng vẫn tiết kiệm tối đa."
    }),
    makeVehicle({
      id: "feliz-2025", code: "II.3", name: "VinFast FELIZ 2025",
      tagline: "Dáng xe tay ga cao ráo bánh 14 inch - Cốp 34 lít, đi tới 262 km",
      segment: "di-lam", segmentLabel: "II. Có bằng lái A1", badge: "Cốp 34L · Bánh lớn 14 inch",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 2,4 kWh (+khay pin phụ)",
      price: 23000000, feeTinh: 1200000, feeHP: 1550000, feeHN: 2500000,
      rangeKm: 262, rangeText: "134 km (1 pin) / 262 km (2 pin)", topSpeed: 70, ratedPowerW: 1800, maxPowerW: 2800, trunkLiters: 34,
      weightKg: 108, seatHeightMm: 780, clearanceMm: 141, dimensionsMm: "1.920 x 694 x 1.140",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP 2,4 kWh cố định dưới sàn + 1 khay pin phụ",
      images: [
        { src: "assets/images/feliz-2025-black.webp", caption: "VinFast FELIZ 2025 - Đen bóng thanh lịch, bánh lớn 14 inch" },
        { src: "assets/images/feliz-s-main.jpg", caption: "Dáng xe cao ráo đầm chắc như xe tay ga cao cấp" }
      ],
      colors: COLORS_STD,
      highlights: [
        "Thiết kế bánh lớn 14 inch, khoảng sáng gầm 141 mm đi đường liên xã, leo vỉa hè cực kỳ êm ái.",
        "Cốp xe nâng cấp rộng tới 34 lít, đựng vừa 2 mũ bảo hiểm và đồ đi chợ/đi làm gia đình.",
        "Động cơ tối đa 2.800W chở 2 người bốc khỏe 70 km/h; bao tên tuyến tỉnh chỉ 24.200.000 đ."
      ],
      fitFor: "Gia đình trẻ, nhân viên văn phòng, tiểu thương thích dáng xe cao ráo như Honda SH Mode/Vision."
    }),
    makeVehicle({
      id: "feliz-2027", code: "II.4", name: "VinFast FELIZ 2027",
      tagline: "Phiên bản Feliz mới nhất 2027 - Động cơ 3.000W, cốp 34 lít",
      segment: "di-lam", segmentLabel: "II. Có bằng lái A1", badge: "Thế hệ mới 2027 · 3.000W",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP thế hệ 2027 (+khay pin 2)",
      price: 23900000, feeTinh: 1300000, feeHP: 1650000, feeHN: 2600000,
      rangeKm: 262, rangeText: "134 km (1 pin) / 262 km (2 pin)", topSpeed: 70, ratedPowerW: 1800, maxPowerW: 3000, trunkLiters: 34,
      weightKg: 108, seatHeightMm: 780, clearanceMm: 141, dimensionsMm: "1.920 x 694 x 1.140",
      chargeTime: "~6 giờ 30 phút", batterySpec: "Pin LFP thế hệ 2027 (hỗ trợ mở rộng 2 pin)",
      images: [
        { src: "assets/images/feliz-2027-front.webp", caption: "VinFast FELIZ 2027 - Thiết kế đầu xe mới sắc sảo hiện đại" },
        { src: "assets/images/feliz-2025-black.webp", caption: "Thân xe thanh thoát, cốp rộng 34L" }
      ],
      colors: COLORS_STD,
      highlights: [
        "Mẫu Feliz đời mới nhất 2027 nâng cấp động cơ lên tối đa 3.000W mạnh mẽ hơn hẳn.",
        "Cụm đèn LED thế hệ mới chiếu sáng rõ nét ban đêm, chuẩn chống nước IP67 toàn diện.",
        "Giá chênh chỉ 900.000 đ so với Feliz 2025 — bao tên tuyến tỉnh 25.200.000 đ."
      ],
      fitFor: "Khách hàng muốn sở hữu phiên bản Feliz mới nhất 2027, mạnh mẽ, cốp lớn và bền bỉ."
    }),
    makeVehicle({
      id: "klara-neo", code: "II.5", name: "VinFast KLARA NEO",
      tagline: "Thiết kế Ý thanh lịch vượt thời gian - Yên thấp 760 mm tôn dáng",
      segment: "cao-cap", segmentLabel: "II. Có bằng lái A1", badge: "Phong cách Ý · Pin LFP",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 2,0 kWh",
      price: 28800000, feeTinh: 1300000, feeHP: 1600000, feeHN: 2600000,
      rangeKm: 112, topSpeed: 60, ratedPowerW: 1500, maxPowerW: 2450, trunkLiters: 22,
      weightKg: 99, seatHeightMm: 760, clearanceMm: 136, dimensionsMm: "1.895 x 684 x 1.130",
      chargeTime: "~5 giờ 20 phút", batterySpec: "01 Pin LFP 2,0 kWh đặt sàn",
      images: [
        { src: "assets/images/klara-neo-main.jpg", caption: "VinFast KLARA NEO - Thiết kế Ý tinh tế sang trọng" },
        { src: "assets/images/klara-neo-alt.png", caption: "Đèn pha lục giác biểu tượng và sàn để chân phẳng" }
      ],
      colors: [
        { name: "Trắng ngọc trai", hex: "#F8FAFC" },
        { name: "Đỏ đậm", hex: "#991B1B" },
        { name: "Đen nhám", hex: "#111827" }
      ],
      highlights: [
        "Kiểu dáng Ý sang trọng với cụm đèn pha lục giác Full LED đặc trưng dòng Klara.",
        "Trọng lượng nhẹ 99 kg, chiều cao yên 760 mm và sàn để chân phẳng cực tiện cho chị em mặc váy.",
        "Giá bao tên tuyến tỉnh 30.100.000 đ kèm trọn bộ quà tặng và thẻ VIP bảo dưỡng 3 năm."
      ],
      fitFor: "Chị em công sở, giáo viên, cán bộ nữ khu trung tâm thị trấn Vũ Thư yêu thích sự thanh lịch."
    }),
    makeVehicle({
      id: "evo-grand-ii", code: "II.6", name: "VinFast EVO GRAND II",
      tagline: "Tiện lợi hơn · Tinh tế hơn — Động cơ 2.250W, Pin LFP 2,4 kWh, cốp 35L đi tới 262 km",
      segment: "di-lam", segmentLabel: "II. Có bằng lái A1", badge: "Thế hệ II · 2.250W",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP 2,4 kWh (nâng cấp tối đa 2 pin)",
      price: 22900000, feeTinh: 1200000, feeHP: 1500000, feeHN: 2650000,
      rangeKm: 262, rangeText: "134 km (1 pin) / ~262 km (2 pin)", topSpeed: 70, ratedPowerW: 1500, maxPowerW: 2250, trunkLiters: 35,
      trunkNote: "35L (16L khi lắp thêm pin phụ)",
      weightKg: 95, seatHeightMm: 770, clearanceMm: 133, dimensionsMm: "1.856 x 675 x 1.133",
      chargeTime: "~5 - 6 giờ", batterySpec: "01 Pin LFP 2,4 kWh cố định dưới sàn + tùy chọn 01 pin phụ tháo rời",
      smartTech: "Ứng dụng E-Scooter tìm xe từ xa, định vị GPS, lịch sử hành trình & vùng an toàn",
      warranty: "Bảo hành xe 6 năm - Pin 8 năm (không giới hạn km) + Thẻ VIP bảo dưỡng 3 năm QV7",
      images: [
        { src: "assets/images/evo-max-red.webp", caption: "VinFast EVO GRAND II - Màu Đỏ tươi chính hãng" },
        { src: "assets/images/evo-grand-olive.webp", caption: "VinFast EVO GRAND II - Màu Xanh Rêu thanh lịch" },
        { src: "assets/images/evo-grand-limited.webp", caption: "VinFast EVO GRAND II - Màu Trắng Ngọc Trai" }
      ],
      colors: [
        { name: "Đỏ tươi", hex: "#DC2626", img: "assets/images/evo-max-red.webp" },
        { name: "Xanh Rêu", hex: "#556B2F", img: "assets/images/evo-grand-olive.webp" },
        { name: "Trắng Ngọc Trai", hex: "#F5F5F4", img: "assets/images/evo-grand-limited.webp" }
      ],
      highlights: [
        "Động cơ In-hub 2.250W, 2 chế độ lái Eco/Sport đạt 70 km/h (gia tốc 0-40 km/h dưới 16 giây).",
        "Hệ thống pin LFP 2,4 kWh linh hoạt nâng cấp lên 2 pin đạt ~262 km/lần sạc (30 km/h).",
        "Khoang cốp rộng 35 lít (16 lít khi lắp pin phụ), chuẩn chống nước IP67 ngập sâu 0,5 m.",
        "Bảo hành chính hãng xe 6 năm, pin 8 năm không giới hạn số km · Bao tên Vũ Thư: 24.100.000 đ."
      ],
      fitFor: "Người đi làm hằng ngày yêu thích thiết kế tinh tế, pin LFP bền bỉ và cốp lớn 35L."
    }),
    makeVehicle({
      id: "evo-premia", code: "II.7", name: "VinFast EVO PREMIA",
      tagline: "Phiên bản cao cấp dòng Evo - Động cơ 2.800W, sơn Xanh Ô-liu thời thượng",
      segment: "di-lam", segmentLabel: "II. Có bằng lái A1", badge: "Premia Cao Cấp · 2.800W",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt Pin LFP cao cấp (hỗ trợ 2 pin)",
      price: 24900000, feeTinh: 1350000, feeHP: 1650000, feeHN: 2700000,
      rangeKm: 262, rangeText: "156 - 262 km", topSpeed: 70, ratedPowerW: 1800, maxPowerW: 2800, trunkLiters: 35,
      weightKg: 98, seatHeightMm: 770, clearanceMm: 138, dimensionsMm: "1.856 x 683 x 1.133",
      chargeTime: "~5 - 6 giờ", batterySpec: "Pin LFP cao cấp (hỗ trợ 2 pin)",
      images: [
        { src: "assets/images/evo-grand-olive.webp", caption: "VinFast EVO PREMIA - Xanh ô-liu sang trọng cao cấp" },
        { src: "assets/images/evo-grand-limited.webp", caption: "Chi tiết yên da và viền hoàn thiện cao cấp" }
      ],
      colors: [
        { name: "Xanh ô-liu Premia", hex: "#556B2F" },
        { name: "Trắng sữa", hex: "#F5F5F4" },
        { name: "Đen nhám", hex: "#111827" }
      ],
      highlights: [
        "Bản nâng cấp Premia với nước sơn mờ cao cấp, yên xe êm ái và chi tiết hoàn thiện tỉ mỉ.",
        "Động cơ nâng cấp 2.800W bứt tốc 70 km/h cực mượt, gầm cao 138 mm.",
        "Giá bao tên tuyến tỉnh 26.250.000 đ — sang đẹp ngang xe ga đắt tiền."
      ],
      fitFor: "Khách hàng trẻ và nhân viên văn phòng thích dáng Evo nhưng muốn bản cao cấp và khỏe nhất."
    }),
    makeVehicle({
      id: "evo-premia-limited", code: "II.8", name: "VinFast EVO PREMIA LIMITED",
      tagline: "Phiên bản Giới Hạn Trắng Sữa - Đỉnh cao thẩm mỹ dòng Evo 2026",
      segment: "cao-cap", segmentLabel: "II. Có bằng lái A1", badge: "Bản Giới Hạn Limited",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt Pin LFP cao cấp bản Giới Hạn",
      price: 26900000, feeTinh: 1350000, feeHP: 1650000, feeHN: 2800000,
      rangeKm: 262, rangeText: "156 - 262 km", topSpeed: 70, ratedPowerW: 1800, maxPowerW: 2800, trunkLiters: 35,
      weightKg: 98, seatHeightMm: 770, clearanceMm: 138, dimensionsMm: "1.856 x 683 x 1.133",
      chargeTime: "~5 - 6 giờ", batterySpec: "Pin LFP cao cấp bản Limited (hỗ trợ 2 pin)",
      images: [
        { src: "assets/images/evo-grand-limited.webp", caption: "VinFast EVO PREMIA LIMITED - Phối màu Trắng Sữa độc quyền" },
        { src: "assets/images/evo-grand-olive.webp", caption: "Hoàn thiện chi tiết bản Giới Hạn tinh xảo" }
      ],
      colors: [
        { name: "Trắng sữa Limited", hex: "#F5F5F4", img: "assets/images/evo-grand-limited.webp" },
        { name: "Xanh ô-liu", hex: "#556B2F", img: "assets/images/evo-grand-olive.webp" }
      ],
      highlights: [
        "Phiên bản sản xuất giới hạn với phối màu Trắng Sữa thời thượng và bộ tem nhận diện độc quyền.",
        "Trang bị đầy đủ động cơ 2.800W, cốp 35L, chuẩn kháng nước IP67 và kết nối App VinFast.",
        "Giá bao tên tuyến tỉnh 28.250.000 đ — món quà cực sang trọng cho gia đình."
      ],
      fitFor: "Khách hàng yêu thích phiên bản giới hạn tinh tế, không đụng hàng tại Vũ Thư."
    }),
    makeVehicle({
      id: "evo-kem-pin", code: "II.9", name: "VinFast EVO (Kèm Pin)",
      tagline: "Mẫu xe điện quốc dân mua đứt pin - Tiết kiệm 600-800k tiền xăng/tháng",
      segment: "di-lam", segmentLabel: "II. Có bằng lái A1", badge: "Quốc dân · Kèm Pin",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm Pin LFP chính hãng",
      price: 21100000, feeTinh: 1150000, feeHP: 1400000, feeHN: 2400000,
      rangeKm: 203, rangeText: "156 - 203 km", topSpeed: 70, ratedPowerW: 1500, maxPowerW: 2500, trunkLiters: 22,
      weightKg: 100, seatHeightMm: 750, clearanceMm: 150, dimensionsMm: "1.804 x 683 x 1.127",
      chargeTime: "~4,5 - 6 giờ", batterySpec: "Pin LFP chính hãng sở hữu trọn đời",
      images: [
        { src: "assets/images/evo200-main.png", caption: "VinFast EVO (Kèm Pin) - Mẫu xe đi làm quốc dân bền bỉ" },
        { src: "assets/images/evo200-yellow.png", caption: "Tùy chọn màu Vàng trẻ trung nổi bật" },
        { src: "assets/images/evo-max-red.webp", caption: "Tùy chọn màu Đỏ tươi thu hút" }
      ],
      colors: [
        { name: "Trắng ngọc trai", hex: "#F8FAFC", img: "assets/images/evo200-main.png" },
        { name: "Vàng năng động", hex: "#EAB308", img: "assets/images/evo200-yellow.png" },
        { name: "Đỏ tươi", hex: "#DC2626", img: "assets/images/evo-max-red.webp" }
      ],
      highlights: [
        "Dòng xe bán chạy nhất của VinFast nhờ độ bền cao, yên thấp 750 mm dễ lái và quãng đường tới 203 km.",
        "Mua đứt pin 1 lần không mất phí thuê bao tháng — bao tên tuyến tỉnh chỉ 22.250.000 đ.",
        "Chỉ tốn ~9.000 đ tiền điện cho 100 km, bảo hành dài hạn tại VinFast Quang Vinh 7."
      ],
      fitFor: "Công nhân các CCN Vũ Thư, Tân Minh, Minh Lãng, nhân viên đi làm hằng ngày muốn mua đứt pin."
    }),
    makeVehicle({
      id: "evo-thue-pin", code: "II.10", name: "VinFast EVO (Thuê Pin)",
      tagline: "Giá vào cực thấp chỉ 15,8 triệu - Dễ mua trả góp nhất phân khúc A1",
      segment: "doi-pin", segmentLabel: "II. Có bằng lái A1", badge: "Thuê Pin · 15,8 triệu",
      licenseRequired: true, pinPlan: "thue-pin", pinPlanLabel: "Thuê Pin LFP linh hoạt / Đổi pin V-Green",
      price: 15800000, feeTinh: 1150000, feeHP: 1400000, feeHN: 2400000,
      rangeKm: 203, rangeText: "156 - 203 km", topSpeed: 70, ratedPowerW: 1500, maxPowerW: 2500, trunkLiters: 22,
      weightKg: 100, seatHeightMm: 750, clearanceMm: 150, dimensionsMm: "1.804 x 683 x 1.127",
      chargeTime: "~4,5 giờ hoặc đổi pin nhanh", batterySpec: "Pin LFP (Thuê pin / Hỗ trợ đổi pin V-Green)",
      images: [
        { src: "assets/images/evo200-yellow.png", caption: "VinFast EVO (Thuê Pin) - Giá chỉ 15,8 triệu cực dễ tiếp cận" },
        { src: "assets/images/evo200-main.png", caption: "Tốc độ 70 km/h, chuẩn chống nước IP67" }
      ],
      colors: [
        { name: "Vàng năng động", hex: "#EAB308", img: "assets/images/evo200-yellow.png" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC", img: "assets/images/evo200-main.png" },
        { name: "Đỏ tươi", hex: "#DC2626", img: "assets/images/evo-max-red.webp" }
      ],
      highlights: [
        "Tiết kiệm ngay 5.300.000 đ chi phí đầu vào so với bản mua pin — bao tên tuyến tỉnh chỉ 16.950.000 đ.",
        "Trả góp trước 20% chỉ ~3,4 triệu đồng là có ngay xe 70 km/h đi làm ở các khu công nghiệp.",
        "Không bao giờ lo chi phí thay pin trong tương lai nhờ chính sách bảo hành pin trọn đời gói thuê."
      ],
      fitFor: "Công nhân trẻ, người đi làm cần xe 70 km/h bền khỏe với vốn ban đầu thấp nhất."
    }),
    makeVehicle({
      id: "feliz-ii-kem-pin", code: "II.11", name: "VinFast FELIZ II (Kèm Pin)",
      tagline: "Feliz thế hệ đổi pin V-Green - Động cơ 3.000W khỏe, sạc tại nhà + đổi pin 2 phút",
      segment: "doi-pin", segmentLabel: "II. Có bằng lái A1", badge: "Đổi pin V-Green · Kèm Pin",
      licenseRequired: true, pinPlan: "doi-pin", pinPlanLabel: "Mua đứt Pin LFP + Hỗ trợ đổi pin nhanh V-Green",
      price: 24700000, feeTinh: 1300000, feeHP: 1500000, feeHN: 2500000,
      rangeKm: 156, rangeText: "82 km (1 pin) / 156 km (2 pin)", topSpeed: 70, ratedPowerW: 1800, maxPowerW: 3000, trunkLiters: 15,
      weightKg: 108, seatHeightMm: 780, clearanceMm: 141, dimensionsMm: "1.920 x 694 x 1.140",
      chargeTime: "Sạc ~4,5 giờ hoặc Đổi pin < 2 phút", batterySpec: "2 khay Pin LFP 1,5 kWh chuẩn trạm đổi pin V-Green",
      images: [
        { src: "assets/images/feliz-s-red.webp", caption: "VinFast FELIZ II - Đỏ thể thao, động cơ 3.000W mạnh mẽ" },
        { src: "assets/images/feliz-ii-red2.webp", caption: "Tương thích hệ thống trạm đổi pin nhanh V-Green" }
      ],
      colors: [
        { name: "Đỏ thể thao", hex: "#DC2626", img: "assets/images/feliz-s-red.webp" },
        { name: "Đỏ đô", hex: "#991B1B", img: "assets/images/feliz-ii-red2.webp" },
        { name: "Xám titan", hex: "#64748B", img: "assets/images/feliz-neo-gray.png" },
        { name: "Đen nhám", hex: "#111827", img: "assets/images/feliz-2025-black.webp" }
      ],
      highlights: [
        "Kết hợp linh hoạt giữa sạc pin tại nhà và đổi pin siêu tốc dưới 2 phút tại trạm V-Green.",
        "Động cơ BLDC In-hub tối đa 3.000W cực kỳ mạnh mẽ khi chở 2 người và leo dốc.",
        "Giá bao tên tuyến tỉnh 26.000.000 đ — sở hữu sẵn pin LFP chính hãng."
      ],
      fitFor: "Người đi làm nhiều, tài xế dịch vụ thích dáng Feliz cao ráo và cần đổi pin nhanh."
    }),
    makeVehicle({
      id: "feliz-ii-thue-pin", code: "II.12", name: "VinFast FELIZ II (Thuê Pin)",
      tagline: "Chỉ 19 triệu sở hữu Feliz II 3.000W - Đổi pin nhanh V-Green không chờ sạc",
      segment: "doi-pin", segmentLabel: "II. Có bằng lái A1", badge: "Thuê Pin · Đổi pin 2 phút",
      licenseRequired: true, pinPlan: "thue-pin", pinPlanLabel: "Thuê Pin LFP + Đổi pin nhanh tại trạm V-Green",
      price: 19000000, feeTinh: 1300000, feeHP: 1500000, feeHN: 2500000,
      rangeKm: 156, rangeText: "82 km (1 pin) / 156 km (2 pin)", topSpeed: 70, ratedPowerW: 1800, maxPowerW: 3000, trunkLiters: 15,
      weightKg: 108, seatHeightMm: 780, clearanceMm: 141, dimensionsMm: "1.920 x 694 x 1.140",
      chargeTime: "Đổi pin < 2 phút tại trạm V-Green", batterySpec: "2 khay Pin LFP 1,5 kWh (Thuê pin / Đổi pin)",
      images: [
        { src: "assets/images/feliz-ii-red2.webp", caption: "VinFast FELIZ II (Thuê Pin) - Bao tên tỉnh chỉ 20,3 triệu" },
        { src: "assets/images/feliz-s-red.webp", caption: "Bánh lớn 14 inch, động cơ 3.000W, kháng nước IP67" }
      ],
      colors: [
        { name: "Đỏ đô", hex: "#991B1B", img: "assets/images/feliz-ii-red2.webp" },
        { name: "Đỏ thể thao", hex: "#DC2626", img: "assets/images/feliz-s-red.webp" },
        { name: "Xám titan", hex: "#64748B", img: "assets/images/feliz-neo-gray.png" }
      ],
      highlights: [
        "Giảm ngay 5.700.000 đ chi phí ban đầu so với mua pin — bao tên tuyến tỉnh chỉ 20.300.000 đ.",
        "Hết pin chỉ mất 2 phút đổi pin đầy tại trạm V-Green, chạy liên tục cả ngày không gián đoạn.",
        "Động cơ 3.000W khỏe khoắn, bánh lớn 14 inch gầm cao đi mọi cung đường."
      ],
      fitFor: "Tài xế chạy dịch vụ, shipper, người đi làm cần xe khỏe 3.000W với chi phí đầu vào ~20 triệu."
    }),
    makeVehicle({
      id: "kinet-kem-pin", code: "II.13", name: "VinFast KINET (Kèm 2 Pin)",
      tagline: "Thể thao hiệu năng 5.200W - Tăng tốc 0-50 km/h < 6s, đạt 90 km/h, cốp 22L",
      segment: "cao-cap", segmentLabel: "II. Có bằng lái A1", badge: "Thể thao 90 km/h · Kèm 2 Pin",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt 02 Pin LFP song song (3,0 kWh) + Đổi pin V-Green",
      price: 43900000, feeTinh: 1800000, feeHP: 2100000, feeHN: 4300000,
      rangeKm: 145, topSpeed: 90, ratedPowerW: 3000, maxPowerW: 5200, trunkLiters: 22,
      weightKg: 128, seatHeightMm: 785, clearanceMm: 160, dimensionsMm: "2.021 x 713 x 1.135",
      chargeTime: "~9 giờ sạc hoặc đổi pin V-Green", batterySpec: "02 Pin LFP song song (1,5 kWh x 2 = 3,0 kWh)",
      brakes: "Phanh đĩa thủy lực cả bánh trước & bánh sau",
      smartTech: "Màn hình TFT màu, Bluetooth, GPS, Auto Hold khởi hành ngang dốc, Smartkey",
      warranty: "Bảo hành xe 6 năm - Pin 8 năm chính hãng VinFast + Thẻ VIP bảo dưỡng 3 năm QV7",
      images: [
        { src: "assets/images/kinet-gray1.webp", caption: "VinFast KINET - Xám xi măng thể thao mạnh mẽ, cá tính" },
        { src: "assets/images/kinet-gray2.webp", caption: "Gầm cao 160 mm, phanh đĩa đôi, tốc độ tối đa 90 km/h" },
        { src: "assets/images/tech-motor.webp", caption: "Động cơ 5.200W bứt tốc 0-50 km/h trong chưa đầy 6 giây" }
      ],
      colors: [
        { name: "Xám xi măng", hex: "#64748B", img: "assets/images/kinet-gray1.webp" },
        { name: "Xám titan", hex: "#475569", img: "assets/images/kinet-gray2.webp" }
      ],
      highlights: [
        "Thiết kế thể thao, cá tính, dễ nhận diện — rất được lòng giới trẻ và phái mạnh (chuẩn bảng tư vấn QV7).",
        "Động cơ công suất tối đa 5.200W, tăng tốc 0 lên 50 km/h dưới 6 giây và đạt vận tốc tối đa 90 km/h.",
        "Sử dụng 2 pin LFP đi khoảng 145 km/lần sạc, vẫn giữ cốp rộng tới 22 lít cực kỳ thực dụng.",
        "Trang bị màn hình TFT màu, Auto Hold giữ phanh ngang dốc, bảo hành xe 6 năm - pin 8 năm."
      ],
      fitFor: "Nam giới, người trẻ thích cảm giác bứt tốc mạnh mẽ 90 km/h, thiết kế thể thao bề thế."
    }),
    makeVehicle({
      id: "kinet-thue-pin", code: "II.14", name: "VinFast KINET (Thuê 2 Pin)",
      tagline: "Tiết kiệm ngay 9,9 triệu đầu vào - Tốc độ 90 km/h, đổi pin V-Green",
      segment: "doi-pin", segmentLabel: "II. Có bằng lái A1", badge: "90 km/h · Thuê 2 Pin",
      licenseRequired: true, pinPlan: "thue-pin", pinPlanLabel: "Thuê 02 Pin LFP + Đổi pin nhanh V-Green",
      price: 34000000, feeTinh: 1800000, feeHP: 2100000, feeHN: 4300000,
      rangeKm: 145, topSpeed: 90, ratedPowerW: 3000, maxPowerW: 5200, trunkLiters: 22,
      weightKg: 128, seatHeightMm: 785, clearanceMm: 160, dimensionsMm: "2.021 x 713 x 1.135",
      chargeTime: "Đổi pin < 2 phút tại trạm V-Green", batterySpec: "02 Pin LFP 1,5 kWh (Thuê pin / Đổi pin V-Green)",
      brakes: "Phanh đĩa thủy lực cả bánh trước & bánh sau",
      smartTech: "Màn hình TFT màu, Bluetooth, GPS, Auto Hold, Smartkey",
      images: [
        { src: "assets/images/kinet-gray2.webp", caption: "VinFast KINET (Thuê 2 Pin) - Giá xe chỉ 34 triệu" },
        { src: "assets/images/kinet-gray1.webp", caption: "Cốp rộng 22L dù bố trí 2 pin LFP" }
      ],
      colors: [
        { name: "Xám xi măng", hex: "#64748B" },
        { name: "Đen nhám", hex: "#111827" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC" }
      ],
      highlights: [
        "Tiết kiệm ngay 9.900.000 đ chi phí đầu vào so với mua 2 pin (bao tên tuyến tỉnh chỉ 35.800.000 đ).",
        "Hiệu năng thể thao 5.200W, tăng tốc 0-50 km/h < 6s, đạt 90 km/h ngang xe tay ga 150cc.",
        "Đổi 2 pin nhanh gọn tại trạm V-Green, bảo hành xe 6 năm chính hãng."
      ],
      fitFor: "Khách yêu thích Kinet 90 km/h muốn tối ưu tiền trả ban đầu và tận dụng trạm đổi pin."
    }),
    makeVehicle({
      id: "kyo-kem-pin", code: "II.15", name: "VinFast KYO (Kèm Pin)",
      tagline: "Thiết kế thanh lịch hiện đại - 3.000W, TFT kết nối App, Auto Hold, đổi pin V-Green",
      segment: "cao-cap", segmentLabel: "II. Có bằng lái A1", badge: "Mới 2026 · Auto Hold · Kèm Pin",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt Pin LFP + Linh hoạt sạc nhà & đổi pin V-Green",
      price: 30300000, feeTinh: 1400000, feeHP: 1700000, feeHN: 2800000,
      rangeKm: 160, topSpeed: 70, ratedPowerW: 1800, maxPowerW: 3000, trunkLiters: 21,
      weightKg: 112, seatHeightMm: 785, clearanceMm: 160, dimensionsMm: "1.999 x 694 x 1.130",
      chargeTime: "~4,5 giờ hoặc đổi pin V-Green", batterySpec: "Pin LFP 1,5 kWh (Hỗ trợ 2 khe pin song song)",
      smartTech: "Màn hình TFT kết nối Bluetooth hiển thị cuộc gọi, App VinFast E-Scooter định vị GPS, Auto Hold",
      images: [
        { src: "assets/images/kyo-olive.webp", caption: "VinFast KYO - Xanh ô-liu thời trang thanh lịch" },
        { src: "assets/images/kyo-brown.webp", caption: "VinFast KYO - Phiên bản màu Nâu sang trọng" },
        { src: "assets/images/kyo-real1.webp", caption: "Hình ảnh thực tế VinFast KYO lăn bánh ngoài trời" }
      ],
      colors: [
        { name: "Xanh ô-liu", hex: "#556B2F", img: "assets/images/kyo-olive.webp" },
        { name: "Nâu cà phê", hex: "#78350F", img: "assets/images/kyo-brown.webp" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC", img: "assets/images/kyo-real1.webp" }
      ],
      highlights: [
        "Phong cách thời trang, nhẹ nhàng và tinh tế — cực kỳ hợp nữ giới và người trẻ thành thị (chuẩn QV7).",
        "Động cơ In-hub 3.000W đạt 70 km/h, gầm cao 160 mm vận hành mượt trên mọi địa hình đô thị.",
        "Kết hợp sạc tại nhà + đổi pin nhanh V-Green không cần chờ lâu; đi tới 160 km với 2 pin.",
        "Tích hợp App VinFast E-Scooter định vị, tìm xe từ xa, màn hình TFT và hỗ trợ khởi hành ngang dốc Auto Hold."
      ],
      fitFor: "Khách nữ công sở, gia đình trẻ tại Vũ Thư muốn xe đẹp sang, gầm cao và nhiều công nghệ."
    }),
    makeVehicle({
      id: "kyo-thue-pin", code: "II.16", name: "VinFast KYO (Thuê Pin)",
      tagline: "Chỉ 25 triệu sở hữu xe thông minh KYO 3.000W - Đổi pin nhanh V-Green",
      segment: "doi-pin", segmentLabel: "II. Có bằng lái A1", badge: "Thuê Pin · Auto Hold",
      licenseRequired: true, pinPlan: "thue-pin", pinPlanLabel: "Thuê Pin LFP + Đổi pin nhanh V-Green",
      price: 25000000, feeTinh: 1400000, feeHP: 1700000, feeHN: 2800000,
      rangeKm: 160, topSpeed: 70, ratedPowerW: 1800, maxPowerW: 3000, trunkLiters: 21,
      weightKg: 112, seatHeightMm: 785, clearanceMm: 160, dimensionsMm: "1.999 x 694 x 1.130",
      chargeTime: "Đổi pin < 2 phút tại trạm V-Green", batterySpec: "Pin LFP 1,5 kWh (Thuê pin / Đổi pin song song)",
      smartTech: "Màn hình TFT Bluetooth, App VinFast E-Scooter định vị GPS, Auto Hold",
      images: [
        { src: "assets/images/kyo-brown.webp", caption: "VinFast KYO (Thuê Pin) - Màu Nâu tinh tế, bao tên tỉnh 26,4tr" },
        { src: "assets/images/kyo-real2.webp", caption: "Ảnh thực tế VinFast KYO sắc nét ngoài trời" }
      ],
      colors: [
        { name: "Nâu cà phê", hex: "#78350F" },
        { name: "Xanh ô-liu", hex: "#556B2F" },
        { name: "Trắng ngọc trai", hex: "#F8FAFC" }
      ],
      highlights: [
        "Tiết kiệm 5.300.000 đ chi phí mua ban đầu — bao tên tuyến tỉnh chỉ 26.400.000 đ.",
        "Đầy đủ công nghệ cao cấp của dòng KYO: động cơ 3.000W, gầm cao 160 mm, cốp 21L, TFT & Auto Hold.",
        "Linh hoạt đổi pin nhanh tại trạm V-Green không lo chai pin."
      ],
      fitFor: "Người trẻ hiện đại thích kiểu dáng sang đẹp của KYO với mức giá bao tên dưới 27 triệu."
    }),
    makeVehicle({
      id: "viper-kem-pin", code: "II.17", name: "VinFast VIPER (Kèm Pin)",
      tagline: "Thể thao nam tính 3.000W - Đổi pin < 2 phút, đi tới 156 km, chuẩn IP67",
      segment: "cao-cap", segmentLabel: "II. Có bằng lái A1", badge: "Thể thao · Đổi pin < 2p · Kèm Pin",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt Pin LFP + Đổi pin siêu nhanh < 2 phút",
      price: 34600000, feeTinh: 1500000, feeHP: 1800000, feeHN: 4100000,
      rangeKm: 156, rangeText: "82 km (1 pin) / 156 km (2 pin)", topSpeed: 70, ratedPowerW: 1800, maxPowerW: 3000, trunkLiters: 10,
      weightKg: 110, seatHeightMm: 780, clearanceMm: 138, dimensionsMm: "1.907 x 692 x 1.135",
      chargeTime: "Sạc ~4,5 giờ hoặc Đổi pin < 2 phút", batterySpec: "Pin LFP 1,5 kWh (nâng cấp 2 pin đi 156 km)",
      images: [
        { src: "assets/images/viper-sand.webp", caption: "VinFast VIPER - Vàng cát thể thao góc cạnh nam tính" },
        { src: "assets/images/tech-motor.webp", caption: "Động cơ 3.000W tăng tốc nhanh, kháng nước IP67" }
      ],
      colors: [
        { name: "Vàng cát", hex: "#D97706" },
        { name: "Đen nhám", hex: "#111827" },
        { name: "Xám titan", hex: "#475569" }
      ],
      highlights: [
        "Kiểu dáng nam tính, thể thao mạnh mẽ rất hợp giới trẻ di chuyển linh hoạt đô thị (chuẩn QV7).",
        "Động cơ 3.000W đạt 70 km/h tăng tốc nhanh, vận hành ổn định đầm chắc.",
        "Hỗ trợ cơ chế đổi pin siêu nhanh dưới 2 phút tại trạm V-Green, nâng cấp 2 pin đi tới 156 km.",
        "Pin LFP tuổi thọ cao và chuẩn kháng nước IP67 di chuyển an toàn qua mực nước ngập 0,5 m trong 30 phút."
      ],
      fitFor: "Thanh niên, nam giới thích xe góc cạnh thể thao giống Vario/AirBlade chạy điện."
    }),
    makeVehicle({
      id: "viper-thue-pin", code: "II.18", name: "VinFast VIPER (Thuê Pin)",
      tagline: "Bản thể thao 3.000W thuê pin - Tiết kiệm 5,6 triệu, đổi pin < 2 phút",
      segment: "doi-pin", segmentLabel: "II. Có bằng lái A1", badge: "Thuê Pin · Đổi pin < 2p",
      licenseRequired: true, pinPlan: "thue-pin", pinPlanLabel: "Thuê Pin LFP + Đổi pin siêu nhanh < 2 phút",
      price: 29000000, feeTinh: 1500000, feeHP: 1800000, feeHN: 4100000,
      rangeKm: 156, rangeText: "82 km (1 pin) / 156 km (2 pin)", topSpeed: 70, ratedPowerW: 1800, maxPowerW: 3000, trunkLiters: 10,
      weightKg: 110, seatHeightMm: 780, clearanceMm: 138, dimensionsMm: "1.907 x 692 x 1.135",
      chargeTime: "Đổi pin < 2 phút tại trạm V-Green", batterySpec: "Pin LFP 1,5 kWh (Thuê pin / Đổi pin V-Green)",
      images: [
        { src: "assets/images/viper-sand.webp", caption: "VinFast VIPER (Thuê Pin) - Bao tên tỉnh 30,5 triệu" },
        { src: "assets/images/tech-pin-lfp.webp", caption: "Đổi pin siêu nhanh < 2 phút, chống nước IP67" }
      ],
      colors: [
        { name: "Vàng cát", hex: "#D97706" },
        { name: "Đen nhám", hex: "#111827" },
        { name: "Xám titan", hex: "#475569" }
      ],
      highlights: [
        "Giảm ngay 5.600.000 đ chi phí đầu tư ban đầu so với mua pin — bao tên tuyến tỉnh 30.500.000 đ.",
        "Động cơ 3.000W bứt tốc 70 km/h, ngoại hình nam tính cá tính nổi bật trên đường.",
        "Đổi pin nhanh dưới 2 phút, lý tưởng cho khách đi nhiều không muốn chờ sạc."
      ],
      fitFor: "Nam giới trẻ hoặc tài xế công nghệ muốn xe dáng thể thao đẹp, đổi pin siêu nhanh."
    }),
    makeVehicle({
      id: "rasad-2pin", code: "II.19", name: "VinFast RASAD (2 Pin)",
      tagline: "Maxi-scooter Flagship 2026 - Tốc độ 100 km/h, Phanh ABS 2 kênh",
      segment: "cao-cap", segmentLabel: "II. Có bằng lái A1", badge: "Flagship 100 km/h · ABS 2 kênh",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm 02 Pin LFP hiệu suất cực cao",
      price: 65900000, feeTinh: 0, feeHP: 0, feeHN: 0,
      rangeKm: 160, topSpeed: 100, ratedPowerW: 4000, maxPowerW: 7500, trunkLiters: 28,
      weightKg: 155, seatHeightMm: 790, clearanceMm: 150, dimensionsMm: "Maxi-scooter cỡ lớn (theo thông số hãng 2026)",
      chargeTime: "~6 giờ", batterySpec: "02 Pin LFP hiệu suất cao",
      brakes: "Phanh đĩa tích hợp ABS 2 kênh độc lập cả trước & sau",
      smartTech: "Màn hình TFT lớn, Smartkey/PaaK, eSIM định vị GPS, kiểm soát lực kéo",
      images: [
        { src: "assets/images/rasad-black.webp", caption: "VinFast RASAD - Maxi-scooter Flagship đầu bảng 2026" },
        { src: "assets/images/tech-motor.webp", caption: "Hiệu năng đỉnh cao đạt tốc độ tối đa 100 km/h" }
      ],
      colors: [
        { name: "Đen bóng Flagship", hex: "#0F172A" },
        { name: "Xám titan", hex: "#475569" }
      ],
      highlights: [
        "Dòng Maxi-scooter đầu bảng 2026 của VinFast với thiết kế hầm hố, tư thế ngồi đường trường cực kỳ thoải mái.",
        "Tốc độ tối đa lên đến 100 km/h cùng quãng đường ~160 km/lần sạc, trang bị phanh ABS 2 kênh an toàn tối đa.",
        "Giá niêm yết 65.900.000 đ (đã kèm 2 Pin; phí đăng ký cập nhật theo biểu phí tại thời điểm nhận xe)."
      ],
      fitFor: "Chủ doanh nghiệp, khách hàng cao cấp đam mê xe điện hiệu năng lớn ngang SH350i/PCX."
    }),
    makeVehicle({
      id: "sadie-2pin", code: "II.20", name: "VinFast SADIE (2 Pin)",
      tagline: "Dòng xe cao cấp thế hệ mới 2026 kèm 2 Pin LFP - Thanh lịch đẳng cấp",
      segment: "cao-cap", segmentLabel: "II. Có bằng lái A1", badge: "Cao cấp 2026 · Kèm 2 Pin",
      licenseRequired: true, pinPlan: "kem-pin", pinPlanLabel: "Mua đứt kèm 02 Pin LFP cao cấp",
      price: 51900000, feeTinh: 0, feeHP: 0, feeHN: 0,
      rangeKm: 150, topSpeed: 85, ratedPowerW: 3000, maxPowerW: 5000, trunkLiters: 24,
      weightKg: 130, seatHeightMm: 780, clearanceMm: 145, dimensionsMm: "Phân khúc cao cấp 2026 (theo thông số hãng)",
      chargeTime: "~6 giờ", batterySpec: "02 Pin LFP dung lượng cao",
      brakes: "Phanh đĩa trước & sau tích hợp công nghệ an toàn cao cấp",
      smartTech: "Màn hình TFT màu, khóa thông minh, kết nối App VinFast E-Scooter & GPS",
      images: [
        { src: "assets/images/sadie-white.webp", caption: "VinFast SADIE - Trắng sữa đẳng cấp thế hệ mới 2026" },
        { src: "assets/images/tech-pin-lfp.webp", caption: "Trang bị sẵn 2 khối Pin LFP cao cấp" }
      ],
      colors: [
        { name: "Trắng sữa cao cấp", hex: "#F5F5F4" },
        { name: "Đen bóng", hex: "#0F172A" }
      ],
      highlights: [
        "Mẫu xe điện cao cấp thế hệ 2026 mang ngôn ngữ thiết kế thanh lịch sang trọng bậc nhất.",
        "Trang bị sẵn 2 khối Pin LFP đi xa ~150 km/lần sạc, động cơ khỏe vận hành siêu êm ái.",
        "Giá niêm yết 51.900.000 đ (đã kèm 2 Pin; đặt hàng sớm tại VinFast Quang Vinh 7 để nhận ưu đãi đợt đầu)."
      ],
      fitFor: "Khách hàng thu nhập cao tìm kiếm mẫu xe điện cao cấp đời mới nhất, sang trọng và tinh tế."
    })
  ];
})();
