(function () {
  window.CBApp = window.CBApp || {};

  // Comprehensive 6-chapter study lessons synthesized from:
  // - on-tap-cam-bien-va-xu-ly-tin-hieu-v2.md
  // - Slide thay An (202 tr.), Slide thay Tuan (25 tr.), 3 textbooks (Alciatore, Pallas-Areny, Regtien)
  // - Real exams (27/01/2026 Ma de 02/06 & HK 20231)
  CBApp.theoryLessons = {
    c1: {
      id: "c1",
      lead: "Nền tảng khái niệm cho toàn môn học: định nghĩa cảm biến, sơ đồ hệ đo – điều khiển mở/đóng, 4 tiêu chí phân loại (đặc biệt bẫy Active/Passive), cảm biến thông minh IEEE 1451 và so sánh cảm biến số vs tương tự.",
      sections: [
        {
          heading: "1. Khái niệm Cảm biến & Hệ thống đo lường",
          paragraphs: [
            "Cảm biến (sensor) là thiết bị tạo ra tín hiệu điện (điện áp, dòng điện hoặc điện tích) có quan hệ hàm số với đại lượng vật lý cần đo (nhiệt độ, lực, khoảng cách, áp suất...). Cảm biến thường gồm hai thành phần: phần tử nhạy cảm trực tiếp với đại lượng vật lý và thành phần chuyển đổi tín hiệu (transducer)."
          ],
          bullets: [
            "Chuỗi 3 khối cơ bản của hệ đo lường: Cảm biến → Khối xử lý tín hiệu (khuếch đại, lọc, chuẩn hóa, ADC) → Khối hiển thị / ghi nhận hoặc Vi điều khiển / PLC.",
            "Hệ điều khiển mở (Open-loop): không có mạch hồi tiếp đo đầu ra về bộ điều khiển → đơn giản nhưng không tự bù được nhiễu ngoài.",
            "Hệ điều khiển kín/đóng (Closed-loop): dùng hệ thống đo lường hồi tiếp tín hiệu đầu ra về so sánh với giá trị đặt để tạo tín hiệu lỗi điều chỉnh → chính xác và chống nhiễu tốt hơn."
          ]
        },
        {
          heading: "2. Bốn tiêu chí phân loại cảm biến",
          table: {
            headers: ["Tiêu chí", "Nhóm 1 & Đặc điểm", "Nhóm 2 & Đặc điểm", "Ví dụ đối chiếu"],
            rows: [
              ["Nguồn cung cấp", "Cần nguồn kích thích ngoài (dạng trở kháng R, L, C; thường nhiều dây hơn)", "Tự phát tín hiệu không cần nguồn ngoài (dạng máy phát Q, V, I)", "Thermistor, RTD, Strain gauge vs Thermocouple, Áp điện"],
              ["Chế độ hoạt động", "Cân bằng (Null-type): chính xác và nhạy hơn nhưng đo chậm hơn", "Lệch không (Deflection): tốc độ đo nhanh, cấu tạo đơn giản hơn", "Servo-accelerometer vs Deflection accelerometer"],
              ["Tín hiệu đầu ra", "Tương tự (Analog): liên tục theo thời gian, cần ADC ghép MCU", "Số (Digital): chuỗi xung rời rạc hoặc từ mã nhị phân (không cần ADC ngoài)", "Biến trở, Thermocouple vs Encoder, Cảm biến nhị phân ON-OFF"],
              ["Nguyên lý chuyển đổi", "Vật lý: nhiệt điện, quang điện, điện từ, áp điện, từ điện", "Hóa học & Sinh học: điện hóa, phân tích phổ, sinh hóa", "Hiệu ứng Seebeck vs Cảm biến khí điện hóa"]
            ]
          },
          bullets: [
            "CẢNH BÁO THUẬT NGỮ: Slide thầy An & Pallás-Areny gọi loại CẦN nguồn ngoài là Active (modulating) và loại TỰ PHÁT là Passive (self-generating). Slide thầy Tuấn (theo Fraden) lại gọi NGƯỢC LẠI. Khi làm bài luôn bám vào mô tả bản chất ('cần nguồn nuôi' hay 'tự phát áp')."
          ]
        },
        {
          heading: "3. Cảm biến thông minh (Smart Sensor) & Cảm biến số vs Tương tự",
          bullets: [
            "Cảm biến thông minh tích hợp vi điều khiển (MCU), mạch xử lý tín hiệu và giao tiếp số (chuẩn IEEE 1451 gồm STIM — Smart Transducer Interface Module và TEDS — Transducer Electronic Data Sheet lưu sẵn dữ liệu hiệu chuẩn/nhận dạng).",
            "Ưu điểm lớn nhất của cảm biến thông minh: xử lý tại chỗ và truyền dữ liệu số trực tiếp, tự hiệu chuẩn, tự chẩn đoán lỗi, bù nhiệt/tuyến tính hóa và giảm số dây nối.",
            "So sánh Digital vs Analog (đề HK 20231): cảm biến số không cần bộ ADC ngoài, dễ truyền xa chống nhiễu và thường có độ chính xác + độ lặp lại cao hơn cảm biến tương tự. Tín hiệu analog liên tục KHÔNG đồng nghĩa độ chính xác cao hơn.",
            "Cảm biến dạng nhị phân (Binary / Digital ON-OFF): dùng làm công tắc hành trình (end stops), phát hiện sự kiện hoặc thiết bị khóa liên động an toàn — không dùng đo định lượng liên tục."
          ]
        }
      ],
      formulas: [
        { label: "Đổi tốc độ quay", expr: "f (Hz) = RPM / 60", note: "Ví dụ: 1800 RPM = 30 Hz (30 vòng/giây)" }
      ],
      examples: [
        {
          title: "Nhận diện nhanh cảm biến điện trở vs không điện trở (Đề HK 20231)",
          problem: "Trong các cảm biến: Quang trở (LDR), RTD, Thermistor, Cảm biến tiệm cận — loại nào KHÔNG thuộc cảm biến điện trở?",
          solution: "Đáp án: Cảm biến tiệm cận. Quang trở (điện trở đổi theo ánh sáng), RTD (điện trở kim loại đổi theo T) và Thermistor (điện trở bán dẫn đổi theo T) đều là cảm biến điện trở."
        }
      ]
    },

    c2: {
      id: "c2",
      lead: "Trọng tâm lý thuyết chiếm tỷ trọng cao nhất trong phần trắc nghiệm: 10 đặc trưng tĩnh/động của cảm biến, hiệu ứng tải, quy trình hiệu chuẩn (quy tắc 10×) và phân loại các nguồn sai số.",
      sections: [
        {
          heading: "1. Các đặc trưng tĩnh cốt lõi",
          bullets: [
            "Đường chuẩn (Calibration curve): biểu diễn quan hệ giữa tín hiệu kích thích đầu vào và tín hiệu điện đầu ra (dạng đồ thị hoặc hàm số), xây dựng qua quá trình hiệu chuẩn.",
            "Hiệu chuẩn (Calibration — đề HK 20231): cấp các tín hiệu chuẩn đã biết để ghi nhận đầu ra và xác định đường chuẩn. Chuẩn đo phải có độ chính xác cao hơn ít nhất 10 lần so với cảm biến cần hiệu chuẩn. Đa số cảm biến thương mại đã được hãng hiệu chuẩn sẵn; chỉ cần hiệu chuẩn lại khi bị trôi điểm 0 (zero drift), lão hóa hoặc sau sốc cơ học/nhiệt mạnh.",
            "Dải đo (Range / Span): khoảng giữa giá trị cực tiểu và cực đại mà cảm biến làm việc bình thường (vd. LM35: −55°C đến +150°C).",
            "Độ nhạy (Sensitivity / Scale Factor): tỉ số thay đổi đầu ra trên thay đổi đầu vào S = ΔY / ΔX; về mặt hình học là độ dốc (đạo hàm bậc nhất dy/dx) của đường chuẩn tại điểm làm việc.",
            "Độ chính xác (Accuracy): sai lệch lớn nhất giữa giá trị đo được và giá trị thực.",
            "Độ chính xác lặp lại (Precision / Repeatability): mức độ gần nhau (độ chụm) của các lần đo lặp lại cùng điều kiện, đánh giá bằng phương sai. Độ lặp lại cao KHÔNG đảm bảo độ chính xác cao nếu tồn tại sai số hệ thống.",
            "Độ phân giải (Resolution): thay đổi nhỏ nhất của đầu vào tạo ra thay đổi phát hiện được ở đầu ra (hay thay đổi lớn nhất của giá trị đo mà chưa làm thay đổi đầu ra). Tính từ mốc 0 gọi là ngưỡng nhạy (Threshold).",
            "Độ tuyến tính (Linearity): mức độ bám sát của đường chuẩn thực tế so với đường thẳng lý tưởng (Independent Linearity hoặc Zero-Based Linearity).",
            "Tính trễ (Hysteresis / Backlash): sai lệch đầu ra tại cùng một giá trị đầu vào khi đi theo chiều tăng so với chiều giảm; làm suy giảm CẢ độ chính xác lẫn độ lặp lại."
          ]
        },
        {
          heading: "2. Đặc trưng động học & Bậc cảm biến",
          bullets: [
            "Đánh giá tốc độ đáp ứng qua: thời gian tăng tốc (rise time), hằng số thời gian (τ), thời gian xác lập (settling time) và đáp ứng tần số.",
            "Bậc cảm biến được quyết định bởi mô hình phương trình vi phân động học, KHÔNG gắn cố định cứng vào một đại lượng vật lý:",
            "• Cảm biến bậc 0: y = k·x → không có trễ động học (vd. biến trở con chạy).",
            "• Cảm biến bậc 1: a₁·y' + a₀·y = x, hàm truyền K / (τs + 1) → có trễ hàm mũ, đáp ứng bước nhảy y(t) = k(1 − e^(−t/τ)), tại t = τ đạt 63,2% giá trị xác lập (vd. cặp nhiệt điện, RTD).",
            "• Cảm biến bậc 2: a₂·y'' + a₁·y' + a₀·y = x → đặc trưng bởi tần số riêng ωₙ và hệ số tắt dần ζ (vd. gia tốc kế khối lượng – lò xo – giảm chấn). Cộng hưởng xảy ra tại ω/ωₙ = 1; hệ số ζ = 0,707 cho độ tuyến tính biên độ và pha tốt nhất trên dải rộng."
          ]
        },
        {
          heading: "3. Hiệu ứng tải (Loading effect) & Phối hợp trở kháng",
          bullets: [
            "Hiệu ứng tải xảy ra khi cảm biến trích năng lượng làm biến đổi chính đại lượng đo (vd. nhiệt kế khối lượng nhiệt lớn làm nguội linh kiện nhỏ), HOẶC khi tầng mạch sau hút dòng làm sụt áp/méo đặc tuyến của cảm biến.",
            "Quy tắc giảm hiệu ứng tải điện: cảm biến xuất ĐIỆN ÁP → mạch sau cần trở kháng vào Z_i rất lớn (Z_i ≫ Z_o, dùng mạch đệm Op-Amp Buffer); cảm biến xuất DÒNG ĐIỆN → mạch sau cần Z_i rất nhỏ (Z_i ≪ Z_o)."
          ]
        },
        {
          heading: "4. Tính khách quan & Phân loại sai số",
          bullets: [
            "Tính khách quan (Objective — Pallás-Areny): kết quả đo phải độc lập với người quan sát (independent of the observer).",
            "Sai số khách quan (Slide thầy An): do điều kiện môi trường bên ngoài (nhiệt độ, độ ẩm) tác động lên đối tượng và dụng cụ đo — đối lập với sai số chủ quan (do người đo cẩu thả, nhìn lệch).",
            "Sai số phương pháp: do phương pháp đo hoặc công thức lý thuyết chưa hoàn thiện. Sai số thiết bị: do cấu trúc, linh kiện dụng cụ đo không lý tưởng.",
            "Sai số hệ thống: không đổi hoặc biến thiên theo quy luật khi đo lặp lại → phát hiện được thì đánh giá và loại trừ/bù được.",
            "Sai số ngẫu nhiên: biến thiên không theo quy luật → định lượng và giới hạn bằng lý thuyết xác suất thống kê và phân bố chuẩn (Gaussian)."
          ]
        }
      ],
      formulas: [
        { label: "Độ nhạy tại điểm x_a", expr: "S(x_a) = dy/dx |_(x=x_a) = ΔY / ΔX", note: "Độ dốc đường chuẩn tại điểm làm việc" },
        { label: "Sai số tương đối & %FS", expr: "Error% = (Δ / x_thực)·100%  |  FS% = (Δ / x_max)·100%", note: "Với sai số tuyệt đối Δ = x_đo − x_thực" },
        { label: "Độ dịch gốc quy về đầu vào", expr: "Offset_in = V_offset / S", note: "Ví dụ: 3 mV / (0,1 V/N) = 0,03 N" },
        { label: "Đáp ứng bước cảm biến bậc 1", expr: "y(t) = k · (1 − e^(−t/τ))", note: "Tại t = τ đạt 63,2%; tại t = 3τ đạt 95%; tại t = 5τ đạt 99,3%" }
      ],
      examples: [
        {
          title: "Tính sai số tương đối và sai số toàn thang đo (%FS)",
          problem: "Cảm biến áp suất dải 0–200 kPa đo tại áp suất chuẩn 100 kPa thu được 103 kPa. Tính Error% và FS%.",
          solution: "Sai số tuyệt đối Δ = 103 − 100 = +3 kPa.\n• Sai số tương đối: Error% = (3 / 100) × 100% = +3,0%.\n• Sai số toàn thang đo: FS% = (3 / 200) × 100% = +1,5% FS."
        }
      ]
    },

    c3: {
      id: "c3",
      lead: "Mạch xử lý tín hiệu tương tự sau cảm biến: 5 kỹ thuật giảm sai số (Slide thầy An), Op-Amp lý tưởng & thực tế (Slew Rate, bão hòa, CMRR), các mạch khuếch đại cơ bản, bộ khuếch đại đo lường IA, lọc thông thấp chống chồng phổ và module comparator DO/AO.",
      sections: [
        {
          heading: "1. Năm kỹ thuật cơ bản giảm sai số cảm biến (Slide thầy An)",
          bullets: [
            "Bù (Compensation): đưa thêm tín hiệu bù hoặc dùng cấu hình cân bằng đối xứng (2 nhánh cùng nhạy với nhiễu ngang như nhiệt độ) để sai số nhiễu ngang tự triệt tiêu nhau.",
            "Phản hồi (Feedback): dùng độ lợi đường thuận S rất lớn (|kS| ≫ 1) và khâu hồi tiếp k rất ổn định, tuyến tính → hàm truyền toàn hệ ≈ 1/k, ít phụ thuộc biến thiên của S.",
            "Lọc & Che chắn (Filtering / Shielding): bọc vỏ kim loại nối đất thoát nhiễu điện dung; dùng lá chắn độ từ thẩm cao và xoắn đôi dây dẫn (twisted pair) giảm diện tích vòng lặp chống nhiễu cảm ứng từ; lọc tần số trước ADC.",
            "Điều chế & Giải điều chế (Modulation / Demodulation): dịch phổ tín hiệu đo biến thiên chậm lên quanh sóng mang tần số cao (vd. cấp nguồn AC cho cầu, chopper amplifier) để dùng lọc thông cao loại bỏ hoàn toàn offset và nhiễu 1/f ở tần số thấp.",
            "Chỉnh sửa tín hiệu (Correction): tĩnh (bảng tra cứu lookup table, đo thêm nguồn chuẩn/nối đất) và động (hoán đổi cặp cảm biến matching, đảo chiều nhạy flipping)."
          ]
        },
        {
          heading: "2. Op-Amp lý tưởng, Hai quy tắc vàng & Giới hạn thực tế",
          bullets: [
            "Op-Amp lý tưởng là mô hình lý thuyết (KHÔNG phải linh kiện chế tạo bán ngoài thị trường) nhằm đơn giản hóa phân tích mạch có phản hồi âm: A_vo → ∞, R_in → ∞, R_out = 0.",
            "Tại sao phải dùng phản hồi âm: độ lợi vòng hở rất lớn (10⁴–10⁶) nên chỉ vài μV–mV đã bão hòa; phản hồi âm cố định độ lợi vòng kín chỉ phụ thuộc điện trở ngoài, mở rộng vùng tuyến tính và băng thông.",
            "2 quy tắc vàng (khi có phản hồi âm và chưa bão hòa): (1) V₊ = V₋ (ngắn mạch ảo); (2) I₊ = I₋ = 0.",
            "Bão hòa & cắt ngọn (Clipping): tăng gain vượt quá dải điện áp nguồn ±V_s hoặc vượt dải đầu vào ADC làm tín hiệu bị cắt ngọn và ADC bão hòa ở 0 hoặc 2ⁿ−1.",
            "Tích độ lợi – băng thông (GBW): tăng độ lợi vòng kín k càng lớn thì băng thông hiệu dụng f_e càng hẹp.",
            "Tốc độ biến thiên Slew Rate (SR): khi vượt SR = 2π·f_max·V_peak, sóng sin bị méo thành sóng tam giác; biên độ V_peak càng lớn thì tần số làm việc tối đa không méo càng giảm.",
            "Bộ khuếch đại đo lường (IA — 3 Op-Amp): tầng vào 2 Op-Amp không đảo cho R_in cực lớn (không gây hiệu ứng tải lên cầu Wheatstone), CMRR rất cao (> 80–100 dB) và chỉnh độ lợi chỉ bằng 1 điện trở duy nhất R_g."
          ]
        },
        {
          heading: "3. Lọc chống chồng phổ, Dịch mức & Module Comparator (DO / AO)",
          bullets: [
            "Bộ lọc thông thấp RC bậc 1 (anti-aliasing) đặt trước ADC để chặn các thành phần nhiễu có tần số > f_s/2; tại tần số cắt f_c = 1/(2πRC), biên độ giảm còn 1/√2 ≈ 0,707 (−3 dB).",
            "Dịch mức (Level shifting): khi cảm biến xuất áp lưỡng cực (±V) đưa vào ADC đơn cực (0..V_ref), cộng thêm điện áp DC bù (vd. −2,5..+2,5 V → giữ G = 1, dịch +2,5 V thành 0..5 V).",
            "Module cảm biến điện trở tích hợp comparator (LDR, khí gas MQ-x): chân AO xuất áp tương tự tỉ lệ theo cầu phân áp; chân DO đi qua bộ so sánh (comparator) đối chiếu biến trở chỉnh ngưỡng nên chỉ lật trạng thái 0 ↔ 1 khi đại lượng đo vượt ngưỡng."
          ]
        }
      ],
      formulas: [
        { label: "Khuếch đại đảo / không đảo", expr: "V_out = −(R₂/R₁)·V_in   |   V_out = (1 + R₂/R₁)·V_in", note: "Mạch đảo: Z_in = R₁; mạch không đảo & mạch đệm (G=+1): Z_in ≈ ∞" },
        { label: "Mạch cộng đảo", expr: "V_out = −R_f · (V₁/R₁ + V₂/R₂ + … + Vₙ/Rₙ)", note: "Trọng số từng ngõ vào tỉ lệ nghịch điện trở nhánh" },
        { label: "Mạch vi sai & CMRR", expr: "V_out = (R₂/R₁)(V₂ − V₁)   |   CMRR = 20·log₁₀(A_d / A_c) dB", note: "Điều kiện cân bằng R₂/R₁ = R₄/R₃; dung sai điện trở làm giảm CMRR" },
        { label: "Slew Rate & Lọc RC bậc 1", expr: "f_max = SR / (2π·V_peak)   |   f_c = 1 / (2π·R·C)", note: "Tại f = f_c: |V_out/V_in| = 1/√2 ≈ 0,707" }
      ],
      examples: [
        {
          title: "Tính độ lợi vi sai, V_out và CMRR (Dạng Tự luận chuẩn)",
          problem: "Mạch vi sai cân bằng R₁ = R₃ = 10 kΩ, R₂ = R₄ = 100 kΩ; V₁ = 2,50 V, V₂ = 2,55 V; độ lợi đồng pha thực tế A_c = 0,01. Tính A_d, V_out và CMRR (dB).",
          solution: "• A_d = R₂ / R₁ = 100 / 10 = 10.\n• V_out = 10 × (2,55 − 2,50) = 0,5 V = 500 mV.\n• CMRR = 20·log₁₀(10 / 0,01) = 20·log₁₀(1000) = 60 dB."
        }
      ]
    },

    c4: {
      id: "c4",
      lead: "Cầu nối giữa thế giới tương tự và vi điều khiển / PLC: mạch cầu Wheatstone tổng quát & tỏa nhiệt, quá trình số hóa ADC (Nyquist, S&H, 1 LSB, 4 kiến trúc ADC), quy đổi AI của PLC S7-1200 và chuẩn truyền công nghiệp 4–20 mA / tần số.",
      sections: [
        {
          heading: "1. Mạch cầu Wheatstone tổng quát & Giới hạn nguồn kích thích",
          bullets: [
            "Công dụng chính: biến đổi sự thay đổi điện trở rất nhỏ (ΔR/R) thành điện áp vi sai V_o; tốt hơn cầu chia áp vì dễ cân bằng điểm 0, độ nhạy cao hơn và hỗ trợ bù nhiệt độ.",
            "Điều kiện cân bằng (V_o = 0): R₁/R₄ = R₂/R₃ (tích hai nhánh đối diện bằng nhau). Độ nhạy lớn nhất khi 4 điện trở danh định ban đầu bằng nhau R₁ = R₂ = R₃ = R₄ = R.",
            "Tăng V_ref làm tăng độ nhạy tỉ lệ thuận, nhưng bị giới hạn bởi tự tỏa nhiệt P = V_ref² / (4R) trên mỗi điện trở (và dòng tối đa I_max qua mỗi nhánh: V_DC,max = I_max · 2R). Khắc phục: cấp nguồn dạng xung điện áp chu kỳ làm việc ngắn (low duty cycle).",
            "Công thức phân áp hai nhánh cầu chỉ đúng khi mạch đo gắn vào đường chéo V_o có trở kháng vào rất lớn (Hi-Z, dòng rẽ nhánh ≈ 0).",
            "Với cảm biến điện dung/điện cảm mắc cầu: phải cấp nguồn xoay chiều (AC) và đo cả biên độ lẫn pha."
          ]
        },
        {
          heading: "2. Chuyển đổi tương tự – số (ADC) & Định lý Nyquist",
          bullets: [
            "4 bước số hóa: Trích mẫu (Sampling) → Giữ mẫu (Hold) → Lượng tử hóa (Quantization) → Mã hóa nhị phân (Encoding).",
            "Định lý lấy mẫu Nyquist: tần số lấy mẫu f_s ≥ 2·f_max để tránh hiện tượng chồng phổ (aliasing); chu kỳ lấy mẫu tối đa T_s = 1/f_s.",
            "Vai trò mạch Sample & Hold (S/H): giữ ổn định điện áp trên tụ trong suốt thời gian ADC chuyển đổi. Không có S/H, thời gian mở cửa tối đa cho phép rất nhỏ: ΔT_a = 2 / (2ⁿ · ω).",
            "Chuẩn hóa dải Op-Amp khớp dải ADC: để tận dụng tối đa độ phân giải N bit sẵn có của ADC và giảm sai số lượng tử hóa tương đối.",
            "4 kiến trúc ADC: Flash (nhanh nhất, cần 2ⁿ − 1 bộ so sánh, đắt/tốn điện) · SAR (cân bằng tốc độ/giá, phổ biến trong MCU, cần n bước so sánh từ MSB → LSB) · Dual Slope (chậm, kháng nhiễu tốt, dùng trong đồng hồ đo) · Delta-Sigma (12–24 bit, rất chậm, chuyên dùng cho load cell & nhiệt độ)."
          ]
        },
        {
          heading: "3. Ghép nối PLC (S7-1200) & Truyền tín hiệu công nghiệp đi xa",
          bullets: [
            "PLC Siemens S7-1200 (đề HK 20231): đầu vào tương tự AI chuẩn 0–10 V (hoặc 4–20 mA) ánh xạ tuyến tính sang giá trị số nguyên 0–27648.",
            "Chuẩn truyền dòng 4–20 mA vượt trội hơn áp 0–10 V vì: (1) không bị sụt áp khi kéo dây dài; (2) chống nhiễu điện từ công nghiệp tốt hơn; (3) ngưỡng sống 4 mA giúp phân biệt rõ mức đo thấp nhất (4 mA) với lỗi đứt dây / mất nguồn (0 mA). Đổi sang áp bằng điện trở shunt 250 Ω (1–5 V) hoặc 500 Ω (2–10 V).",
            "Cảm biến đầu ra dạng tần số truyền đi xa (đề 27/01/2026): ưu điểm chính là không bị ảnh hưởng bởi suy hao biên độ trên dây dẫn."
          ]
        }
      ],
      formulas: [
        { label: "Cầu Wheatstone tổng quát", expr: "V_out = V_in · [ R₂/(R₁+R₂) − R₃/(R₃+R₄) ]", note: "Kiểm tra đúng thứ tự đánh số điện trở trên sơ đồ đề bài" },
        { label: "Độ phân giải ADC (2 quy ước)", expr: "1 LSB = V_ref / 2ⁿ (TH1: ΔV_qmax = −q)  |  q = ΔV / (2ⁿ−1) (TH2: ±q/2)", note: "Ví dụ ADC 12-bit, 3,3 V → 3,3 / 4096 ≈ 0,8 mV" },
        { label: "Quy đổi tuyến tính ADC / PLC", expr: "(A − A_min)/(A_max − A_min) = (V − V_min)/(V_max − V_min) = N / N_max", note: "Với PLC S7-1200: N_max = 27648; với MCU n-bit: N_max = 2ⁿ − 1" },
        { label: "Nyquist & Số bộ so sánh Flash", expr: "f_s ≥ 2·f_max   |   Số comparator (Flash) = 2ⁿ − 1", note: "Flash 8-bit cần 255 bộ so sánh" }
      ],
      examples: [
        {
          title: "Quy đổi đầu vào tương tự AI của PLC S7-1200 (Đề HK 20231 Câu 2)",
          problem: "Cảm biến mức 0–5 m xuất 0–10 V nối AI của PLC S7-1200 (0–27648). (a) Mức 3 m cho giá trị số bao nhiêu? (b) Giá trị số 10000 ứng với bao nhiêu mét?",
          solution: "• (a) N = 27648 × (3 / 5) = 16588,8 ≈ 16589.\n• (b) h = 5 × (10000 / 27648) ≈ 1,808 m."
        }
      ]
    },

    c5: {
      id: "c5",
      lead: "Cảm biến đo vị trí, dịch chuyển, tiệm cận và tốc độ quay: Biến trở, LVDT, Resolver, Encoder tuyệt đối (mã Gray) & tương đối (pha A/B, 1X/2X/4X, đo tốc độ), cùng tiệm cận từ, điện dung, quang, siêu âm (HC-SR04) và Hall.",
      sections: [
        {
          heading: "1. Cảm biến vị trí tương tự: Biến trở, LVDT & Resolver",
          bullets: [
            "Biến trở con chạy (Potentiometer): cảm biến điện trở bậc 0 (V_out = V_r · x/l); rẻ, đơn giản nhưng tiếp xúc cơ khí nên mòn. Chống hiệu ứng tải bằng mạch đệm Op-Amp Buffer; khử sai số dao động nguồn bằng đo tỷ lệ (ratiometric — dùng chung V_r làm V_ref của ADC). Loại màng dẫn (film) mịn và bền hơn loại dây quấn.",
            "LVDT: biến áp vi sai đo dịch chuyển thẳng không tiếp xúc gồm 1 cuộn sơ cấp (bắt buộc kích thích AC) và 2 cuộn thứ cấp đối xứng quấn ngược pha nhau quanh lõi sắt từ di động. Tại giữa V_out = 0; vì biên độ đối xứng hai phía giống nhau nên phải dùng mạch giải điều chế đồng bộ nhạy pha (vd. AD598) để biết chiều dịch chuyển và đổi sang DC.",
            "Resolver: biến áp quay không tiếp xúc đo góc 360°; 2 cuộn thứ cấp đặt vuông góc 90° xuất hai tín hiệu analog dạng sin(α) và cos(α), ghép bộ chuyển đổi RDC để đọc góc số."
          ]
        },
        {
          heading: "2. Encoder quang học: Tuyệt đối vs Tương đối & Đo tốc độ",
          bullets: [
            "Encoder tuyệt đối (Absolute): n vòng rãnh đồng tâm → n bit, không mất gốc khi mất điện. Dùng mã Gray (2 vị trí kề nhau chỉ đổi đúng 1 bit) để chống sai số bất định ở ranh giới chuyển vạch, sau đó giải mã sang nhị phân tự nhiên để tính toán.",
            "Encoder tương đối (Incremental): 2 kênh xung vuông A và B CÙNG tần số nhưng LỆCH PHA 90° (quadrature) + kênh Z (INDEX, 1 xung/vòng để về gốc/đếm vòng). Xác định chiều quay CW/CCW bằng kiểm tra mức logic của kênh kia tại sườn xung của kênh này (không phải so sánh tần số!).",
            "Chế độ giải mã độ phân giải: 1X (1 sườn/chu kỳ) · 2X (2 sườn của 1 kênh → độ phân giải ×2) · 4X (cả sườn lên & xuống của cả 2 kênh A, B → độ phân giải ×4 mà không cần khắc thêm rãnh).",
            "Vi điều khiển đọc encoder bằng khối Timer / Counter (hoặc IC chuyên dụng HCTL-2016), không dùng ADC.",
            "So sánh 2 phương pháp đo tốc độ: Đếm số xung N_c trong thời gian cố định T_0 → chính xác ở TỐC ĐỘ CAO (sai số tương đối = 1/N_c); Đo chu kỳ giữa 2 xung bằng xung đồng hồ chuẩn f_c → độ phân giải cao ở TỐC ĐỘ THẤP."
          ]
        },
        {
          heading: "3. Cảm biến tiệm cận, Quang điện, Siêu âm & Từ trường",
          bullets: [
            "Tiệm cận cảm ứng từ (Inductive): dựa trên dòng điện xoáy (eddy current) làm suy giảm biên độ dao động / thay đổi tự cảm cuộn dây → CHỈ phát hiện kim loại. Kim loại không sắt từ (nhôm, đồng) bị suy giảm tầm phát hiện (s_eff = s_n × hệ số suy giảm, vd. 0,4 với nhôm).",
            "Tiệm cận điện dung (Capacitive): vật có hằng số điện môi lớn hơn không khí tiến vào → điện dung tăng → mạch dao động thay đổi → kích hoạt ngõ ra. Phát hiện được CẢ kim loại lẫn phi kim (nhựa, gỗ, chất lỏng qua thành bình).",
            "Cảm biến quang (Photoelectric): 3 chế độ — Thu phát độc lập (Through-beam: tầm xa nhất), Phản xạ gương (Retroreflective: tầm trung bình, có thể nhầm với vật quá bóng gương), Khuếch tán (Diffuse: phản xạ trực tiếp từ bề mặt vật, tầm ngắn nhất, giảm mạnh với vật tối màu).",
            "Cảm biến siêu âm (như HC-SR04): đo khoảng cách bằng thời gian bay phản xạ (Time-of-Flight, d = v·t/2), không hoạt động trong chân không; vận tốc âm trong không khí v ≈ 340 m/s.",
            "Cảm biến Hall & Từ trở (AMR/GMR): không tiếp xúc, không mòn/hồ quang; Hall speed sensor xuất trực tiếp xung tần số; AMR/GMR chịu nhiệt tới 200°C và băng thông cao hơn Hall (150°C), còn Hall có dải đo từ trường rộng hơn (60 mT)."
          ]
        }
      ],
      formulas: [
        { label: "Độ phân giải góc Encoder", expr: "Tuyệt đối: Δθ = 360° / 2ⁿ   |   Tương đối (mX): Δθ = 360° / (m · PPR)", note: "Với 4X thì m = 4 (vd. 200 PPR → 0,45°; 600 PPR → 0,15°)" },
        { label: "Tần số kênh A/B & Tốc độ quay", expr: "f_kênh = (RPM / 60) · PPR   |   f_4X = 4 · f_kênh   |   n_rpm = 60·N_c / (m·PPR·T₀)", note: "Cẩn thận bẫy đề hỏi 'mỗi chuỗi xung đầu ra' (không nhân 4)" },
        { label: "Đo tần số đủ n-bit & Siêu âm", expr: "T₀ = 2ⁿ / (f_max − f_min)   |   d = (v · t) / 2", note: "Đổi nhị phân → Gray: giữ MSB, các bit sau XOR từng cặp kề nhau" },
        { label: "Dịch chuyển tối thiểu qua ADC", expr: "Δx_min = 1 LSB / S_LVDT", note: "Ví dụ: 4,883 mV / (250 mV/mm) ≈ 0,0195 mm" }
      ],
      examples: [
        {
          title: "Encoder 200 PPR quay 500 vòng/phút (Đề 27/01/2026 Mã đề 06)",
          problem: "Encoder 200 PPR gắn trục quay 500 vòng/phút. Tính độ phân giải góc 1X, 4X và tần số của mỗi chuỗi xung đầu ra.",
          solution: "• 1X: Δθ₁ₓ = 360° / 200 = 1,8°.\n• 4X: Δθ₄ₓ = 360° / (4 × 200) = 0,45°.\n• Tần số mỗi chuỗi xung đầu ra: f = (500 / 60) × 200 ≈ 1666,67 Hz (không nhân 4)."
        }
      ]
    },

    c6: {
      id: "c6",
      lead: "Trọng tâm bài tập tự luận tính toán của cả 2 đề thi thật: Strain Gauge – Load Cell – 4 cấu hình cầu Wheatstone (bù nhiệt, nối 3 dây, giới hạn dòng I_max) và 4 nhóm cảm biến nhiệt độ (RTD Pt100, Thermistor NTC, Thermocouple & 3 định luật Seebeck, IC LM35/AD590).",
      sections: [
        {
          heading: "1. Strain Gauge, Load Cell & 4 cấu hình mạch cầu Wheatstone",
          bullets: [
            "Nguyên lý Strain Gauge: khi bị kéo giãn/nén trong vùng đàn hồi (σ = E·ε), điện trở đổi theo ΔR/R = G·ε với hệ số độ nhạy G (hoặc K) = 1 + 2ν + (dρ/ρ)/ε. Loại kim loại (foil) có G ≈ 2–2,1 (điện trở chuẩn 120 Ω, 350 Ω), dải biến dạng rộng; loại bán dẫn có G ≈ 40–200 nhưng phi tuyến mạnh và rất nhạy nhiệt.",
            "Trạng thái điện trở THẤP NHẤT trên load cell: khi chịu NÉN cực đại (R_min = R − ΔR_max).",
            "Trường hợp TỐI ƯU NHẤT: Cầu đầy đủ (Full-bridge: 2 nhánh kéo +ΔR đối diện, 2 nhánh nén −ΔR đối diện) → độ nhạy gấp 4 lần cầu 1/4, tuyến tính hoàn toàn và tự bù nhiệt triệt để.",
            "3 đại lượng thường BỎ QUA khi tính: (1) số hạng phi tuyến ΔR/(2R) ở mẫu số cầu 1/4 khi ΔR ≪ R; (2) dòng điện qua vôn kế / IA (Hi-Z); (3) điện trở dây thứ 3 trong cấu hình nối 3 dây.",
            "Phân biệt bù dây vs bù nhiệt: Nối 3 dây (3-wire) dùng để khử điện trở dây đồng nối dài; Dummy gauge (lá giả không chịu tải đặt cùng nhiệt độ) hoặc cầu 1/2 vi sai / cầu đầy đủ dùng để bù nhiệt độ cho chính strain gauge."
          ],
          table: {
            headers: ["Cấu hình cầu", "Bố trí nhánh", "Công thức V_o", "Tuyến tính & Độ nhạy"],
            rows: [
              ["Cầu 1/4 (Quarter)", "1 gauge (R+ΔR), 3 điện trở R", "V_B·ΔR / (4R + 2ΔR) ≈ (V_B/4)(ΔR/R)", "Phi tuyến (0,5%/%); nhạy ×1; không tự bù nhiệt"],
              ["Cầu 1/2 cùng dấu", "2 gauge đối diện cùng +ΔR", "V_B·ΔR / (2R + ΔR)", "Vẫn phi tuyến (0,5%/%); nhạy ×2"],
              ["Cầu 1/2 vi sai (Half)", "Cùng 1 vế: 1 kéo (+ΔR), 1 nén (−ΔR)", "(V_B / 2) · (ΔR / R)", "Tuyến tính 100%; nhạy ×2; tự bù nhiệt"],
              ["Cầu đầy đủ (Full)", "2 đối diện (+ΔR), 2 đối diện (−ΔR)", "V_B · (ΔR / R) = V_B · G · ε", "TỐI ƯU: Tuyến tính 100%; nhạy ×4; bù nhiệt tốt nhất"]
            ]
          }
        },
        {
          heading: "2. Cảm biến nhiệt độ: RTD, Thermistor, Thermocouple & IC Sensor",
          bullets: [
            "RTD (Pt100): Platin có R₀ = 100 Ω tại 0°C, α₀ = 0,00385 1/°C, độ nhạy 0,385 Ω/°C; rất tuyến tính và ổn định dài hạn (−220..750°C). Cần kích thích bằng nguồn dòng nhỏ để tránh tự tỏa nhiệt (ΔT = I²R / δ). Đấu 2 dây bị cộng sai số điện trở dây; 3 dây phổ biến công nghiệp; 4 dây chính xác nhất (tách 2 dây dòng & 2 dây đo áp Hi-Z).",
            "Thermistor (NTC/PTC): gốm bán dẫn oxit kim loại; NTC giảm điện trở theo hàm mũ khi T tăng, độ nhạy rất cao, kích thước nhỏ (đáp ứng nhanh, ít hiệu ứng tải nhiệt), nhưng phi tuyến mạnh và dải hẹp (−80..120°C, tối đa ~350°C). Mọi công thức hàm mũ & Steinhart-Hart BẮT BUỘC đổi nhiệt độ sang Kelvin (K = °C + 273,15).",
            "Cặp nhiệt điện (Thermocouple): hiệu ứng Seebeck tại mối nối 2 kim loại khác nhau → TỰ PHÁT ÁP (mV, không cần nguồn ngoài), dải đo rộng nhất (> 1300°C). Gồm 3 định luật: (1) Nhiệt độ dây dẫn (chỉ phụ thuộc T₁, T₂ tại 2 mối nối); (2) Kim loại trung gian (mắc thêm vôn kế dây đồng không sai số nếu 2 đầu nối cùng nhiệt độ); (3) Nhiệt độ trung gian (V₁/₃ = V₁/₂ + V₂/₃ — cho phép quy đổi về bảng tra 0°C). BẮT BUỘC bù đầu lạnh (CJC bằng NTC/RTD hoặc IC AD594/AD595/LT1025).",
            "IC Sensor: LM35 xuất áp tuyến tính 10 mV/°C (−55..150°C); AD590 xuất dòng 1 μA/K; TMP03 xuất tỷ lệ xung số. Dễ ghép MCU nhất nhưng dải nhiệt hẹp nhất."
          ]
        }
      ],
      formulas: [
        { label: "Chuỗi Strain Gauge – Cầu 1/4", expr: "σ = F/A = E·ε   |   ΔR = R·G·ε   |   V_o ≈ (V_ex/4)(ΔR/R)", note: "Giới hạn dòng nửa cầu: V_DC,max = I_max · (R₁ + R₄)" },
        { label: "RTD Pt100 & Tự tỏa nhiệt", expr: "R(T) = R₀[1 + α₀(T − T₀)]   |   I_max = √(ΔT_max · δ / R)", note: "Điện áp rơi: V = I · R(T); sai số 2 dây: ΔT = R_dây / (α₀·R₀)" },
        { label: "Thermistor NTC (β & Steinhart-Hart)", expr: "R_T = R₀ · exp[β(1/T − 1/T₀)]   |   1/T = a + b·ln(R) + c·[ln(R)]³", note: "Bắt buộc dùng T theo độ Kelvin (K = °C + 273,15)" },
        { label: "Thermocouple (Định luật 3)", expr: "V_(T/0) = V_(T/T_ref) + V_(T_ref/0)   |   V ≈ S · (T_nóng − T_lạnh)", note: "Quên bù đầu lạnh ở 25°C → đọc thấp hơn thực tế 25°C" }
      ],
      examples: [
        {
          title: "Strain Gauge cầu 1/4 (Đề 27/01/2026 Mã đề 02 Câu 1)",
          problem: "Strain Gage R = 120 Ω, G = 2,0, ε = 500×10⁻⁶, lắp cầu 1/4 với V_ex = 10 V. Tính ΔR và V_o.",
          solution: "• ΔR = 120 × 2,0 × 500×10⁻⁶ = 0,12 Ω.\n• V_o ≈ (10 / 4) × (0,12 / 120) = 2,5 mV (chính xác: 2,499 mV)."
        },
        {
          title: "Pt100 ở 80°C với dòng 2 mA (Đề 27/01/2026 Mã đề 06 Câu 1)",
          problem: "Pt100 có R₀ = 100 Ω tại 0°C, α = 0,00385 1/°C, dòng giới hạn I = 2 mA. Tính R và điện áp rơi V ở 80°C.",
          solution: "• R(80°C) = 100 × (1 + 0,00385 × 80) = 130,8 Ω.\n• V = 0,002 A × 130,8 Ω = 0,2616 V (261,6 mV)."
        }
      ]
    }
  };

  CBApp.formulaSheet = [
    { chapter: "c1", name: "Đổi tốc độ quay", expr: "f (Hz) = RPM / 60", note: "1800 RPM = 30 vòng/giây" },
    { chapter: "c2", name: "Độ nhạy đường chuẩn", expr: "S = ΔY / ΔX = dy / dx", note: "Đạo hàm bậc nhất tại điểm làm việc" },
    { chapter: "c2", name: "Sai số tương đối & %FS", expr: "Error% = (Δ / x_thực)·100%  |  FS% = (Δ / x_max)·100%", note: "Δ = x_đo − x_thực" },
    { chapter: "c2", name: "Cảm biến bậc 1 (bước nhảy)", expr: "y(t) = k · (1 − e^(−t/τ))", note: "t = τ → 63,2% giá trị xác lập" },
    { chapter: "c2", name: "Quy tắc hiệu chuẩn tĩnh", expr: "Δ_chuẩn ≤ Δ_cảm_biến / 10", note: "Chuẩn đo chính xác hơn ít nhất 10 lần" },
    { chapter: "c3", name: "Op-Amp đảo & không đảo", expr: "G_đảo = −R₂/R₁   |   G_không_đảo = 1 + R₂/R₁", note: "Mạch đệm: G = +1, Z_in ≈ ∞, Z_out ≈ 0" },
    { chapter: "c3", name: "Mạch vi sai & CMRR", expr: "V_out = (R₂/R₁)(V₂ − V₁)  |  CMRR = 20·log₁₀(A_d/A_c) dB", note: "Cân bằng khi R₂/R₁ = R₄/R₃" },
    { chapter: "c3", name: "Slew Rate & Lọc RC bậc 1", expr: "f_max = SR / (2π·V_peak)   |   f_c = 1 / (2π·R·C)", note: "Tại f_c biên độ còn 0,707 (−3 dB)" },
    { chapter: "c4", name: "Cầu Wheatstone tổng quát", expr: "V_out = V_in · [ R₂/(R₁+R₂) − R₃/(R₃+R₄) ]", note: "Cân bằng khi R₁/R₄ = R₂/R₃" },
    { chapter: "c4", name: "Độ phân giải ADC (1 LSB)", expr: "1 LSB = ΔV / 2ⁿ  (hoặc ΔV / (2ⁿ − 1))", note: "Sai số lượng tử: −q (TH1) hoặc ±q/2 (TH2)" },
    { chapter: "c4", name: "Nyquist & Flash ADC", expr: "f_s ≥ 2·f_max   |   Bộ so sánh Flash = 2ⁿ − 1", note: "Không S/H: ΔT_a = 2 / (2ⁿ · ω)" },
    { chapter: "c4", name: "Quy đổi AI PLC S7-1200", expr: "N = 27648 · (x − x_min) / (x_max − x_min)", note: "Ánh xạ tuyến tính 0–10 V / 4–20 mA ↔ 0–27648" },
    { chapter: "c5", name: "Độ phân giải Encoder", expr: "Tuyệt đối: 360°/2ⁿ   |   Tương đối (mX): 360°/(m·PPR)", note: "m = 1, 2 hoặc 4 (4X đếm đủ 4 cạnh A, B)" },
    { chapter: "c5", name: "Tần số & Tốc độ Encoder", expr: "f_kênh = (RPM/60)·PPR  |  n_rpm = 60·N_c / (m·PPR·T₀)", note: "Sai số đếm tốc độ cao: |dn/n| = 1 / N_c" },
    { chapter: "c5", name: "Siêu âm & LVDT qua ADC", expr: "d = v·t / 2   |   Δx_min = 1 LSB / S_LVDT", note: "v ≈ 340 m/s trong không khí" },
    { chapter: "c6", name: "Ứng suất, Hooke & Strain Gauge", expr: "σ = F/A = E·ε   |   ΔR = R·G·ε   |   G = 1 + 2ν + (dρ/ρ)/ε", note: "Nén cực đại → R thấp nhất (R − ΔR_max)" },
    { chapter: "c6", name: "4 cấu hình cầu Strain Gauge", expr: "1/4: (V_B/4)(ΔR/R)  |  1/2 vi sai: (V_B/2)(ΔR/R)  |  Full: V_B(ΔR/R)", note: "Giới hạn dòng nửa cầu: V_DC,max = I_max·(R₁+R₄); tỏa nhiệt P = V²/(4R)" },
    { chapter: "c6", name: "RTD (Pt100) & Tự tỏa nhiệt", expr: "R = R₀[1 + α₀(T−T₀)]   |   I_max = √(ΔT·δ / R)", note: "Pt100: R₀ = 100 Ω, α₀ = 0,00385 1/°C, S = 0,385 Ω/°C" },
    { chapter: "c6", name: "Thermistor NTC (Kelvin!)", expr: "R_T = R₀·exp[β(1/T − 1/T₀)]   |   1/T = a + b·ln(R) + c·[ln(R)]³", note: "Độ nhạy tương đối S = −β / T²" },
    { chapter: "c6", name: "Thermocouple (Seebeck)", expr: "V_(T/0) = V_(T/T_ref) + V_(T_ref/0)   |   V ≈ S·(T_nóng − T_lạnh)", note: "Bắt buộc bù đầu lạnh (CJC)" }
  ];
})();
