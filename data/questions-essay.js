(function () {
  window.CBApp = window.CBApp || {};

  // Diverse essay pool focused on the confirmed exam format:
  // Default: 2 calculation essays = 3.0 points (1.5đ + 1.5đ, or 2.0đ + 1.0đ).
  // Also retains theory essays for optional manual selection / review.
  CBApp.essayQuestions = [
    // ===== 1.5 ĐIỂM — 100% TÍNH TOÁN (DẠNG CHUẨN 2 CÂU × 1.5đ = 3.0đ) =====
    {
      id: "ec15_01",
      chapter: "c6",
      points: 1.5,
      hasCalc: true,
      source: "Đề thi thật 27/01/2026 — Mã đề 02, Câu 1 · Ngân hàng 200 câu (C138, C141)",
      prompt: "Một cảm biến Strain Gage có điện trở chưa biến dạng R = 120 Ω và hệ số nhạy G = 2,0 được gắn lên một thanh thép chịu ứng suất kéo gây độ biến dạng ε = 500 × 10⁻⁶.\n(a) Tính độ thay đổi điện trở ΔR của cảm biến.\n(b) Nếu cảm biến này được lắp vào một mạch cầu Wheatstone (quarter bridge) với điện áp nguồn Vex = 10 V, tính điện áp đầu ra Vo (giả sử cầu cân bằng ban đầu).",
      modelAnswer:
        "(a) Áp dụng công thức hệ số nhạy: G = (ΔR / R) / ε ⇒ ΔR = R · G · ε = 120 × 2,0 × 500 × 10⁻⁶ = 0,12 Ω (= 120 mΩ).\n" +
        "(b) Với cầu 1/4 cân bằng ban đầu (biến dạng nhỏ ΔR ≪ R):\n" +
        "• Công thức xấp xỉ tuyến tính: Vo ≈ (Vex / 4) · (ΔR / R) = (10 / 4) × (0,12 / 120) = 2,5 × 10⁻³ V = 2,5 mV.\n" +
        "• (Nếu dùng công thức chính xác: Vo = Vex · ΔR / (4R + 2ΔR) = 10 × 0,12 / (480 + 0,24) ≈ 2,499 mV — sai lệch phi tuyến rất nhỏ ≈ 0,05%.)",
      inputs: [
        {"key": "a", "label": "(a) ΔR", "unit": "Ω", "answer": 0.12, "tol": 0.002, "pts": 0.7},
        {"key": "b", "label": "(b) Vo", "unit": "mV", "answer": 2.5, "tol": 0.02, "pts": 0.8}
      ],
      rubric: [
        { text: "(a) Viết đúng công thức ΔR = R · G · ε", pts: 0.3 },
        { text: "(a) Tính đúng ΔR = 0,12 Ω (120 mΩ)", pts: 0.4 },
        { text: "(b) Viết đúng công thức cầu 1/4: Vo = (Vex/4)(ΔR/R) hoặc bản chính xác", pts: 0.35 },
        { text: "(b) Tính đúng Vo ≈ 2,5 mV (hoặc 2,499 mV)", pts: 0.45 }
      ]
    },
    {
      id: "ec15_02",
      chapter: "c5",
      points: 1.5,
      hasCalc: true,
      source: "Đề thi thật 27/01/2026 — Mã đề 02, Câu 2 · Ngân hàng 200 câu (C70, C115)",
      prompt: "Một cảm biến dịch chuyển tuyến tính LVDT có độ nhạy định mức là S = 250 mV/mm, cấp nguồn kích thích Vex = 5 V. Đầu ra LVDT được chỉnh lưu và đưa vào bộ ADC 10-bit có dải đầu vào 0–5 V.\n(a) Tính điện áp đầu ra của LVDT khi lõi từ dịch chuyển Δx = 5 mm.\n(b) Xác định dịch chuyển nhỏ nhất Δxmin mà bộ ADC có thể phân biệt được.",
      modelAnswer:
        "(a) Điện áp đầu ra LVDT khi Δx = 5 mm:\nVout = S · Δx = 250 mV/mm × 5 mm = 1250 mV = 1,25 V.\n" +
        "(b) Độ phân giải điện áp của ADC 10-bit trên dải 0–5 V:\n" +
        "• Quy ước chia 2^N mức: 1 LSB = Vref / 2¹⁰ = 5 / 1024 ≈ 4,883 mV.\n" +
        "• Dịch chuyển nhỏ nhất phân biệt được: Δxmin = 1 LSB / S = 4,883 mV / (250 mV/mm) ≈ 0,0195 mm (= 19,53 μm).\n" +
        "(Lưu ý: nếu chia 2^N − 1 = 1023 thì 1 LSB ≈ 4,888 mV và Δxmin ≈ 0,0196 mm.)",
      inputs: [
        {"key": "a", "label": "(a) Vout", "unit": "V", "answer": 1.25, "tol": 0.02, "pts": 0.5},
        {"key": "b", "label": "(b) Δxmin", "unit": "mm", "answer": 0.0195, "tol": 0.0005, "pts": 1.0}
      ],
      rubric: [
        { text: "(a) Tính đúng Vout = 250 × 5 = 1,25 V (1250 mV)", pts: 0.5 },
        { text: "(b) Tính đúng độ phân giải ADC 10-bit: 1 LSB ≈ 4,88 mV (5/1024 hoặc 5/1023)", pts: 0.5 },
        { text: "(b) Tính đúng Δxmin = 1 LSB / S ≈ 0,0195 mm (19,5 μm)", pts: 0.5 }
      ]
    },
    {
      id: "ec15_03",
      chapter: "c6",
      points: 1.5,
      hasCalc: true,
      source: "Đề thi thật 27/01/2026 — Mã đề 06, Câu 1 · Ngân hàng 200 câu (C179, C198)",
      prompt: "Một cảm biến Pt100 có điện trở ở 0°C là R₀ = 100 Ω và hệ số nhiệt điện trở α = 0,00385 1/°C (lưu ý đề gốc in nhầm đơn vị Ω/°C).\n(a) Tính điện trở của cảm biến ở nhiệt độ 80°C.\n(b) Để tránh sai số do tự phát nóng (self-heating), dòng điện qua cảm biến được giới hạn ở mức I = 2 mA. Tính điện áp rơi trên cảm biến ở 80°C.",
      modelAnswer:
        "(a) Áp dụng quan hệ tuyến tính RTD:\nR(T) = R₀ · [1 + α · (T − T₀)] = 100 × [1 + 0,00385 × (80 − 0)] = 100 × 1,308 = 130,8 Ω.\n" +
        "(b) Với dòng điện giới hạn I = 2 mA = 0,002 A:\nV = I · R(80°C) = 0,002 × 130,8 = 0,2616 V = 261,6 mV.",
      inputs: [
        {"key": "a", "label": "(a) R(80°C)", "unit": "Ω", "answer": 130.8, "tol": 0.2, "pts": 0.8},
        {"key": "b", "label": "(b) V", "unit": "V", "answer": 0.2616, "tol": 0.002, "pts": 0.7}
      ],
      rubric: [
        { text: "(a) Viết đúng công thức R(T) = R₀[1 + α(T − T₀)]", pts: 0.35 },
        { text: "(a) Tính đúng R(80°C) = 130,8 Ω", pts: 0.45 },
        { text: "(b) Áp dụng định luật Ohm V = I · R và đổi đúng đơn vị mA → A", pts: 0.25 },
        { text: "(b) Tính đúng V = 0,2616 V (261,6 mV)", pts: 0.45 }
      ]
    },
    {
      id: "ec15_04",
      chapter: "c5",
      points: 1.5,
      hasCalc: true,
      source: "Đề thi thật 27/01/2026 — Mã đề 06, Câu 2 · Ngân hàng 200 câu (C107, C109)",
      prompt: "Một encoder gia tăng (incremental encoder) có độ phân giải 200 xung/vòng (PPR) gắn vào trục động cơ.\n(a) Tính độ phân giải góc (độ) ở chế độ đọc sườn dương của một kênh đầu ra (1X).\n(b) Nếu dùng mạch giải mã quadrature (đọc cả sườn dương và sườn âm của cả 2 kênh — 4X), độ phân giải góc thực tế là bao nhiêu?\n(c) Nếu trục quay tốc độ 500 vòng/phút, tính tần số của mỗi chuỗi xung đầu ra.",
      modelAnswer:
        "(a) Chế độ 1X (200 xung/vòng): Δθ₁ₓ = 360° / 200 = 1,8°/xung.\n" +
        "(b) Chế độ 4X (4 × 200 = 800 cạnh xung/vòng): Δθ₄ₓ = 360° / 800 = 0,45°/cạnh.\n" +
        "(c) Đổi tốc độ quay: n = 500 vòng/phút = 500 / 60 = 8,333 vòng/giây.\n" +
        "Tần số của MỖI chuỗi xung đầu ra (trước giải mã 4X): f = n × PPR = (500 / 60) × 200 ≈ 1666,67 Hz (≈ 1,67 kHz).\n" +
        "(Bẫy: không nhân 4 vì đề hỏi tần số mỗi kênh đầu ra, không phải tần số đếm sau mạch giải mã 4X!)",
      inputs: [
        {"key": "a", "label": "(a) Độ phân giải 1X", "unit": "°", "answer": 1.8, "tol": 0.02, "pts": 0.4},
        {"key": "b", "label": "(b) Độ phân giải 4X", "unit": "°", "answer": 0.45, "tol": 0.01, "pts": 0.5},
        {"key": "c", "label": "(c) Tần số mỗi kênh", "unit": "Hz", "answer": 1666.67, "tol": 5, "pts": 0.6}
      ],
      rubric: [
        { text: "(a) Tính đúng độ phân giải 1X = 1,8°", pts: 0.4 },
        { text: "(b) Tính đúng độ phân giải quadrature 4X = 0,45°", pts: 0.5 },
        { text: "(c) Đổi đúng RPM → vòng/giây và tính f ≈ 1666,67 Hz (không nhân nhầm 4)", pts: 0.6 }
      ]
    },
    {
      id: "ec15_05",
      chapter: "c6",
      points: 1.5,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C155, C156)",
      prompt: "Một cảm biến lực (load cell cầu đầy đủ) có độ nhạy toàn thang đo 2 mV/V, tải trọng định mức 100 kg, cấp nguồn kích thích VB = 5 V.\n(a) Tính điện áp đầu ra của load cell khi đặt tải 100 kg và khi đặt tải 40 kg.\n(b) Muốn đưa tín hiệu định mức này vào bộ ADC có dải 0–5 V của vi điều khiển, cần chọn hệ số khuếch đại G của bộ khuếch đại đo lường (IA) là bao nhiêu? Khi đó mỗi 1 kg ứng với bao nhiêu mV sau khuếch đại?",
      modelAnswer:
        "(a) Điện áp ra tại tải định mức 100 kg: Vfs = 2 mV/V × 5 V = 10 mV.\n" +
        "Tại tải 40 kg (tuyến tính): V40 = 10 mV × (40 / 100) = 4 mV.\n" +
        "(b) Hệ số khuếch đại IA để 10 mV khớp 5 V:\nG = 5 V / 10 mV = 5000 mV / 10 mV = 500.\n" +
        "Độ nhạy sau khuếch đại: 5 V / 100 kg = 50 mV/kg.",
      inputs: [
        {"key": "a1", "label": "(a) Vout tại 100 kg", "unit": "mV", "answer": 10, "tol": 0.1, "pts": 0.3},
        {"key": "a2", "label": "(a) Vout tại 40 kg", "unit": "mV", "answer": 4, "tol": 0.1, "pts": 0.3},
        {"key": "b1", "label": "(b) Hệ số khuếch đại G", "unit": "", "answer": 500, "tol": 1, "pts": 0.55},
        {"key": "b2", "label": "(b) Độ nhạy sau KĐ", "unit": "mV/kg", "answer": 50, "tol": 0.5, "pts": 0.35}
      ],
      rubric: [
        { text: "(a) Tính đúng V100 = 10 mV và V40 = 4 mV", pts: 0.6 },
        { text: "(b) Tính đúng hệ số khuếch đại G = 500", pts: 0.55 },
        { text: "(b) Tính đúng độ nhạy sau khuếch đại = 50 mV/kg", pts: 0.35 }
      ]
    },
    {
      id: "ec15_06",
      chapter: "c4",
      points: 1.5,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C144, C145)",
      prompt: "Một mạch cầu Wheatstone gồm 4 điện trở R₁ = R₂ = R₃ = 100 Ω và R₄ = 102 Ω, cấp nguồn DC Vin = 10 V.\n(a) Tính điện áp đầu ra Vo theo biểu thức Vo = Vin · [R₂/(R₁+R₂) − R₃/(R₃+R₄)].\n(b) Nếu cả 4 nhánh đều là strain gauge 100 Ω khi cân bằng, tính tổng công suất tỏa nhiệt của cả mạch cầu và công suất trên mỗi điện trở.",
      modelAnswer:
        "(a) Điện áp đầu ra:\nVo = 10 × (100/200 − 100/202) = 10 × (0,5 − 0,49505) ≈ +0,0495 V (= +49,5 mV).\n" +
        "(b) Khi cân bằng (R₁=R₂=R₃=R₄=100 Ω), điện trở tương đương của cả cầu là Req = (2R // 2R) = R = 100 Ω.\n" +
        "• Tổng công suất cả cầu: Ptotal = Vin² / R = 10² / 100 = 1,0 W.\n" +
        "• Công suất trên mỗi strain gauge (điện áp mỗi nhánh = Vin/2 = 5 V): P1 = (Vin/2)² / R = 25 / 100 = 0,25 W (250 mW).",
      inputs: [
        {"key": "a", "label": "(a) Vo", "unit": "mV", "answer": 49.5, "tol": 0.3, "pts": 0.7},
        {"key": "b1", "label": "(b) Ptotal", "unit": "W", "answer": 1.0, "tol": 0.02, "pts": 0.45},
        {"key": "b2", "label": "(b) P mỗi gauge", "unit": "W", "answer": 0.25, "tol": 0.01, "pts": 0.35}
      ],
      rubric: [
        { text: "(a) Thay số đúng và tính ra Vo ≈ +49,5 mV (+0,0495 V)", pts: 0.7 },
        { text: "(b) Tính đúng tổng công suất Ptotal = 1,0 W", pts: 0.45 },
        { text: "(b) Tính đúng công suất mỗi gauge P1 = 0,25 W (250 mW)", pts: 0.35 }
      ]
    },
    {
      id: "ec15_07",
      chapter: "c3",
      points: 1.5,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C66, C67, C68)",
      prompt: "Cho mạch khuếch đại vi sai cân bằng dùng Op-Amp lý tưởng với R₁ = R₃ = 10 kΩ, R₂ = R₄ = 100 kΩ.\n(a) Khi hai tín hiệu đầu vào là V₁ = 2,50 V và V₂ = 2,55 V, tính điện áp đầu ra Vout và độ lợi vi sai Ad.\n(b) Nếu trong thực tế độ lợi đồng pha đo được là Ac = 0,01, tính chỉ số triệt tín hiệu đồng pha CMRR (theo tỷ số tuyến tính và theo dB).",
      modelAnswer:
        "(a) Với mạch vi sai cân bằng (R₁ = R₃, R₂ = R₄):\nAd = R₂ / R₁ = 100 / 10 = 10.\nVout = Ad · (V₂ − V₁) = 10 × (2,55 − 2,50) = 0,5 V (= 500 mV).\n" +
        "(b) Chỉ số CMRR:\n• Tỷ số tuyến tính: CMRR = Ad / Ac = 10 / 0,01 = 1000.\n• Theo dB: CMRR(dB) = 20 · log₁₀(1000) = 60 dB.",
      inputs: [
        {"key": "a1", "label": "(a) Ad", "unit": "", "answer": 10, "tol": 0.05, "pts": 0.35},
        {"key": "a2", "label": "(a) Vout", "unit": "V", "answer": 0.5, "tol": 0.01, "pts": 0.4},
        {"key": "b1", "label": "(b) CMRR tuyến tính", "unit": "", "answer": 1000, "tol": 5, "pts": 0.35},
        {"key": "b2", "label": "(b) CMRR (dB)", "unit": "dB", "answer": 60, "tol": 0.2, "pts": 0.4}
      ],
      rubric: [
        { text: "(a) Xác định đúng độ lợi vi sai Ad = 10", pts: 0.35 },
        { text: "(a) Tính đúng Vout = 0,5 V (500 mV)", pts: 0.4 },
        { text: "(b) Tính đúng CMRR tuyến tính = 1000", pts: 0.35 },
        { text: "(b) Tính đúng CMRR(dB) = 60 dB", pts: 0.4 }
      ]
    },
    {
      id: "ec15_08",
      chapter: "c6",
      points: 1.5,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C186, C188)",
      prompt: "Một Thermistor NTC có R₀ = 10 kΩ tại T₀ = 25°C (298,15 K) và hằng số β = 3500 K.\n(a) Tính điện trở của thermistor ở nhiệt độ T = 50°C (323,15 K) theo công thức R(T) = R₀ · exp[β · (1/T − 1/T₀)].\n(b) Nếu hệ số tự tỏa nhiệt của thermistor trong không khí tĩnh là 1,0°C/mW và công suất điện tiêu tán là P = 2,5 mW, tính độ tăng nhiệt độ tự nóng ΔT.",
      modelAnswer:
        "(a) Đổi nhiệt độ sang Kelvin: T₀ = 298,15 K; T = 323,15 K.\n" +
        "Số mũ: β(1/T − 1/T₀) = 3500 × (1/323,15 − 1/298,15) ≈ 3500 × (−2,595 × 10⁻⁴) ≈ −0,9083.\n" +
        "R(50°C) = 10 000 × e^(−0,9083) ≈ 4032 Ω ≈ 4,03 kΩ.\n" +
        "(b) Độ tăng nhiệt độ tự nóng: ΔT = P × 1,0°C/mW = 2,5 × 1,0 = 2,5°C.",
      inputs: [
        {"key": "a", "label": "(a) R(50°C)", "unit": "kΩ", "answer": 4.03, "tol": 0.05, "pts": 1.05},
        {"key": "b", "label": "(b) ΔT tự nóng", "unit": "°C", "answer": 2.5, "tol": 0.05, "pts": 0.45}
      ],
      rubric: [
        { text: "(a) Đổi đúng sang Kelvin (298,15 K và 323,15 K)", pts: 0.35 },
        { text: "(a) Áp dụng đúng công thức hàm mũ và tính ra R(50°C) ≈ 4,03 kΩ", pts: 0.7 },
        { text: "(b) Tính đúng độ tự tỏa nhiệt ΔT = 2,5°C", pts: 0.45 }
      ]
    },
    {
      id: "ec15_09",
      chapter: "c6",
      points: 1.5,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C190, C191, C195)",
      prompt: "Một cặp nhiệt điện loại K có hệ số Seebeck xấp xỉ S = 41 μV/°C.\n(a) Nếu đầu nóng ở 200°C và đầu lạnh ở 25°C, tính điện áp đầu ra đo được. Nếu hệ thống quên bù đầu lạnh (mặc định coi đầu lạnh ở 0°C), nhiệt độ hiển thị bị sai thành bao nhiêu?\n(b) Nếu nối trực tiếp điện áp này vào ADC 10-bit (Vref = 5 V), ADC đọc được mấy mức số? Cần khuếch đại độ lợi bao nhiêu để dải 0–250°C khớp 0–5 V?",
      modelAnswer:
        "(a) Điện áp đầu ra: V = S · (Tnóng − Tlạnh) = 41 × (200 − 25) = 7175 μV = 7,175 mV.\n" +
        "Nếu quên bù đầu lạnh (coi Tlạnh = 0°C): T_hiển_thị = 7175 / 41 = 175°C (thấp hơn thực tế 25°C).\n" +
        "(b) Bước lượng tử ADC 10-bit: 1 LSB = 5 / 1024 ≈ 4,883 mV → 7,175 mV chỉ ứng với 7,175 / 4,883 ≈ 1,47 (tức 1–2 mức số!).\n" +
        "Điện áp tại 250°C (so với 0°C): V250 = 41 μV/°C × 250°C = 10,25 mV → độ lợi cần thiết G = 5000 / 10,25 ≈ 488 lần.",
      inputs: [
        {"key": "a1", "label": "(a) V đo được", "unit": "mV", "answer": 7.175, "tol": 0.03, "pts": 0.4},
        {"key": "a2", "label": "(a) T hiển thị sai", "unit": "°C", "answer": 175, "tol": 1, "pts": 0.35},
        {"key": "b1", "label": "(b) 1 LSB (ADC 10-bit)", "unit": "mV", "answer": 4.88, "tol": 0.05, "pts": 0.35},
        {"key": "b2", "label": "(b) Độ lợi G", "unit": "lần", "answer": 488, "tol": 2, "pts": 0.4}
      ],
      rubric: [
        { text: "(a) Tính đúng V = 7,175 mV", pts: 0.4 },
        { text: "(a) Suy ra đúng nhiệt độ hiển thị sai 175°C khi quên bù đầu lạnh", pts: 0.35 },
        { text: "(b) Tính đúng 1 LSB ≈ 4,88 mV (chỉ được 1–2 mức số)", pts: 0.35 },
        { text: "(b) Tính đúng độ lợi G ≈ 488 lần để 0–250°C khớp 0–5 V", pts: 0.4 }
      ]
    },
    {
      id: "ec15_10",
      chapter: "c5",
      points: 1.5,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C113, C112)",
      prompt: "Một biến trở con chạy thẳng có tổng điện trở Rp = 10 kΩ, chiều dài l = 100 mm, cấp nguồn Vr = 10 V.\n(a) Khi không xét hiệu ứng tải, tính điện áp ra tại vị trí con chạy x = 50 mm.\n(b) Nếu mắc trực tiếp vôn kế có trở kháng vào Rm = 10 kΩ vào chân con chạy ở vị trí x = 50 mm (không có mạch đệm), tính điện áp đo được và sai số do hiệu ứng tải.",
      modelAnswer:
        "(a) Không có tải tại x = 50 mm (giữa thang): Videal = Vr · (x / l) = 10 × 0,5 = 5,0 V.\n" +
        "(b) Hai nửa biến trở là 5 kΩ và 5 kΩ. Nửa dưới mắc song song Rm = 10 kΩ:\nR// = (5 × 10) / (5 + 10) = 10/3 ≈ 3,333 kΩ.\n" +
        "Điện áp đo được: Vm = 10 × [3,333 / (5 + 3,333)] = 10 × (2/5) = 4,0 V.\n" +
        "Sai số hiệu ứng tải: ΔV = Vm − Videal = 4,0 − 5,0 = −1,0 V (lệch −20% so với lý tưởng).",
      inputs: [
        {"key": "a", "label": "(a) V lý tưởng", "unit": "V", "answer": 5.0, "tol": 0.05, "pts": 0.4},
        {"key": "b1", "label": "(b) V đo được (có tải)", "unit": "V", "answer": 4.0, "tol": 0.05, "pts": 0.7},
        {"key": "b2", "label": "(b) Sai số ΔV", "unit": "V", "answer": -1.0, "tol": 0.05, "pts": 0.4}
      ],
      rubric: [
        { text: "(a) Tính đúng Videal = 5,0 V", pts: 0.4 },
        { text: "(b) Tính đúng điện trở tương đương nhánh dưới R// = 3,33 kΩ (10/3 kΩ)", pts: 0.45 },
        { text: "(b) Tính đúng Vm = 4,0 V và sai số −1,0 V", pts: 0.65 }
      ]
    },
    {
      id: "ec15_11",
      chapter: "c4",
      points: 1.5,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C69, C71, C75)",
      prompt: "Một tín hiệu cảm biến có băng thông fmax = 10 kHz và dải điện áp từ −5 V đến +5 V được số hóa bằng bộ ADC 12-bit.\n(a) Theo định lý Nyquist, xác định tần số lấy mẫu tối thiểu fs và chu kỳ lấy mẫu tối đa Ts.\n(b) Tính độ phân giải điện áp (1 LSB) của ADC theo quy ước 2^N mức và giải thích ngắn gọn vì sao vẫn cần mạch Sample & Hold (S/H).",
      modelAnswer:
        "(a) Theo định lý Nyquist: fs ≥ 2 · fmax = 2 × 10 = 20 kHz.\nChu kỳ lấy mẫu tối đa: Ts = 1 / fs = 1 / 20 000 = 50 μs.\n" +
        "(b) Dải toàn thang đo ΔV = 5 − (−5) = 10 V.\n1 LSB = 10 / 2¹² = 10 / 4096 ≈ 2,44 mV.\n" +
        "Cần mạch S/H để giữ ổn định điện áp trên tụ trong suốt quá trình ADC chuyển đổi; nếu không dùng S/H, thời gian mở cửa tối đa ΔTa = 2 / (2¹² · 2π · 10⁴) ≈ 7,8 ns (rất bé so với Ts = 50 μs).",
      inputs: [
        {"key": "a1", "label": "(a) fs tối thiểu", "unit": "kHz", "answer": 20, "tol": 0.1, "pts": 0.3},
        {"key": "a2", "label": "(a) Ts tối đa", "unit": "μs", "answer": 50, "tol": 0.2, "pts": 0.3},
        {"key": "b", "label": "(b) 1 LSB", "unit": "mV", "answer": 2.44, "tol": 0.03, "pts": 0.9}
      ],
      rubric: [
        { text: "(a) Tính đúng fs ≥ 20 kHz và Ts ≤ 50 μs", pts: 0.55 },
        { text: "(b) Xác định đúng span = 10 V và tính 1 LSB ≈ 2,44 mV", pts: 0.55 },
        { text: "(b) Giải thích đúng vai trò giữ điện áp ổn định của S/H", pts: 0.4 }
      ]
    },
    {
      id: "ec15_12",
      chapter: "c5",
      points: 1.5,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C105, C106, C118)",
      prompt: "(a) Cần chọn một encoder tuyệt đối để đo góc 360° với độ phân giải tốt hơn 0,1°. Xác định số bit (số rãnh) tối thiểu cần dùng và độ phân giải thực tế đạt được.\n(b) Chuyển đổi từ mã nhị phân tự nhiên 4-bit là 1011₂ sang mã Gray.",
      modelAnswer:
        "(a) Yêu cầu: 360° / 2ⁿ < 0,1° ⇒ 2ⁿ > 3600.\nTa có 2¹¹ = 2048 < 3600 (độ phân giải ≈ 0,176° — chưa đạt); 2¹² = 4096 > 3600.\nVậy cần tối thiểu n = 12 bit (12 rãnh đồng tâm). Độ phân giải thực tế: 360° / 4096 ≈ 0,0879°.\n" +
        "(b) Chuyển 1011₂ sang mã Gray:\n• Bit MSB giữ nguyên: G₃ = B₃ = 1.\n• G₂ = B₃ ⊕ B₂ = 1 ⊕ 0 = 1.\n• G₁ = B₂ ⊕ B₁ = 0 ⊕ 1 = 1.\n• G₀ = B₁ ⊕ B₀ = 1 ⊕ 1 = 0.\nKết quả: 1110 (Gray).",
      inputs: [
        {"key": "a1", "label": "(a) Số bit tối thiểu", "unit": "bit", "answer": 12, "tol": 0, "pts": 0.6},
        {"key": "a2", "label": "(a) Độ phân giải thực", "unit": "°", "answer": 0.0879, "tol": 0.001, "pts": 0.3},
        {"key": "b", "label": "(b) Mã Gray của 1011₂", "unit": "Gray", "textAnswer": "1110", "pts": 0.6}
      ],
      rubric: [
        { text: "(a) Thiết lập bất đẳng thức 360°/2ⁿ < 0,1° và suy ra n = 12 bit", pts: 0.6 },
        { text: "(a) Tính đúng độ phân giải thực tế ≈ 0,0879°", pts: 0.3 },
        { text: "(b) Áp dụng đúng phép XOR từng cặp và ra 1110 (Gray)", pts: 0.6 }
      ]
    },
    {
      id: "ec15_13",
      chapter: "c4",
      points: 1.5,
      hasCalc: true,
      source: "ME4511 – Đề thi HK 20231 (Câu 2 — 2 điểm gốc, quy đổi 1,5đ)",
      prompt: "Một cảm biến đo mức chất lỏng trong bể chứa có tín hiệu chuẩn đầu ra 0–10 V, tương ứng với khoảng đo 0–5 m. Cảm biến được nối vào PLC Siemens S7-1200 qua đầu vào tương tự (AI), bộ ADC tạo giá trị số trong khoảng 0–27648.\n(a) Nếu mức chất lỏng là 3 m thì giá trị số đọc được trong chương trình PLC bằng bao nhiêu?\n(b) Nếu giá trị số đọc được trong PLC là 10000 thì mực chất lỏng trong bể đang là bao nhiêu mét?",
      modelAnswer:
        "Vì đặc tuyến tuyến tính 0–5 m ↔ 0–10 V ↔ 0–27648:\n" +
        "(a) Khi h = 3 m (ứng với V = 6 V): N = 27648 × (3 / 5) = 16588,8 ≈ 16589.\n" +
        "(b) Khi N = 10000: h = 5 × (10000 / 27648) ≈ 1,808 m (≈ 1,81 m).",
      inputs: [
        {"key": "a", "label": "(a) Giá trị số PLC N", "unit": "", "answer": 16589, "tol": 2, "pts": 0.75},
        {"key": "b", "label": "(b) Mực chất lỏng h", "unit": "m", "answer": 1.81, "tol": 0.02, "pts": 0.75}
      ],
      rubric: [
        { text: "(a) Lập đúng tỷ lệ tuyến tính N = 27648 × (h / 5)", pts: 0.35 },
        { text: "(a) Tính đúng N = 16588,8 (≈ 16589)", pts: 0.4 },
        { text: "(b) Lập đúng công thức ngược h = 5 × (N / 27648)", pts: 0.35 },
        { text: "(b) Tính đúng h ≈ 1,808 m (≈ 1,81 m)", pts: 0.4 }
      ]
    },
    {
      id: "ec15_14",
      chapter: "c6",
      points: 1.5,
      hasCalc: true,
      source: "ME4511 – Đề thi HK 20231 (Câu 3 đầy đủ) & Đề ôn tập (Câu 4)",
      prompt: "Một mạch cầu Wheatstone có nhánh 1 là cảm biến đo biến dạng (strain gage) có R = 120 Ω, hệ số G = 2. Nhánh 4 (nằm trên cùng một nửa mạch cầu với nhánh 1) là một strain gage tương tự dùng để bù các ảnh hưởng không mong muốn. Nhánh 2 và nhánh 3 là điện trở cố định 120 Ω. Dòng điện lớn nhất cho phép chạy qua mỗi strain gage là 30 mA.\n(a) Tính điện áp một chiều (DC) lớn nhất có thể cung cấp cho mạch cầu Wheatstone.\n(b) Giả sử cảm biến trên nhánh 1 được dán trên kết cấu bằng thép có hệ số Young E = 210 GPa, điện áp cung cấp cho mạch cầu là 5 V. Tính điện áp ra của mạch cầu khi kết cấu thép chịu tải gây ra ứng suất σ = 100 kg/cm² theo phương tác động chính của cảm biến trên nhánh 1.",
      modelAnswer:
        "(a) Nhánh 1 và nhánh 4 nằm trên cùng một nửa cầu nên mắc nối tiếp với nhau:\nR_nửa_cầu = R₁ + R₄ = 120 + 120 = 240 Ω.\nVì dòng điện lớn nhất qua mỗi gauge là Imax = 30 mA = 0,03 A:\nV_DC,max = Imax · (R₁ + R₄) = 0,03 × 240 = 7,2 V.\n" +
        "(b) Đổi ứng suất sang Pa (lấy g = 9,81 m/s²): σ = 100 kgf/cm² = 100 × 9,81 × 10⁴ = 9,81 × 10⁶ Pa = 9,81 MPa.\n" +
        "Biến dạng dọc trục: ε = σ / E = (9,81 × 10⁶) / (210 × 10⁹) ≈ 46,714 × 10⁻⁶.\n" +
        "Biến thiên điện trở tương đối: ΔR / R = G · ε = 2 × 46,714 × 10⁻⁶ ≈ 93,429 × 10⁻⁶.\n" +
        "Vì nhánh 4 là gauge phụ (dummy) chỉ bù nhiệt/ảnh hưởng ngoại lai, không chịu tải cơ học nên về tín hiệu cơ học đây là cầu 1/4 (1 nhánh tích cực):\n" +
        "V_out ≈ (V_in / 4) · (ΔR / R) = (5 / 4) × 93,429 × 10⁻⁶ ≈ 1,168 × 10⁻⁴ V ≈ 0,1168 mV (≈ 116,8 µV).",
      inputs: [
        {"key": "a", "label": "(a) V_DC,max", "unit": "V", "answer": 7.2, "tol": 0.05, "pts": 0.5},
        {"key": "b", "label": "(b) V_out", "unit": "mV", "answer": 0.1168, "tol": 0.003, "pts": 1.0}
      ],
      rubric: [
        { text: "(a) Xác định đúng nhánh 1 & 4 nối tiếp (240 Ω) và tính V_DC,max = 7,2 V", pts: 0.5 },
        { text: "(b) Đổi đúng σ = 100 kg/cm² ≈ 9,81 MPa và tính ε = σ / E ≈ 46,71 × 10⁻⁶", pts: 0.4 },
        { text: "(b) Tính đúng ΔR / R = G · ε ≈ 93,43 × 10⁻⁶", pts: 0.3 },
        { text: "(b) Áp dụng đúng công thức cầu 1/4 (nhánh 4 bù nhiệt): V_out ≈ 0,1168 mV (116,8 µV)", pts: 0.3 }
      ]
    },
    {
      id: "ec15_15",
      chapter: "c4",
      points: 1.5,
      hasCalc: true,
      source: "ME4511 – Đề thi HK 20231 (Câu 2 — 4–20 mA) & Đề ôn tập (Câu 3)",
      prompt: "Một cảm biến đo áp suất có tín hiệu chuẩn đầu ra dạng dòng điện biến thiên từ 4–20 mA tương ứng với giá trị đo từ 0–10 bar. Cảm biến được kết nối với PLC Siemens S7-1200 qua một đầu vào tương tự (AI). Biết bộ chuyển đổi ADC của PLC S7-1200 tạo ra giá trị số trong khoảng 0–27648.\n(a) Nếu giá trị áp suất đo là 6 bar thì giá trị số đọc được trong chương trình PLC bằng bao nhiêu?\n(b) Nếu giá trị số đọc được trong chương trình PLC là 10000 thì áp suất đo bằng bao nhiêu (bar)?",
      modelAnswer:
        "Ngõ vào dòng chuẩn 4–20 mA của PLC S7-1200 ánh xạ tuyến tính 4 mA → 0 và 20 mA → 27648 (ứng trực tiếp với dải đo 0–10 bar).\n" +
        "(a) Tại P = 6 bar:\n• Dòng đầu ra cảm biến: I = 4 + (6 / 10) × (20 − 4) = 13,6 mA.\n• Giá trị số đọc được: N = ((13,6 − 4) / (20 − 4)) × 27648 = (6 / 10) × 27648 = 16588,8 ≈ 16589.\n" +
        "(b) Tại N = 10000:\n• Áp suất đo được: P = (10000 / 27648) × 10 ≈ 3,617 bar (tương ứng dòng I = 4 + (10000 / 27648) × 16 ≈ 9,79 mA).",
      inputs: [
        {"key": "a", "label": "(a) Giá trị số PLC N", "unit": "", "answer": 16589, "tol": 2, "pts": 0.8},
        {"key": "b", "label": "(b) Áp suất đo P", "unit": "bar", "answer": 3.62, "tol": 0.02, "pts": 0.7}
      ],
      rubric: [
        { text: "(a) Trừ đúng offset 4 mA (hoặc dùng tỷ lệ tuyến tính 6/10 × 27648)", pts: 0.4 },
        { text: "(a) Tính đúng giá trị số N ≈ 16589 (16588,8)", pts: 0.4 },
        { text: "(b) Áp dụng đúng tỷ lệ ngược P = (10000 / 27648) × 10", pts: 0.35 },
        { text: "(b) Tính đúng P ≈ 3,617 bar (≈ 3,62 bar)", pts: 0.35 }
      ]
    },

    // ===== 2 ĐIỂM & 1 ĐIỂM — TÍNH TOÁN (DẠNG 2đ + 1đ = 3.0đ) =====
    {
      id: "ec2_01",
      chapter: "c6",
      points: 2,
      hasCalc: true,
      source: "Đề thi thật 27/01/2026 — M02 Câu 1 · Ngân hàng 200 câu (C138, C141, C142)",
      prompt: "Một strain gauge có R = 120 Ω, G = 2,0 chịu biến dạng kéo ε = 500 × 10⁻⁶.\n(a) Tính ΔR của cảm biến.\n(b) Nếu mắc vào cầu 1/4 với Vex = 10 V, tính Vo (xấp xỉ tuyến tính).\n(c) Nếu nâng lên cầu đầy đủ (2 nhánh kéo, 2 nhánh nén đối xứng) cùng Vex = 10 V, Vo bằng bao nhiêu và tăng gấp mấy lần so với cầu 1/4?",
      modelAnswer:
        "(a) ΔR = R · G · ε = 120 × 2,0 × 500 × 10⁻⁶ = 0,12 Ω.\n" +
        "(b) Cầu 1/4: Vo ≈ (Vex/4)(ΔR/R) = (10/4) × 0,001 = 2,5 mV.\n" +
        "(c) Cầu đầy đủ: Vo = Vex · (ΔR/R) = 10 × 0,001 = 10 mV — độ nhạy gấp 4 lần cầu 1/4 và tuyến tính hoàn toàn, tự bù nhiệt.",
      inputs: [
        {"key": "a", "label": "(a) ΔR", "unit": "Ω", "answer": 0.12, "tol": 0.002, "pts": 0.6},
        {"key": "b", "label": "(b) Vo cầu 1/4", "unit": "mV", "answer": 2.5, "tol": 0.02, "pts": 0.7},
        {"key": "c1", "label": "(c) Vo cầu đầy đủ", "unit": "mV", "answer": 10, "tol": 0.05, "pts": 0.45},
        {"key": "c2", "label": "(c) Tăng gấp mấy lần", "unit": "lần", "answer": 4, "tol": 0, "pts": 0.25}
      ],
      rubric: [
        { text: "(a) Tính đúng ΔR = 0,12 Ω", pts: 0.6 },
        { text: "(b) Tính đúng cầu 1/4: Vo = 2,5 mV", pts: 0.7 },
        { text: "(c) Tính đúng cầu đầy đủ: Vo = 10 mV (gấp 4 lần)", pts: 0.7 }
      ]
    },
    {
      id: "ec2_02",
      chapter: "c4",
      points: 2,
      hasCalc: true,
      source: "Slide thầy Tuấn tr.20–21 · Slide thầy An tr.123",
      prompt: "Một tín hiệu cảm biến có tần số biến thiên cực đại fmax = 250 Hz, biên độ 0–10 V.\n(a) Tần số lấy mẫu tối thiểu của ADC là bao nhiêu?\n(b) Nếu dùng ADC 8-bit ánh xạ 0 → 10 V, tính số mức, độ phân giải (1 LSB) và sai số lượng tử hóa cực đại.",
      modelAnswer:
        "(a) Theo định lý Nyquist: fs ≥ 2 · fmax = 2 × 250 = 500 Hz.\n" +
        "(b) Số mức = 2⁸ = 256. Độ phân giải: 1 LSB = 10 / 256 ≈ 39,06 mV (hoặc 10/255 ≈ 39,22 mV nếu dùng 2^N − 1).\n" +
        "Sai số lượng tử hóa cực đại: 1 LSB (cắt bỏ) hoặc ±0,5 LSB (làm tròn gần nhất).",
      inputs: [
        {"key": "a", "label": "(a) fs tối thiểu", "unit": "Hz", "answer": 500, "tol": 1, "pts": 0.6},
        {"key": "b1", "label": "(b) Số mức lượng tử", "unit": "mức", "answer": 256, "tol": 0, "pts": 0.4},
        {"key": "b2", "label": "(b) 1 LSB", "unit": "mV", "answer": 39.06, "tol": 0.25, "pts": 1.0}
      ],
      rubric: [
        { text: "(a) Áp dụng đúng Nyquist: fs ≥ 500 Hz", pts: 0.6 },
        { text: "(b) Tính đúng số mức 2⁸ = 256", pts: 0.4 },
        { text: "(b) Tính đúng 1 LSB ≈ 39,06 mV (hoặc 39,22 mV ghi rõ 2^N−1)", pts: 0.6 },
        { text: "Nêu đúng sai số lượng tử hóa cực đại (1 LSB hoặc ±0,5 LSB)", pts: 0.4 }
      ]
    },
    {
      id: "ec1_01",
      chapter: "c6",
      points: 1,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C181, C184)",
      prompt: "Một cảm biến Pt100 (R₀ = 100 Ω, độ nhạy 0,385 Ω/°C) được đấu 2 dây bằng hai dây đồng có tổng điện trở Rdây = 1,54 Ω (không bù dây). Tính sai số nhiệt độ đọc được.",
      modelAnswer:
        "Sai số điện trở dây cộng nối tiếp vào Pt100 nên nhiệt độ hiển thị bị đọc cao hơn thực tế:\nΔT_sai = Rdây / S = 1,54 / 0,385 = +4°C.",
      inputs: [
        {"key": "a", "label": "Sai số nhiệt độ ΔT", "unit": "°C", "answer": 4, "tol": 0.05, "pts": 1.0}
      ],
      rubric: [
        { text: "Áp dụng đúng ΔT = Rdây / S và chỉ ra dấu dương (đọc cao hơn thực tế)", pts: 0.5 },
        { text: "Tính đúng ΔT = +4°C", pts: 0.5 }
      ]
    },
    {
      id: "ec1_02",
      chapter: "c5",
      points: 1,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C114) · Slide thầy An tr.139",
      prompt: "Một cảm biến siêu âm đo khoảng cách trong không khí (v = 340 m/s) ghi nhận thời gian từ lúc phát xung đến khi nhận xung phản xạ là t = 10 ms. Tính khoảng cách từ cảm biến đến vật cản.",
      modelAnswer:
        "Sóng đi từ cảm biến đến vật rồi phản xạ quay về nên quãng đường gấp 2 lần khoảng cách:\nd = (v · t) / 2 = (340 × 0,01) / 2 = 1,7 m.",
      inputs: [
        {"key": "a", "label": "Khoảng cách d", "unit": "m", "answer": 1.7, "tol": 0.02, "pts": 1.0}
      ],
      rubric: [
        { text: "Viết đúng công thức chia 2: d = v·t / 2", pts: 0.5 },
        { text: "Đổi đơn vị ms → s đúng và tính ra d = 1,7 m", pts: 0.5 }
      ]
    },
    {
      id: "ec1_03",
      chapter: "c3",
      points: 1,
      hasCalc: true,
      source: "Ngân hàng 200 câu (C63, C64)",
      prompt: "Cho mạch khuếch đại đảo dùng Op-Amp lý tưởng với R₁ = 2 kΩ, R₂ = 20 kΩ và Vin = 0,5 V. Tính Vout và trở kháng vào Zin của mạch.",
      modelAnswer:
        "Vout = −(R₂ / R₁) · Vin = −(20 / 2) × 0,5 = −5 V.\nDo điểm nút đảo là đất ảo (V− = 0 V), trở kháng vào Zin = R₁ = 2 kΩ.",
      inputs: [
        {"key": "a", "label": "Vout", "unit": "V", "answer": -5, "tol": 0.05, "pts": 0.6},
        {"key": "b", "label": "Zin", "unit": "kΩ", "answer": 2, "tol": 0.05, "pts": 0.4}
      ],
      rubric: [
        { text: "Tính đúng Vout = −5 V (nhớ dấu trừ đảo pha)", pts: 0.6 },
        { text: "Xác định đúng Zin = R₁ = 2 kΩ", pts: 0.4 }
      ]
    },

    // ===== LÝ THUYẾT (DỰ PHÒNG KHI TỰ CHỌN CÂU / CHẾ ĐỘ KHÔNG TÍNH TOÁN) =====
    {
      id: "et1_02",
      chapter: "c5",
      points: 1,
      hasCalc: false,
      source: "Slide thầy An tr.149–150",
      prompt: "Tại sao đĩa mã của Encoder tuyệt đối thường dùng mã Gray thay vì mã nhị phân tự nhiên?",
      modelAnswer:
        "Giữa hai vị trí liên tiếp, mã Gray chỉ đổi đúng 1 bit nên tránh được sai số nhảy giá trị lớn khi mắt đọc nằm ngay ranh giới vạch. Trước khi tính toán trên MCU cần giải mã Gray sang nhị phân tự nhiên.",
      rubric: [
        { text: "Nêu đúng mã Gray chỉ đổi 1 bit giữa 2 vị trí kề nhau", pts: 0.5 },
        { text: "Nêu lợi ích chống sai số ranh giới và bước giải mã sang nhị phân", pts: 0.5 }
      ]
    },
    {
      id: "et2_01",
      chapter: "c6",
      points: 2,
      hasCalc: false,
      source: "Slide thầy An tr.181–200 · Alciatore Ch.9.4",
      prompt: "So sánh ngắn gọn RTD (Pt100), Thermistor (NTC), Thermocouple và IC LM35 về dải đo, độ tuyến tính và yêu cầu nguồn kích thích.",
      modelAnswer:
        "RTD: −220..750°C, tuyến tính nhất, cần nguồn dòng.\nThermistor NTC: −80..120°C (tối đa ~350°C), phi tuyến mạnh nhưng rất nhạy, cần nguồn kích thích.\nThermocouple: tới >1300°C, phi tuyến, độ nhạy thấp, tự phát áp (không cần nguồn ngoài), cần bù đầu lạnh.\nLM35: −55..150°C, tuyến tính 10 mV/°C, cần nguồn nuôi DC.",
      rubric: [
        { text: "RTD (Pt100) đúng dải, tuyến tính & nguồn dòng", pts: 0.5 },
        { text: "Thermistor NTC đúng dải hẹp, phi tuyến mạnh, nhạy cao", pts: 0.5 },
        { text: "Thermocouple đúng dải rất rộng, tự phát áp, bù đầu lạnh", pts: 0.5 },
        { text: "IC LM35 đúng tuyến tính 10 mV/°C, dải hẹp", pts: 0.5 }
      ]
    }
  ];
})();
