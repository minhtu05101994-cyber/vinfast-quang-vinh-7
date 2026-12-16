/* Dữ liệu chuẩn 11 dòng Xe Máy Điện VinFast - Showroom VinFast Quang Vinh 7 (Vũ Thư) */
window.VINFAST_STORE_CONFIG = {
  storeName: "VinFast Quang Vinh 7 - Vũ Thư",
  companyName: "Công ty TNHH Kinh doanh Dịch vụ Quang Vinh",
  address: "Khu Minh Tân, xã Vũ Thư (Thị trấn Vũ Thư cũ), trục Quốc lộ 10",
  hotline: "0329.734.916",
  hotlineRaw: "0329734916",
  zaloUrl: "https://zalo.me/0329734916",
  managerName: "Nguyễn Anh Tú",
  openHours: "07:30 - 20:00 (Thứ 2 đến Chủ Nhật)"
};

window.VINFAST_VEHICLES = [
  {
    id: "motio",
    name: "VinFast Motio",
    tagline: "Gọn nhẹ thời trang - Lựa chọn số 1 cho học sinh cấp 3",
    segment: "hoc-sinh",
    segmentLabel: "Học sinh - Phổ thông",
    badge: "Không cần bằng lái",
    price: 14990000,
    priceText: "14.990.000 đ",
    priceNote: "Đã gồm ắc-quy & sạc chính hãng (liên hệ nhận ưu đãi tháng)",
    licenseRequired: false,
    batteryType: "acquy",
    batteryLabel: "Ắc-quy chì-axit kín khí (5 bình 12V-21Ah)",
    rangeKm: 82,
    topSpeed: 49,
    maxPowerW: 1500,
    trunkLiters: 22,
    featured: true,
    images: [
      { src: "assets/images/motio-main.png", caption: "VinFast Motio - Góc chính diện thể thao gọn nhẹ" },
      { src: "assets/images/motio-alt.png", caption: "VinFast Motio - Phối màu trẻ trung nổi bật" },
      { src: "assets/images/tech-motor.webp", caption: "Động cơ điện In-hub chống nước chuẩn IP67" }
    ],
    colors: [
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Đen nhám", hex: "#1E293B" },
      { name: "Hồng công nghệ", hex: "#F472B6" },
      { name: "Đỏ tươi", hex: "#DC2626" },
      { name: "Vàng năng động", hex: "#EAB308" }
    ],
    highlights: [
      "Tốc độ giới hạn an toàn 49 km/h, học sinh THPT sử dụng hợp pháp không cần bằng lái A1.",
      "Trọng lượng siêu nhẹ chỉ 95,6 kg cùng chiều cao yên 755 mm, dễ dắt và dễ chống chân.",
      "Cốp xe rộng 22 lít hiếm có trong phân khúc phổ thông, đựng vừa mũ bảo hiểm và cặp sách.",
      "Đèn pha LED Projector chiếu sáng sắc nét, 2 chế độ lái Eco/Sport linh hoạt."
    ],
    fitFor: "Học sinh THCS/THPT tại THPT Hùng Vương, Nguyễn Trãi, Vũ Tiên, Lý Bôn và người cao tuổi đi chợ, di chuyển nội thị.",
    specs: {
      motor: [
        ["Loại động cơ", "BLDC không chổi than tích hợp vành bánh sau (In-hub)"],
        ["Công suất danh định", "1.200 W"],
        ["Công suất tối đa", "1.500 W"],
        ["Tốc độ tối đa", "49 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 (hoạt động ổn định ngập sâu 0,5 m trong 30 phút)"],
        ["Yêu cầu bằng lái", "Không yêu cầu bằng lái xe"]
      ],
      battery: [
        ["Loại nguồn điện", "Ắc-quy chì-axit kín khí (5 bình 12V - 21Ah)"],
        ["Dung lượng tổng", "1,26 kWh (60V - 21Ah)"],
        ["Quãng đường / 1 lần sạc", "Tối đa 82 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "8 - 10 giờ (0 - 100%)"],
        ["Bộ sạc đi kèm", "Sạc chính hãng VinFast tự ngắt khi đầy"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.742 x 715 x 1.085 mm"],
        ["Chiều cao yên", "755 mm"],
        ["Khoảng sáng gầm xe", "155 mm"],
        ["Trọng lượng bản thân", "95,6 kg (bao gồm ắc-quy)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "22 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa trước / Phanh cơ tang trống sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi lò xo trụ"],
        ["Hệ thống đèn", "Full LED (Đèn pha LED Projector)"],
        ["Màn hình hiển thị", "Đồng hồ kỹ thuật số HMI LCD sắc nét"],
        ["Bảo hành chính hãng", "Theo chính sách VinFast toàn quốc tại Quang Vinh 7"]
      ]
    }
  },
  {
    id: "evo-lite-neo",
    name: "VinFast Evo Lite Neo",
    tagline: "Kiểu dáng thanh lịch châu Âu - Giá mềm dễ tiếp cận",
    segment: "hoc-sinh",
    segmentLabel: "Học sinh - Phổ thông",
    badge: "Không cần bằng lái",
    price: 14400000,
    priceText: "14.400.000 đ",
    priceNote: "Đã gồm bộ ắc-quy & sạc chính hãng",
    licenseRequired: false,
    batteryType: "acquy",
    batteryLabel: "Ắc-quy chì-axit kín khí (5 bình 60V-21Ah)",
    rangeKm: 78,
    topSpeed: 49,
    maxPowerW: 1600,
    trunkLiters: 17,
    featured: true,
    images: [
      { src: "assets/images/evo-lite-neo.webp", caption: "VinFast Evo Lite Neo - Thiết kế cổ điển tinh tế" },
      { src: "assets/images/evo200-lite.png", caption: "Phom dáng Evo thanh thoát phù hợp vóc dáng Việt" },
      { src: "assets/images/tech-motor.webp", caption: "Động cơ BLDC In-hub vận hành êm ái" }
    ],
    colors: [
      { name: "Xanh ô-liu", hex: "#657B5A" },
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Đỏ tươi", hex: "#DC2626" },
      { name: "Đen nhám", hex: "#1F2937" },
      { name: "Xanh tím than", hex: "#1E3A8A" }
    ],
    highlights: [
      "Thừa hưởng kiểu dáng thời trang thanh lịch dòng Evo nổi tiếng với mức giá tiết kiệm tối ưu.",
      "Yên thấp 750 mm cực kỳ thân thiện với học sinh nữ và người có chiều cao khiêm tốn.",
      "Động cơ tối đa 1.600 W leo dốc cầu Tân Đệ, hầm chung cư mượt mà, giới hạn 49 km/h an toàn.",
      "Hệ thống phanh đĩa trước chắc chắn cùng chuẩn kháng nước IP67 đi mưa yên tâm."
    ],
    fitFor: "Học sinh cấp 3, sinh viên muốn xe đẹp dáng Vespa điện với chi phí đầu tư ban đầu dưới 15 triệu.",
    specs: {
      motor: [
        ["Loại động cơ", "BLDC không chổi than tích hợp vành bánh sau (In-hub)"],
        ["Công suất danh định", "1.200 W"],
        ["Công suất tối đa", "1.600 W"],
        ["Tốc độ tối đa", "49 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 (động cơ kháng nước 0,5 m trong 30 phút)"],
        ["Yêu cầu bằng lái", "Không yêu cầu bằng lái xe"]
      ],
      battery: [
        ["Loại nguồn điện", "Ắc-quy chì-axit kín khí (5 bình mắc nối tiếp)"],
        ["Dung lượng tổng", "1,26 kWh (60V - 21Ah)"],
        ["Quãng đường / 1 lần sạc", "Tối đa 78 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "8 - 10 giờ"],
        ["Bộ sạc đi kèm", "Sạc tiêu chuẩn chính hãng VinFast"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.806 x 678 x 1.132 mm"],
        ["Chiều cao yên", "750 mm"],
        ["Khoảng sáng gầm xe", "150 mm"],
        ["Trọng lượng bản thân", "105 kg (bao gồm ắc-quy)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "17 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa trước / Phanh cơ tang trống sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi"],
        ["Hệ thống đèn", "Full LED & Đèn pha Projector"],
        ["Màn hình hiển thị", "Đồng hồ điện tử kỹ thuật số toàn phần"],
        ["Bảo hành chính hãng", "Bảo hành chính hãng VinFast toàn quốc"]
      ]
    }
  },
  {
    id: "evo200-lite",
    name: "VinFast Evo200 Lite",
    tagline: "Pin LFP siêu bền 205 km - Xe học sinh đi xa nhất phân khúc",
    segment: "hoc-sinh",
    segmentLabel: "Học sinh - Pin LFP",
    badge: "Đi xa 205 km · Không bằng lái",
    price: 22000000,
    priceText: "22.000.000 đ",
    priceNote: "Giá tham khảo kèm Pin LFP 3,5 kWh (có hỗ trợ trả góp)",
    licenseRequired: false,
    batteryType: "lfp",
    batteryLabel: "Pin LFP 3,5 kWh (Chống cháy nổ, tuổi thọ cao)",
    rangeKm: 205,
    topSpeed: 49,
    maxPowerW: 2450,
    trunkLiters: 22,
    featured: true,
    images: [
      { src: "assets/images/evo200-lite.png", caption: "VinFast Evo200 Lite - Pin LFP đi tới 205 km/lần sạc" },
      { src: "assets/images/evo200-yellow.png", caption: "Tùy chọn màu sắc thời trang nổi bật" },
      { src: "assets/images/tech-pin-lfp.webp", caption: "Công nghệ Pin LFP an toàn vượt trội, bảo hành dài hạn" }
    ],
    colors: [
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Vàng tươi", hex: "#EAB308" },
      { name: "Đỏ tươi", hex: "#DC2626" },
      { name: "Xanh tím than", hex: "#1E3A8A" },
      { name: "Đen nhám", hex: "#111827" }
    ],
    highlights: [
      "Sạc 1 lần đi học cả tuần (lên tới 205 km/lần sạc chuẩn) nhờ công nghệ Pin LFP 3,5 kWh.",
      "Pin LFP đặt dưới sàn để chân giúp trọng tâm thấp, giữ nguyên cốp rộng 22 lít cực tiện lợi.",
      "An toàn tuyệt đối cho học sinh với giới hạn tốc độ 49 km/h, không cần bằng lái xe A1.",
      "Pin LFP chống cháy nổ cao, giữ trên 70% dung lượng sau hơn 2.000 chu kỳ sạc xả."
    ],
    fitFor: "Phụ huynh muốn đầu tư 1 lần xe bền bỉ 5-8 năm cho con đi học từ cấp 3 lên đại học.",
    specs: {
      motor: [
        ["Loại động cơ", "In-hub đặt tại bánh sau"],
        ["Công suất danh định", "1.500 W"],
        ["Công suất tối đa", "2.450 W"],
        ["Tốc độ tối đa", "49 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 toàn diện cho động cơ & khối pin"],
        ["Yêu cầu bằng lái", "Không yêu cầu bằng lái xe"]
      ],
      battery: [
        ["Loại nguồn điện", "01 Pin LFP (Lithium Iron Phosphate)"],
        ["Dung lượng tổng", "3,5 kWh (70,4V - 48Ah)"],
        ["Quãng đường / 1 lần sạc", "Tối đa 205 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 10 giờ (sạc 400W) hoặc ~4 giờ (sạc nhanh 1000W)"],
        ["Vị trí đặt pin", "Dưới sàn để chân (cân bằng trọng tâm tối ưu)"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.804 x 683 x 1.127 mm"],
        ["Chiều cao yên", "750 mm"],
        ["Khoảng sáng gầm xe", "150 mm"],
        ["Trọng lượng bản thân", "100 kg (bao gồm pin LFP 28 kg)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "22 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa trước / Phanh cơ tang trống sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi"],
        ["Hệ thống đèn", "Full LED & Đèn pha Projector"],
        ["Kết nối thông minh", "App VinFast E-Scooter (định vị, kiểm tra pin, lịch sử đi)"],
        ["Bảo hành chính hãng", "Chính sách bảo hành xe & Pin LFP chính hãng VinFast"]
      ]
    }
  },
  {
    id: "evo200",
    name: "VinFast Evo200",
    tagline: "Mẫu xe điện quốc dân - 203 km/lần sạc, tốc độ 70 km/h",
    segment: "di-lam",
    segmentLabel: "Đi làm - Tiết kiệm",
    badge: "Bán chạy nhất",
    price: 22000000,
    priceText: "22.000.000 đ",
    priceNote: "Giá tham khảo kèm Pin LFP 3,5 kWh (trả góp từ 4,4 triệu)",
    licenseRequired: true,
    batteryType: "lfp",
    batteryLabel: "Pin LFP 3,5 kWh siêu bền",
    rangeKm: 203,
    topSpeed: 70,
    maxPowerW: 2500,
    trunkLiters: 22,
    featured: true,
    images: [
      { src: "assets/images/evo200-main.png", caption: "VinFast Evo200 - Mẫu xe đi làm tiết kiệm số 1" },
      { src: "assets/images/evo200-yellow.png", caption: "VinFast Evo200 - Phiên bản màu Vàng nổi bật" },
      { src: "assets/images/tech-pin-lfp.webp", caption: "Khối Pin LFP dung lượng lớn 3,5 kWh đặt sàn" }
    ],
    colors: [
      { name: "Đỏ tươi", hex: "#DC2626" },
      { name: "Vàng năng động", hex: "#EAB308" },
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Xanh tím than", hex: "#1E3A8A" },
      { name: "Đen nhám", hex: "#111827" }
    ],
    highlights: [
      "Tốc độ tối đa 70 km/h bốc khỏe, đáp ứng thoải mái tuyến QL10 Vũ Thư - Nam Định - Thái Bình.",
      "Chi phí điện sạc chỉ khoảng 10.000 đ cho 200 km, tiết kiệm 600.000 - 800.000 đ tiền xăng/tháng.",
      "Sàn để chân rộng rãi, trọng lượng 100 kg linh hoạt luồn lách chợ và khu công nghiệp.",
      "Đạt chuẩn kháng nước IP67, vận hành bền bỉ cả trong mùa mưa ngập."
    ],
    fitFor: "Công nhân các CCN Vũ Thư, Tân Minh, Minh Lãng, nhân viên văn phòng và shipper đi làm hằng ngày.",
    specs: {
      motor: [
        ["Loại động cơ", "In-hub đặt tại bánh sau"],
        ["Công suất danh định", "1.500 W"],
        ["Công suất tối đa", "2.500 W"],
        ["Tốc độ tối đa", "70 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 (ngập sâu 0,5 m trong 30 phút)"],
        ["Yêu cầu bằng lái", "Yêu cầu bằng lái hạng A1"]
      ],
      battery: [
        ["Loại nguồn điện", "01 Pin LFP thế hệ mới"],
        ["Dung lượng tổng", "3,5 kWh (70,4V - 48Ah)"],
        ["Quãng đường / 1 lần sạc", "Tối đa 203 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 10 giờ (sạc 400W) hoặc ~4 giờ (sạc 1000W)"],
        ["Vị trí đặt pin", "Dưới sàn để chân"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.804 x 683 x 1.127 mm"],
        ["Chiều cao yên", "750 mm"],
        ["Khoảng sáng gầm xe", "150 mm"],
        ["Trọng lượng bản thân", "100 kg (bao gồm pin)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "22 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa trước / Phanh cơ tang trống sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi"],
        ["Hệ thống đèn", "Full LED + Đèn pha Projector"],
        ["Kết nối thông minh", "Kết nối điện thoại qua App VinFast E-Scooter"],
        ["Bảo hành chính hãng", "Chính sách bảo hành xe & Pin LFP chính hãng VinFast"]
      ]
    }
  },
  {
    id: "evo-grand",
    name: "VinFast Evo Grand",
    tagline: "Thế hệ mới 2 khay pin linh hoạt - Quãng đường tới 262 km",
    segment: "di-lam",
    segmentLabel: "Đi làm - Thế hệ mới",
    badge: "Mới 2026 · Hỗ trợ 2 pin",
    price: 21000000,
    priceText: "21.000.000 đ",
    priceNote: "Giá tham khảo bản tiêu chuẩn (tùy chọn lắp thêm pin phụ tăng tầm)",
    licenseRequired: true,
    batteryType: "lfp",
    batteryLabel: "Pin LFP tháo rời (Hỗ trợ lắp 2 pin LFP)",
    rangeKm: 262,
    topSpeed: 70,
    maxPowerW: 2250,
    trunkLiters: 35,
    featured: true,
    images: [
      { src: "assets/images/evo-grand-black.webp", caption: "VinFast Evo Grand - Bản màu Đen sang trọng mạnh mẽ" },
      { src: "assets/images/evo-grand-olive.webp", caption: "VinFast Evo Grand Premia - Bản Xanh ô-liu thời thượng" },
      { src: "assets/images/tech-pin-lfp.webp", caption: "Khay pin LFP tháo rời tiện sạc tại nhà hoặc đổi pin" }
    ],
    colors: [
      { name: "Đen nhám", hex: "#111827" },
      { name: "Xanh ô-liu", hex: "#556B2F" },
      { name: "Trắng sữa", hex: "#F5F5F4" },
      { name: "Đỏ đô", hex: "#991B1B" }
    ],
    highlights: [
      "Thiết kế thế hệ mới hỗ trợ 2 khay pin LFP linh hoạt, mở rộng quãng đường tối đa lên đến 262 km.",
      "Pin LFP có thể tháo rời nhẹ nhàng mang lên phòng/nhà sạc tiện lợi, phù hợp cả nhà trọ & chung cư.",
      "Cốp xe cực đại lên đến 35 lít (khi dùng 1 pin), để thoải mái 2 mũ bảo hiểm và đồ đi làm.",
      "Ngoại hình trau chuốt sang trọng, vận hành êm ái ở tốc độ tối đa 70 km/h."
    ],
    fitFor: "Người đi làm xa liên huyện, tài xế công nghệ/giao hàng cần quãng đường di chuyển cực dài và cốp lớn.",
    specs: {
      motor: [
        ["Loại động cơ", "Động cơ In-hub BLDC thế hệ mới"],
        ["Công suất danh định", "1.500 W"],
        ["Công suất tối đa", "2.250 W"],
        ["Tốc độ tối đa", "70 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 tiêu chuẩn cao nhất"],
        ["Yêu cầu bằng lái", "Yêu cầu bằng lái hạng A1"]
      ],
      battery: [
        ["Loại nguồn điện", "Pin LFP tháo rời (1 pin theo xe + 1 khay mở rộng)"],
        ["Dung lượng tổng", "2,4 kWh/pin (tổng 4,8 kWh khi lắp 2 pin)"],
        ["Quãng đường / 1 lần sạc", "134 km (1 pin) / lên tới 262 km (2 pin)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 6,5 giờ / pin"],
        ["Tiện ích pin", "Tháo rời mang vào nhà sạc hoặc gắn thêm pin phụ linh hoạt"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.856 x 683 x 1.133 mm"],
        ["Chiều cao yên", "770 mm"],
        ["Khoảng sáng gầm xe", "133 mm"],
        ["Trọng lượng bản thân", "92 kg (1 pin) / 110 kg (2 pin)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "35 lít (1 pin) / 16 lít (2 pin)"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa trước / Phanh cơ tang trống sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi"],
        ["Hệ thống đèn", "Full LED thế hệ mới"],
        ["Kết nối thông minh", "Đồng hồ kỹ thuật số + Ứng dụng VinFast E-Scooter"],
        ["Bảo hành chính hãng", "Bảo hành chính hãng xe & Pin LFP tại đại lý VinFast"]
      ]
    }
  },
  {
    id: "feliz-neo",
    name: "VinFast Feliz Neo",
    tagline: "Dáng xe cao ráo thanh thoát - Pin LFP 2 kWh giá tối ưu",
    segment: "di-lam",
    segmentLabel: "Đi làm - Đô thị",
    badge: "Giá tốt · Pin LFP",
    price: 22400000,
    priceText: "22.400.000 đ",
    priceNote: "Đã gồm Pin LFP 2 kWh & sạc chính hãng",
    licenseRequired: true,
    batteryType: "lfp",
    batteryLabel: "Pin LFP 2,0 kWh thế hệ mới",
    rangeKm: 114,
    topSpeed: 60,
    maxPowerW: 2500,
    trunkLiters: 21,
    featured: false,
    images: [
      { src: "assets/images/feliz-neo-main.jpg", caption: "VinFast Feliz Neo - Kiểu dáng cao ráo hiện đại" },
      { src: "assets/images/feliz-neo-gray.png", caption: "VinFast Feliz Neo - Bản màu Xám thời thượng" },
      { src: "assets/images/tech-pin-lfp.webp", caption: "Trang bị Pin LFP bền bỉ, an toàn cao" }
    ],
    colors: [
      { name: "Xám xi măng", hex: "#64748B" },
      { name: "Đen bóng", hex: "#0F172A" },
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Đỏ rượu vang", hex: "#991B1B" },
      { name: "Xanh rêu", hex: "#3F6212" }
    ],
    highlights: [
      "Sở hữu thiết kế bánh lớn 14 inch cao ráo đặc trưng của dòng Feliz, đi qua ổ gà và vỉa hè êm ái.",
      "Trang bị Pin LFP 2,0 kWh chính hãng với mức giá dễ tiếp cận hơn đáng kể so với Feliz S.",
      "Tốc độ 60 km/h mượt mà, quãng đường 114 km đủ dùng 3-4 ngày đi làm liên tục.",
      "Cốp xe 21 lít rộng rãi cùng hệ thống đèn Full LED Projector chiếu sáng an toàn ban đêm."
    ],
    fitFor: "Nhân viên văn phòng, tiểu thương, người đi làm yêu thích dáng xe cao ráo bánh lớn nhưng tối ưu ngân sách.",
    specs: {
      motor: [
        ["Loại động cơ", "In-hub BLDC đặt tại bánh sau"],
        ["Công suất danh định", "1.500 W"],
        ["Công suất tối đa", "2.500 W"],
        ["Tốc độ tối đa", "60 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 (ngập sâu 0,5 m trong 30 phút)"],
        ["Yêu cầu bằng lái", "Yêu cầu bằng lái hạng A1"]
      ],
      battery: [
        ["Loại nguồn điện", "01 Pin LFP chính hãng"],
        ["Dung lượng tổng", "2,0 kWh"],
        ["Quãng đường / 1 lần sạc", "Tối đa 114 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 5 giờ 20 phút"],
        ["Vị trí đặt pin", "Dưới sàn để chân"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.920 x 694 x 1.140 mm"],
        ["Chiều cao yên", "777 mm"],
        ["Khoảng sáng gầm xe", "145 mm"],
        ["Trọng lượng bản thân", "99 kg (bao gồm pin)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "21 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa trước / Phanh cơ tang trống sau"],
        ["Giảm xóc trước / sau", "Ống lồng thủy lực / Giảm xóc đôi lò xo trụ"],
        ["Hệ thống đèn", "Full LED + Đèn pha Projector"],
        ["Kích thước lốp", "Vành 14 inch bám đường chắc chắn"],
        ["Bảo hành chính hãng", "Chính sách bảo hành chính hãng VinFast toàn quốc"]
      ]
    }
  },
  {
    id: "feliz-s",
    name: "VinFast Feliz S",
    tagline: "Cốp siêu rộng 25 lít - Động cơ 3.000W khỏe khoắn, đi xa 198 km",
    segment: "di-lam",
    segmentLabel: "Đi làm - Gia đình",
    badge: "Cốp 25L · 78 km/h",
    price: 29700000,
    priceText: "29.700.000 đ",
    priceNote: "Giá tham khảo kèm Pin LFP 3,5 kWh (hỗ trợ trả góp nhanh)",
    licenseRequired: true,
    batteryType: "lfp",
    batteryLabel: "Pin LFP 3,5 kWh hiệu năng cao",
    rangeKm: 198,
    topSpeed: 78,
    maxPowerW: 3000,
    trunkLiters: 25,
    featured: true,
    images: [
      { src: "assets/images/feliz-s-main.jpg", caption: "VinFast Feliz S - Thiết kế trường xe, cốp rộng 25L" },
      { src: "assets/images/feliz-s-red.webp", caption: "Phiên bản màu Đỏ thời trang nổi bật" },
      { src: "assets/images/tech-motor.webp", caption: "Động cơ In-hub 3.000W mạnh mẽ tăng tốc 78 km/h" }
    ],
    colors: [
      { name: "Đen bóng", hex: "#0F172A" },
      { name: "Đỏ rượu vang", hex: "#991B1B" },
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Bạc thanh lịch", hex: "#94A3B8" },
      { name: "Xanh rêu", hex: "#3F6212" }
    ],
    highlights: [
      "Cốp xe siêu rộng 25 lít chứa gọn 2 mũ bảo hiểm nửa đầu, áo mưa và túi xách gia đình.",
      "Động cơ In-hub công suất tối đa 3.000 W đạt tốc độ 78 km/h, chở 2 người leo dốc cực khỏe.",
      "Pin LFP 3,5 kWh cho quãng đường di chuyển gần 200 km mỗi lần sạc đầy.",
      "Chiều cao yên 770 mm và bánh lớn 14 inch mang lại cảm giác lái đầm chắc như xe tay ga."
    ],
    fitFor: "Gia đình trẻ, người đi làm cần xe khỏe chở 2 người thoải mái và cốp chứa đồ rộng rãi.",
    specs: {
      motor: [
        ["Loại động cơ", "In-hub đặt tại bánh sau"],
        ["Công suất danh định", "1.800 W"],
        ["Công suất tối đa", "3.000 W"],
        ["Tốc độ tối đa", "78 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 toàn bộ động cơ và khối pin"],
        ["Yêu cầu bằng lái", "Yêu cầu bằng lái hạng A1"]
      ],
      battery: [
        ["Loại nguồn điện", "01 Pin LFP (Lithium Iron Phosphate)"],
        ["Dung lượng tổng", "3,5 kWh (70,4V - 48Ah)"],
        ["Quãng đường / 1 lần sạc", "Tối đa 198 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 6 giờ (sạc 1000W)"],
        ["Vị trí đặt pin", "Dưới sàn để chân, tối ưu không gian cốp 25L"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.912 x 693 x 1.128 mm"],
        ["Chiều cao yên", "770 mm"],
        ["Khoảng sáng gầm xe", "135 mm"],
        ["Trọng lượng bản thân", "110 kg (bao gồm pin)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "25 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa trước / Phanh cơ tang trống sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi"],
        ["Hệ thống đèn", "Full LED + Đèn pha LED Projector"],
        ["Kết nối thông minh", "App VinFast E-Scooter (eSIM định vị, chống trộm, chẩn đoán lỗi)"],
        ["Bảo hành chính hãng", "Chính sách bảo hành xe & Pin LFP chính hãng VinFast"]
      ]
    }
  },
  {
    id: "klara-neo",
    name: "VinFast Klara Neo",
    tagline: "Thiết kế Ý thanh lịch vượt thời gian - Pin LFP 2 kWh",
    segment: "cao-cap",
    segmentLabel: "Cận cao cấp - Thời trang",
    badge: "Phong cách Ý",
    price: 28800000,
    priceText: "28.800.000 đ",
    priceNote: "Đã gồm Pin LFP 2 kWh & sạc chính hãng",
    licenseRequired: true,
    batteryType: "lfp",
    batteryLabel: "Pin LFP 2,0 kWh chính hãng",
    rangeKm: 112,
    topSpeed: 60,
    maxPowerW: 2450,
    trunkLiters: 22,
    featured: false,
    images: [
      { src: "assets/images/klara-neo-main.jpg", caption: "VinFast Klara Neo - Vẻ đẹp châu Âu tinh tế" },
      { src: "assets/images/klara-neo-alt.png", caption: "Góc nghiêng thanh lịch tôn dáng người lái" },
      { src: "assets/images/tech-pin-lfp.webp", caption: "Pin LFP an toàn, tuổi thọ cao" }
    ],
    colors: [
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Đỏ đậm", hex: "#991B1B" },
      { name: "Đen nhám", hex: "#111827" }
    ],
    highlights: [
      "Kiểu dáng Ý tinh xảo với các đường bo mềm mại, cụm đèn pha hình lục giác biểu tượng dòng Klara.",
      "Chiều cao yên 760 mm và trọng lượng nhẹ 99 kg rất vừa vặn cho chị em công sở.",
      "Cốp xe 22 lít sâu rộng cùng sàn để chân phẳng tiện mặc váy, đi làm và đưa đón con.",
      "Phanh đĩa trước, giảm xóc thủy lực êm ái cùng khả năng chống nước IP67."
    ],
    fitFor: "Chị em công sở, giáo viên, cán bộ nữ yêu thích sự thanh lịch, tinh tế của dòng Klara.",
    specs: {
      motor: [
        ["Loại động cơ", "In-hub đặt tại bánh sau"],
        ["Công suất danh định", "1.500 W"],
        ["Công suất tối đa", "2.450 W"],
        ["Tốc độ tối đa", "60 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67"],
        ["Yêu cầu bằng lái", "Yêu cầu bằng lái hạng A1"]
      ],
      battery: [
        ["Loại nguồn điện", "01 Pin LFP chính hãng"],
        ["Dung lượng tổng", "2,0 kWh"],
        ["Quãng đường / 1 lần sạc", "Tối đa 112 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 5 giờ 20 phút"],
        ["Vị trí đặt pin", "Dưới sàn để chân"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.895 x 684 x 1.130 mm"],
        ["Chiều cao yên", "760 mm"],
        ["Khoảng sáng gầm xe", "136 mm"],
        ["Trọng lượng bản thân", "99 kg (bao gồm pin)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "22 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa trước / Phanh cơ tang trống sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi"],
        ["Hệ thống đèn", "Full LED thiết kế lục giác sang trọng"],
        ["Màn hình hiển thị", "Màn hình kỹ thuật số HMI sắc nét"],
        ["Bảo hành chính hãng", "Chính sách bảo hành chính hãng VinFast toàn quốc"]
      ]
    }
  },
  {
    id: "klara-s2",
    name: "VinFast Klara S2",
    tagline: "Biểu tượng sang trọng đô thị - 194 km, phanh đĩa đôi",
    segment: "cao-cap",
    segmentLabel: "Cận cao cấp - Thời trang",
    badge: "Phanh đĩa 2 bánh",
    price: 35000000,
    priceText: "35.000.000 đ",
    priceNote: "Giá tham khảo kèm Pin LFP 3,5 kWh (hỗ trợ trả góp 0% tùy đợt)",
    licenseRequired: true,
    batteryType: "lfp",
    batteryLabel: "Pin LFP 3,5 kWh cao cấp",
    rangeKm: 194,
    topSpeed: 78,
    maxPowerW: 3000,
    trunkLiters: 23,
    featured: true,
    images: [
      { src: "assets/images/klara-s2-main.jpg", caption: "VinFast Klara S2 - Sang trọng, thời trang chuẩn Ý" },
      { src: "assets/images/klara-neo-alt.png", caption: "Chi tiết thân xe hoàn thiện cao cấp" },
      { src: "assets/images/tech-pin-lfp.webp", caption: "Pin LFP 3,5 kWh đi gần 200 km mỗi lần sạc" }
    ],
    colors: [
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Đỏ đậm", hex: "#991B1B" },
      { name: "Đen nhám", hex: "#111827" },
      { name: "Xanh đậm", hex: "#1E3A8A" },
      { name: "Xanh lục", hex: "#14532D" }
    ],
    highlights: [
      "Trang bị phanh đĩa thủy lực cho cả bánh trước và bánh sau, tăng độ an toàn vượt trội khi phanh gấp.",
      "Động cơ In-hub 3.000 W đạt tốc độ 78 km/h, vận hành êm ái không tiếng ồn, không khói xăng.",
      "Pin LFP 3,5 kWh đi xa 194 km/lần sạc, tích hợp eSIM định vị GPS & chống trộm qua App điện thoại.",
      "Nước sơn cao cấp, chi tiết mạ chrome sang trọng khẳng định đẳng cấp người lái."
    ],
    fitFor: "Cán bộ công chức, chủ kinh doanh, gia đình tại trung tâm Vũ Thư yêu cầu xe đẹp, an toàn và bền bỉ.",
    specs: {
      motor: [
        ["Loại động cơ", "In-hub BLDC đặt tại bánh sau"],
        ["Công suất danh định", "1.800 W"],
        ["Công suất tối đa", "3.000 W"],
        ["Tốc độ tối đa", "78 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 toàn diện"],
        ["Yêu cầu bằng lái", "Yêu cầu bằng lái hạng A1"]
      ],
      battery: [
        ["Loại nguồn điện", "01 Pin LFP (Lithium Iron Phosphate)"],
        ["Dung lượng tổng", "3,5 kWh (70,4V - 48Ah)"],
        ["Quãng đường / 1 lần sạc", "Tối đa 194 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 6 giờ (sạc 1000W)"],
        ["Vị trí đặt pin", "Dưới sàn để chân"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.895 x 684 x 1.130 mm"],
        ["Chiều cao yên", "760 mm"],
        ["Khoảng sáng gầm xe", "136 mm"],
        ["Trọng lượng bản thân", "112 kg (bao gồm pin)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "23 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa cả trước và sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi"],
        ["Hệ thống đèn", "Full LED + Đèn pha LED Projector"],
        ["Kết nối thông minh", "Tích hợp eSIM, định vị GPS, quản lý qua App VinFast"],
        ["Bảo hành chính hãng", "Chính sách bảo hành xe & Pin LFP chính hãng VinFast"]
      ]
    }
  },
  {
    id: "vento-s",
    name: "VinFast Vento S",
    tagline: "Công nghệ thông minh PaaK - Phanh ABS - Động cơ Side Motor 5.200W",
    segment: "cao-cap",
    segmentLabel: "Cao cấp - Công nghệ",
    badge: "Phanh ABS · PaaK",
    price: 50000000,
    priceText: "50.000.000 đ",
    priceNote: "Giá tham khảo kèm Pin LFP 3,5 kWh",
    licenseRequired: true,
    batteryType: "lfp",
    batteryLabel: "Pin LFP 3,5 kWh cao cấp",
    rangeKm: 160,
    topSpeed: 89,
    maxPowerW: 5200,
    trunkLiters: 25,
    featured: true,
    images: [
      { src: "assets/images/vento-s-main.png", caption: "VinFast Vento S - Ngoại hình thể thao công nghệ cao" },
      { src: "assets/images/tech-motor.webp", caption: "Động cơ đặt bên Side Motor 5.200W bứt tốc ấn tượng" },
      { src: "assets/images/tech-pin-lfp.webp", caption: "Pin LFP 3,5 kWh đặt sàn tối ưu cốp 25 lít" }
    ],
    colors: [
      { name: "Vàng đồng", hex: "#CA8A04" },
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Đen bóng", hex: "#0F172A" },
      { name: "Đỏ đậm", hex: "#991B1B" },
      { name: "Xanh ngọc", hex: "#0F766E" }
    ],
    highlights: [
      "Công nghệ khóa thông minh PaaK (Phone As A Key): mở khóa, khởi động xe bằng điện thoại không cần chìa cơ.",
      "Trang bị hệ thống chống bó cứng phanh ABS Continental ở bánh trước, cực kỳ an toàn khi phanh đường trơn.",
      "Động cơ IPM đặt bên (Side Motor) công suất lên tới 5.200 W, tốc độ tối đa ~89 km/h bứt tốc mạnh mẽ.",
      "Cốp xe rộng 25 lít kết hợp kết nối eSIM định vị GPS, cảnh báo chống trộm thông minh."
    ],
    fitFor: "Khách hàng yêu công nghệ, thích cảm giác lái bốc mạnh, an toàn phanh ABS và tiện ích mở khóa không cần chìa.",
    specs: {
      motor: [
        ["Loại động cơ", "Động cơ IPM đặt bên (Side Motor) truyền động dây đai"],
        ["Công suất danh định", "3.000 W"],
        ["Công suất tối đa", "5.200 W"],
        ["Tốc độ tối đa", "89 km/h"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 toàn bộ động cơ và khối pin"],
        ["Yêu cầu bằng lái", "Yêu cầu bằng lái hạng A1"]
      ],
      battery: [
        ["Loại nguồn điện", "01 Pin LFP (Lithium Iron Phosphate)"],
        ["Dung lượng tổng", "3,5 kWh (70,4V - 48Ah)"],
        ["Quãng đường / 1 lần sạc", "Tối đa 160 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 6 giờ (sạc 1000W)"],
        ["Vị trí đặt pin", "Dưới sàn để chân"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.863 x 692 x 1.100 mm"],
        ["Chiều cao yên", "780 mm"],
        ["Khoảng sáng gầm xe", "135 mm"],
        ["Trọng lượng bản thân", "122 kg (bao gồm pin)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "25 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa ABS Continental trước / Phanh đĩa sau"],
        ["Giảm xóc trước / sau", "Ống lồng giảm chấn thủy lực / Giảm xóc đôi cao cấp"],
        ["Hệ thống đèn", "Full LED + Đèn pha LED Projector tự động"],
        ["Công nghệ thông minh", "PaaK (mở xe bằng điện thoại), Smartkey, eSIM, GPS"],
        ["Bảo hành chính hãng", "Chính sách bảo hành xe & Pin LFP chính hãng VinFast"]
      ]
    }
  },
  {
    id: "theon-s",
    name: "VinFast Theon S",
    tagline: "Đỉnh cao hiệu năng 7.100W - Tốc độ 99 km/h - Phanh ABS 2 kênh",
    segment: "cao-cap",
    segmentLabel: "Siêu cao cấp - Hiệu năng",
    badge: "Flagship · ABS 2 kênh",
    price: 63000000,
    priceText: "63.000.000 đ",
    priceNote: "Giá tham khảo kèm Pin LFP 3,5 kWh",
    licenseRequired: true,
    batteryType: "lfp",
    batteryLabel: "Pin LFP 3,5 kWh hiệu suất cao",
    rangeKm: 150,
    topSpeed: 99,
    maxPowerW: 7100,
    trunkLiters: 24,
    featured: true,
    images: [
      { src: "assets/images/theon-s-main.jpg", caption: "VinFast Theon S - Đỉnh cao xe máy điện hiệu năng Việt" },
      { src: "assets/images/theon-s-alt.png", caption: "Thiết kế bề thế, khung gầm vững chãi chuẩn phân khối lớn" },
      { src: "assets/images/tech-motor.webp", caption: "Động cơ trung tâm Mid-Motor 7.100W tăng tốc 0-50 km/h < 5 giây" }
    ],
    colors: [
      { name: "Đen bóng", hex: "#0F172A" },
      { name: "Trắng ngọc trai", hex: "#F8FAFC" },
      { name: "Đỏ đậm", hex: "#991B1B" }
    ],
    highlights: [
      "Động cơ đặt giữa (Mid-Motor) truyền động xích công suất cực đại 7.100 W, tốc độ 99 km/h, tăng tốc 0-50 km/h dưới 5 giây.",
      "Trang bị phanh đĩa ABS 2 kênh Continental độc lập cả bánh trước và bánh sau — đỉnh cao an toàn.",
      "Giảm xóc Showa cao cấp danh tiếng Nhật Bản cho trải nghiệm vận hành cực kỳ đầm chắc ở tốc độ cao.",
      "Tích hợp đầy đủ công nghệ PaaK, Smartkey, kết nối HMI tích hợp eSIM & ứng dụng VinFast."
    ],
    fitFor: "Khách hàng cao cấp tìm kiếm cảm giác lái mạnh mẽ ngang xe ga phân khối lớn với trang bị an toàn ABS 2 kênh cao nhất.",
    specs: {
      motor: [
        ["Loại động cơ", "Động cơ trung tâm (Mid-Motor) truyền động xích"],
        ["Công suất danh định", "3.500 W"],
        ["Công suất tối đa", "7.100 W"],
        ["Tốc độ tối đa", "99 km/h (0 - 50 km/h trong 4,9 giây)"],
        ["Chế độ lái", "2 chế độ (Eco / Sport)"],
        ["Chuẩn chống nước", "IP67 toàn diện"],
        ["Yêu cầu bằng lái", "Yêu cầu bằng lái hạng A1"]
      ],
      battery: [
        ["Loại nguồn điện", "01 Pin LFP (Lithium Iron Phosphate)"],
        ["Dung lượng tổng", "3,5 kWh (70,4V - 48Ah)"],
        ["Quãng đường / 1 lần sạc", "Tối đa 150 km (điều kiện tiêu chuẩn 30 km/h)"],
        ["Thời gian sạc tiêu chuẩn", "Khoảng 6 giờ (sạc 1000W)"],
        ["Vị trí đặt pin", "Dưới sàn để chân, cân bằng trọng tâm 50/50"]
      ],
      dimensions: [
        ["Dài x Rộng x Cao", "1.994 x 690 x 1.150 mm"],
        ["Chiều cao yên", "780 mm"],
        ["Khoảng sáng gầm xe", "145 mm"],
        ["Trọng lượng bản thân", "145 kg (bao gồm pin)"],
        ["Tải trọng tối đa", "130 kg"],
        ["Thể tích cốp xe", "24 lít"]
      ],
      chassis: [
        ["Phanh trước / sau", "Phanh đĩa ABS 2 kênh Continental cả trước và sau"],
        ["Giảm xóc trước / sau", "Giảm xóc thủy lực cao cấp Showa (Nhật Bản)"],
        ["Hệ thống đèn", "Full LED + Đèn pha LED Projector cường độ cao"],
        ["Công nghệ thông minh", "PaaK, Smartkey, HMI tích hợp eSIM, định vị GPS"],
        ["Bảo hành chính hãng", "Chính sách bảo hành xe & Pin LFP chính hãng VinFast"]
      ]
    }
  }
];
