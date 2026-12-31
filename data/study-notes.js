(function () {
  window.CBApp = window.CBApp || {};

  CBApp.traps = [
    {
      id: "t1",
      chapter: "c1",
      title: "Active vs Passive bị định nghĩa ngược nhau giữa hai slide/giáo trình",
      wrong: "Cứ học vẹt một định nghĩa duy nhất rồi đánh bừa khi đề không ghi rõ.",
      right: "Slide thầy An (tr.42) & Pallás-Areny (tr.17): Active (modulating) = CẦN nguồn kích thích ngoài (RTD, Thermistor, Strain gauge); Passive (self-generating) = TỰ sinh tín hiệu (Thermocouple, Áp điện). Slide thầy Tuấn (tr.4, theo Fraden): NGƯỢC LẠI — Passive = cần nguồn ngoài (dạng trở kháng); Active = tự phát sinh (dạng máy phát).",
      tip: "Trong trắc nghiệm hãy bám cụm mô tả ('cần nguồn phụ / biến đổi trở kháng' hay 'tự sinh điện áp / dòng điện'). Trong tự luận PHẢI viết định nghĩa của mình ra trước khi nêu ví dụ."
    },
    {
      id: "t2",
      chapter: "c5",
      title: "Phân biệt chiều quay Encoder tương đối bằng 'chênh lệch tần số'",
      wrong: "Tài liệu Studocu câu 19 viết: 'dựa vào sự chênh lệch tần số xung giữa 2 pha A và B'.",
      right: "SAI! Hai pha A và B của Encoder tương đối có CÙNG tần số (tỉ lệ với tốc độ quay), nhưng LỆCH PHA 90° (quadrature). Pha nào sớm hơn (A dẫn trước B hay B dẫn trước A) quyết định chiều quay CW hay CCW (Slide thầy An tr.151–153).",
      tip: "Chỉ cần 1 kênh xung thì đo được tốc độ/số xung nhưng KHÔNG phân biệt được chiều quay và dễ đếm sai khi trục rung (jitter)."
    },
    {
      id: "t3",
      chapter: "c2",
      title: "Nhầm giữa Độ chính xác (Accuracy) và Độ chính xác lặp lại (Precision)",
      wrong: "Tưởng đo nhiều lần cho kết quả sát nhau nghĩa là cảm biến chính xác cao.",
      right: "Precision (lặp lại) chỉ đo độ chụm (phương sai nhỏ) giữa các lần đo; có thể chụm rất sát nhưng lệch hẳn khỏi giá trị thực (sai số hệ thống). Accuracy là độ gần giá trị thực (sai lệch cực đại giữa giá trị đo và giá trị thực).",
      tip: "Mẹo nhớ bia bắn: 5 mũi dính sát nhau nhưng ở góc bia → Precision cao, Accuracy thấp. Rải đều quanh hồng tâm → Accuracy trung bình cao, Precision thấp."
    },
    {
      id: "t4",
      chapter: "c5",
      title: "Nhầm 'tăng gấp đôi độ phân giải' với 'tăng gấp đôi góc bước' của Encoder",
      wrong: "Nghĩ 'góc bước tăng gấp đôi' nghĩa là encoder tốt hơn.",
      right: "Góc bước (step angle) càng NHỎ thì độ phân giải càng CAO. Đếm cả sườn lên và sườn xuống của 1 kênh (2X) làm GIẢM MỘT NỬA góc bước → TĂNG GẤP ĐÔI độ phân giải. Đếm đủ 4 cạnh pha A & B (4X) tăng độ phân giải gấp 4 lần.",
      tip: "Đọc kỹ đề hỏi 'góc bước' hay 'độ phân giải' để tránh chọn ngược."
    },
    {
      id: "t5",
      chapter: "c4",
      title: "Công thức độ phân giải ADC: chia cho 2^N hay 2^N − 1?",
      wrong: "Áp dụng cứng một công thức mà không xem cách đề định nghĩa thang đo.",
      right: "Khi đề định nghĩa mức đầu ra từ 00..0 (0 V) đến 11..1 (A V) có (2^N − 1) khoảng chia thì dùng A / (2^N − 1) (Slide thầy Tuấn tr.20). Trong chuẩn lượng tử hóa tổng quát (0 → Vref) thường dùng 1 LSB = Vref / 2^N.",
      tip: "Với N lớn (10–12 bit) hai số gần xấp xỉ nhau, nhưng với bài 4-bit (ví dụ 4.5 V đến 7.5 V) đề sẽ phân biệt rõ!"
    },
    {
      id: "t6",
      chapter: "c4",
      title: "Sai số lượng tử hóa cực đại: 1 LSB hay ±0.5 LSB?",
      wrong: "Thấy đáp án ghi ±0.5 LSB và 1 LSB đều đúng rồi hoang mang.",
      right: "Slide thầy An (tr.124) nêu sai số lượng tử hóa tối đa là 1 LSB (kiểu cắt bỏ/floor). Nếu lượng tử hóa làm tròn về mức gần nhất (rounding) thì sai số cực đại có biên độ ±0.5 LSB.",
      tip: "Chú ý từ khóa 'làm tròn về mức gần nhất' (±0.5 LSB) hay 'sai số tối đa theo slide' (1 LSB)."
    },
    {
      id: "t7",
      chapter: "c5",
      title: "Mã Gray và Mã Nhị phân tự nhiên trong Encoder tuyệt đối",
      wrong: "Nghĩ mã Gray dùng để giao tiếp trực tiếp với vi xử lý cho tiện.",
      right: "Giữa 2 vạch kề nhau, mã Gray chỉ đổi đúng 1 bit nên giảm thiểu sai số bất định khi mắt đọc nằm ngay ranh giới. Ngược lại, mã nhị phân tự nhiên dễ xử lý/giao tiếp máy tính nhưng có thể đổi nhiều bit cùng lúc.",
      tip: "Thực tế: đĩa mã hóa dùng mã Gray → mạch/phần mềm đổi sang nhị phân để tính toán."
    },
    {
      id: "t8",
      chapter: "c6",
      title: "RTD (Pt100) vs Thermistor vs Thermocouple: loại nào cần nguồn kích thích?",
      wrong: "Nghĩ cảm biến nhiệt độ nào cũng phải cấp nguồn dòng hoặc nguồn áp mới đọc được.",
      right: "RTD (kích thích nguồn dòng) và Thermistor là cảm biến trở kháng → cần nguồn kích thích ngoài. Riêng Thermocouple (cặp nhiệt điện) hoạt động theo hiệu ứng Seebeck → TỰ sinh suất điện động (mV), không cần nguồn kích thích nhưng BẮT BUỘC phải biết/bù nhiệt độ điểm tham chiếu lạnh.",
      tip: "Câu hỏi rất hay gài về 'cần duy trì nhiệt độ điểm tham chiếu (cold junction)' → chỉ là Thermocouple."
    },
    {
      id: "t9",
      chapter: "c5",
      title: "Cảm biến tiệm cận cảm ứng (Inductive) có phát hiện được nhựa/gỗ/nước không?",
      wrong: "Tưởng mọi cảm biến tiệm cận đều phát hiện mọi vật thể ở gần.",
      right: "Cảm biến tiệm cận CẢM ỨNG chỉ phát hiện vật thể KIM LOẠI (đặc biệt tốt với kim loại từ tính). Muốn phát hiện phi kim (nhựa, gỗ, chất lỏng, thủy tinh...) phải dùng tiệm cận ĐIỆN DUNG, quang hoặc siêu âm.",
      tip: "Từ khóa: 'vật không dẫn điện / chất lỏng trong bình nhựa' → điện dung."
    },
    {
      id: "t10",
      chapter: "c3",
      title: "Mạch đệm (Voltage Follower) có khuếch đại điện áp không?",
      wrong: "Nghĩ nó tên là 'Bộ khuếch đại đệm' thì độ lợi điện áp phải > 1.",
      right: "Độ lợi điện áp của mạch đệm đúng bằng 1 (Vout = Vin, vì Rf = 0, R1 = ∞ trong mạch không đảo). Vai trò chính là PHỐI HỢP TRỞ KHÁNG / CÁCH LY TẢI (Rin ≈ ∞, Rout ≈ 0) để không làm sụt áp cảm biến (giảm hiệu ứng tải).",
      tip: "Chức năng thực sự của mạch đệm: khuếch đại dòng/công suất và chống hiệu ứng tải, không khuếch đại áp."
    },
    {
      id: "t11",
      chapter: "c5",
      title: "Tần số 'mỗi chuỗi xung đầu ra' của Encoder vs tần số sau giải mã 4X",
      wrong: "Đề hỏi tần số của mỗi chuỗi xung đầu ra nhưng lại lấy (RPM / 60) × PPR × 4.",
      right: "Mỗi kênh A hoặc B riêng lẻ vẫn chỉ phát đúng PPR xung trên mỗi vòng quay: f = (RPM / 60) × PPR. Chỉ khi qua mạch giải mã quadrature 4X (đếm đủ 4 cạnh xung A và B) mới nhân 4.",
      tip: "Bẫy ăn điểm câu 3đ tự luận Mã đề 06 (200 PPR, 500 RPM): độ phân giải 4X là 0,45° nhưng tần số mỗi chuỗi xung đầu ra là (500/60) × 200 ≈ 1666,7 Hz."
    },
    {
      id: "t12",
      chapter: "c3",
      title: "Module cảm biến điện trở tích hợp comparator: phân biệt chân DO và AO",
      wrong: "Nghĩ chân DO xuất điện áp tỉ lệ thuận với nồng độ khí gas hoặc cường độ sáng.",
      right: "Chân AO (Analog Output) xuất điện áp tương tự tỉ lệ theo cầu phân áp cảm biến; còn chân DO (Digital Output) đi qua bộ so sánh (comparator) đối chiếu với biến trở ngưỡng nên chỉ lật 0 ↔ 1 khi vượt ngưỡng đặt trước.",
      tip: "Nhớ mẹo: D = Digital (chỉ 0/1 theo ngưỡng), A = Analog (liên tục)."
    },
    {
      id: "t13",
      chapter: "c6",
      title: "Giới hạn dòng Imax trên Strain Gauge khi tính điện áp cấp tối đa cho mạch cầu",
      wrong: "Lấy nhầm V_DC,max = Imax × R (chỉ nhân điện trở của 1 nhánh).",
      right: "Một nửa mạch cầu gồm 2 nhánh nối tiếp (R₁ + R₄) chịu chung dòng điện Imax. Vì vậy V_DC,max = Imax × (R₁ + R₄) = Imax × 2R (với cầu đều).",
      tip: "Đề HK 20231 Câu 3.1: R = 120 Ω, Imax = 30 mA → V_DC,max = 0,03 × 240 = 7,2 V (chứ không phải 3,6 V!)."
    }
  ];

  CBApp.comparisonTables = [
    {
      id: "cmp-temp",
      title: "So sánh 4 loại cảm biến nhiệt độ phổ biến",
      note: "Tổng hợp từ Slide thầy An (tr.181–200, bảng tr.201 bị trống trong PDF) đối chiếu với Alciatore Ch.9.4 & Pallás-Areny.",
      headers: ["Tiêu chí", "RTD (Pt100)", "Thermistor (NTC/PTC)", "Thermocouple", "IC Sensor (LM35)"],
      rows: [
        ["Nguyên lý", "Điện trở kim loại đổi theo nhiệt độ (hệ số dương α ≈ 0.00385/°C)", "Điện trở bán dẫn đổi theo hàm mũ theo T (NTC giảm khi T tăng)", "Hiệu ứng Seebeck: tự sinh áp mV theo hiệu (Tđo − Ttham chiếu)", "Điện áp phân cực thuận chuyển tiếp p-n bán dẫn"],
        ["Dải nhiệt điển hình", "Rộng (−220°C đến 750°C; Pt100 thông dụng −100 đến 200°C)", "Hẹp (khoảng −50°C đến 150°C)", "Rất rộng (tùy loại: K tới 1370°C, S tới 1750°C)", "Hẹp (LM35: −55°C đến 150°C)"],
        ["Độ tuyến tính", "Rất tốt (gần tuyến tính)", "Phi tuyến mạnh (hàm mũ)", "Phi tuyến (xấp xỉ đa thức)", "Rất tuyến tính (10 mV/°C)"],
        ["Độ nhạy", "Trung bình – thấp", "Rất cao", "Thấp (cỡ chục µV/°C)", "Khá cao & dễ đọc"],
        ["Nguồn kích thích", "Cần nguồn dòng (hạn chế tự nung nóng)", "Cần nguồn áp/dòng (chia áp/cầu)", "KHÔNG cần nguồn ngoài", "Cần nguồn DC nuôi IC"],
        ["Đặc điểm/Lưu ý", "Ổn định nhất; dùng 3 hoặc 4 dây để khử điện trở dây", "Nhỏ, đáp ứng nhanh, rẻ", "Bắt buộc bù/duy trì điểm tham chiếu lạnh", "Tiện ghép vi điều khiển/ADC, không chịu nhiệt cao"]
      ]
    },
    {
      id: "cmp-adc",
      title: "So sánh 3 kiến trúc bộ biến đổi ADC cơ bản",
      note: "Theo Slide thầy An (tr.125–128).",
      headers: ["Loại ADC", "Tốc độ biến đổi", "Độ phức tạp / Giá", "Đặc điểm nổi bật & Ứng dụng"],
      rows: [
        ["Song song (Flash)", "Nhanh nhất", "Rất cao (cần 2^n − 1 bộ so sánh; 8-bit = 255 bộ), tốn công suất", "Chuyển đổi tức thời, dùng cho tín hiệu tần số rất cao; khó tăng nhiều bit"],
        ["Dùng bộ đếm (Counter)", "Chậm", "Đơn giản, giá rẻ", "Thời gian chuyển đổi phụ thuộc biên độ tín hiệu vào"],
        ["Xấp xỉ liên tiếp (SAR)", "Nhanh, tin cậy", "Trung bình, hợp lý", "Rất phổ biến trong MCU (vd. PIC16F887 10-bit); xuất nối tiếp được; tăng bit → giảm tốc độ"]
      ]
    },
    {
      id: "cmp-enc",
      title: "So sánh Encoder Tuyệt đối (Absolute) và Tương đối (Incremental)",
      note: "Theo Slide thầy An (tr.146–155).",
      headers: ["Tiêu chí", "Encoder tuyệt đối", "Encoder tương đối"],
      rows: [
        ["Tín hiệu ra", "Tổ hợp bit mã hóa (thường mã Gray hoặc Nhị phân tự nhiên)", "Chuỗi xung trên kênh A, B lệch pha 90° (+ xung Z tham chiếu)"],
        ["Mất điện rồi bật lại", "Biết ngay vị trí góc tuyệt đối hiện tại", "Mất gốc, phải về vị trí home (dùng công tắc hành trình/Z)"],
        ["Độ phân giải / Giá", "Tăng bit → đĩa phức tạp, đắt hơn", "Độ phân giải cao với chi phí thấp hơn"],
        ["Xác định chiều quay", "So sánh giá trị mã vị trí theo thời gian", "Dựa vào thứ tự sớm/trễ pha giữa 2 kênh A và B"],
        ["Lưu ý nhiễu / jitter", "Mã Gray đổi 1 bit/vạch để giảm bất định tại biên", "Lọc nhiễu tín hiệu sin/cos làm giảm tốc độ cực đại"]
      ]
    },
    {
      id: "cmp-prox",
      title: "So sánh các loại cảm biến tiệm cận (không tiếp xúc)",
      note: "Theo Slide thầy An (tr.133–136).",
      headers: ["Loại cảm biến", "Nguyên lý", "Vật liệu phát hiện", "Ưu / Nhược điểm chính"],
      rows: [
        ["Cảm ứng từ (Inductive)", "Cảm ứng điện từ / thay đổi trường & bộ dao động", "Chỉ vật KIM LOẠI", "Bền, chống bụi/dầu tốt; khoảng cách phát hiện ngắn"],
        ["Điện dung (Capacitive)", "Thay đổi điện dung khi vật đi vào vùng trường điện", "Cả kim loại và PHI KIM (nhựa, gỗ, lỏng...)", "Đo được vật không dẫn điện qua vách mỏng; nhạy ẩm/bụi"],
        ["Quang (Photo-optic)", "Ngắt hoặc phản xạ chùm sáng LED/Laser → Photodiode/Transistor", "Đa số vật cản/phản xạ", "Khoảng cách xa, đáp ứng nhanh; bị ảnh hưởng bụi/ánh sáng nền"],
        ["Siêu âm (Ultrasonic)", "Phát xung âm tần cao và đo thời gian phản xạ (ToF)", "Hầu hết vật rắn/lỏng", "Không phụ thuộc màu/độ trong suốt; chậm hơn quang, nhạy góc phản xạ"]
      ]
    },
    {
      id: "cmp-wire",
      title: "So sánh cấu hình nối dây 2 / 3 / 4 dây (RTD & Strain Gauge)",
      note: "Theo Slide thầy An (tr.175–176, 187–189).",
      headers: ["Cấu hình", "Khử điện trở dây dẫn?", "Ứng dụng điển hình"],
      rows: [
        ["2 dây", "Không khử được (cộng trực tiếp vào phép đo)", "Dây ngắn, yêu cầu độ chính xác không cao"],
        ["3 dây", "Khử được (đưa điện trở dây bằng nhau sang 2 nhánh kề của cầu)", "Phổ biến nhất trong công nghiệp"],
        ["4 dây", "Khử hoàn toàn (cặp cấp dòng và cặp đo áp tách riêng)", "Phòng thí nghiệm, yêu cầu độ chính xác cao nhất"]
      ]
    },
    {
      id: "cmp-opamp",
      title: "Tổng hợp các mạch Op-Amp lý tưởng thường gặp",
      note: "Theo Slide thầy Tuấn (tr.13–17) & Slide thầy An (tr.100–109). Giả thiết: V+ = V− và I+ = I− = 0.",
      headers: ["Loại mạch", "Công thức Vout", "Trở kháng vào", "Vai trò / Lưu ý"],
      rows: [
        ["Khuếch đại đảo", "−(R2 / R1) · Vin", "Rin = R1", "Đảo pha 180°, độ lợi chỉnh bằng tỉ số R2/R1"],
        ["Khuếch đại không đảo", "(1 + R2 / R1) · Vin", "Rin ≈ ∞", "Giữ nguyên pha, độ lợi luôn ≥ 1"],
        ["Mạch đệm (Follower)", "Vout = Vin", "Rin ≈ ∞", "Rf = 0, R1 = ∞; cách ly tải, chống sụt áp"],
        ["Cộng đảo", "−Rf · (V1/R1 + V2/R2 + ...)", "Thấp (bằng R nhánh)", "Cộng nhiều tín hiệu và đảo pha"],
        ["Vi sai (Difference)", "(R2/R1) · (V2 − V1) khi R1=R3, R2=R4", "Hữu hạn, không cân bằng cao", "Đo hiệu điện áp; đánh giá bằng hệ số CMRR"],
        ["Đo lường (IA, 3 Op-Amp)", "G · (V2 − V1) với G chỉnh bằng 1 điện trở Rg", "Rất lớn (vào ngõ +)", "CMRR cực cao (>80 dB), chuyên ghép cầu Wheatstone / cảm biến yếu"]
      ]
    }
  ];

  CBApp.chapterSummaries = {
    c1: [
      {
        heading: "Cảm biến (Sensor) vs Bộ chuyển đổi (Transducer)",
        bullets: [
          "Cảm biến tạo ra tín hiệu điện (áp, dòng, điện tích) khi nhận kích thích từ đại lượng vật lý.",
          "Cấu tạo thường gồm phần tử nhạy cảm + thành phần chuyển đổi tín hiệu (transducer).",
          "Hệ thống đo lường gồm 3 khối chính: Cảm biến → Khối xử lý tín hiệu → Khối hiển thị/ghi giá trị."
        ]
      },
      {
        heading: "Hệ điều khiển mở vs đóng",
        bullets: [
          "Điều khiển mở (open-loop): không có mạch hồi tiếp đo đầu ra để so sánh sai lệch.",
          "Điều khiển đóng (closed-loop): dùng hệ thống đo lường hồi tiếp đầu ra về bộ so sánh tạo tín hiệu lỗi."
        ]
      },
      {
        heading: "Phân loại cảm biến trọng tâm",
        bullets: [
          "Theo tín hiệu ra: tương tự (analog), số (nhị phân 0/1 hoặc dữ liệu), hình ảnh, âm thanh.",
          "Theo chế độ hoạt động: cân bằng (null-type: chính xác & nhạy hơn) vs lệch/không cân bằng (deflection: đo nhanh hơn).",
          "Theo nguồn cung cấp (Active/Passive): CẦN chú ý quy ước ngược nhau giữa Slide thầy An/Pallás-Areny và Slide thầy Tuấn/Fraden (xem mục Bẫy!).",
          "Cảm biến thông minh (Smart Sensor): tích hợp vi điều khiển + chuẩn STIM & TEDS (IEEE 1451) để tự hiệu chuẩn, tự chẩn đoán, truyền bus số."
        ]
      }
    ],
    c2: [
      {
        heading: "Các đặc trưng tĩnh cốt lõi",
        bullets: [
          "Đường chuẩn (Calibration curve): quan hệ giữa đại lượng vào (kích thích) và đại lượng điện ra; xác định qua hiệu chuẩn với chuẩn đã biết.",
          "Miền đo (Range/Span): khoảng từ giá trị cực tiểu đến cực đại mà cảm biến làm việc/phân biệt được.",
          "Độ nhạy (Sensitivity): độ dốc đường chuẩn, S = dY/dX (hoặc ΔY/ΔX).",
          "Độ phân giải (Resolution): thay đổi lớn nhất của đầu vào không làm thay đổi đầu ra (bước nhỏ nhất phát hiện được).",
          "Độ chính xác (Accuracy) = độ gần giá trị thực; Độ chính xác lặp lại (Precision) = độ chụm giữa nhiều lần đo.",
          "Độ tuyến tính (Linearity): mức độ bám sát đường thẳng lý tưởng. Tính trễ (Hysteresis): sai lệch giữa chiều tăng và chiều giảm, làm giảm cả Accuracy và Repeatability."
        ]
      },
      {
        heading: "Đặc trưng động & Hiệu ứng tải",
        bullets: [
          "Đáp ứng động: thời gian tăng tốc, hằng số thời gian, thời gian xác lập, đáp ứng tần số.",
          "Bậc cảm biến: bậc 0 (đo vị trí/dịch chuyển), bậc 1 (nhiệt độ, lưu lượng — có trễ hàm mũ), bậc 2 (gia tốc, áp suất động — có thể dao động).",
          "Hiệu ứng tải (Loading effect): việc gắn cảm biến vào môi trường hoặc gắn tầng mạch sau vào cảm biến làm thay đổi/sụt áp đại lượng cần đo."
        ]
      },
      {
        heading: "Phân loại sai số",
        bullets: [
          "Sai số phương pháp: do phương pháp đo hoặc công thức lý thuyết chưa hoàn thiện.",
          "Sai số hệ thống: lặp lại có quy luật (ví dụ vôn kế/ampe kế gây lệch cố định), khử được bằng hiệu chuẩn/bù.",
          "Sai số ngẫu nhiên: biến thiên không đoán trước, định lượng bằng lý thuyết xác suất & phân bố chuẩn (Gaussian)."
        ]
      }
    ],
    c3: [
      {
        heading: "5 kỹ thuật giảm sai số cảm biến (Slide thầy An)",
        bullets: [
          "Bù (Compensation): dùng phần tử đối xứng có cùng độ nhạy với nhiễu ngang (vd. nhiệt độ) để triệt tiêu nhau trong mạch cầu.",
          "Phản hồi (Feedback): giảm lỗi nhánh forward và giảm độ phi tuyến; cần độ lợi forward lớn và nhánh phản hồi cực kỳ ổn định.",
          "Lọc (Filtering / Shielding): lọc trước chuyển đổi (che chắn nối đất chống nhiễu điện dung, lọc quang, chống rung) và lọc sau chuyển đổi theo miền tần số.",
          "Điều chế & Giải điều chế (Modulation / Demodulation): dời phổ tín hiệu lên quanh sóng mang tần số cao để né nhiễu tần thấp và trôi DC/offset.",
          "Chỉnh sửa tín hiệu (Correction): tĩnh (bảng tra cứu lookup table, cảm biến phụ đo nhiễu) & động (Matching – hoán đổi tuần tự linh kiện; Flipping – đảo hướng nhạy)."
        ]
      },
      {
        heading: "Op-Amp & Phản hồi âm",
        bullets: [
          "Tại sao cần phản hồi âm: độ lợi vòng hở quá lớn (~10⁴–10⁵ đến triệu lần), đưa về ngõ đảo giúp ổn định độ lợi vòng kín, mở rộng vùng tuyến tính & băng thông, giảm méo.",
          "3 giả thiết lý tưởng: Rin → ∞, Rout → 0, Avo → ∞.",
          "2 quy tắc vàng (khi có phản hồi âm): (1) V+ = V−; (2) I+ = I− = 0.",
          "Thông số thực cần nhớ: CMRR (khả năng triệt nhiễu đồng pha, mạch vi sai tốt > 40 dB), Input Offset Voltage, Input Bias/Offset Current, Output Voltage Swing, Slew Rate."
        ]
      }
    ],
    c4: [
      {
        heading: "Mạch cầu Wheatstone",
        bullets: [
          "Gồm 4 điện trở mắc cầu, cấp nguồn 1 đường chéo, lấy áp vi sai ở đường chéo kia. Tốt hơn chia áp vì dễ cân bằng 0, bù nhiệt được và độ nhạy cao hơn.",
          "Nhược điểm tăng Vref để tăng độ nhạy: làm nóng điện trở do công suất tỏa nhiệt P = V²/(4R) → khắc phục bằng cấp xung điện áp (thay đổi duty cycle).",
          "Dùng Half-bridge / Full-bridge vừa tăng độ nhạy (×2, ×4) vừa bù nhiệt hiệu quả."
        ]
      },
      {
        heading: "Chuyển đổi tương tự – số (ADC) & Truyền tín hiệu",
        bullets: [
          "4 bước ADC: Trích mẫu (Sampling) → Giữ mẫu (Hold) → Lượng tử hóa (Quantization) → Mã hóa (Encoding).",
          "Định lý trích mẫu Nyquist: tần số lấy mẫu fs > 2·fmax để không bị chồng phổ (aliasing).",
          "3 yếu tố ảnh hưởng chất lượng ADC: tốc độ lấy mẫu, độ phân giải (số bit N), sai số lượng tử hóa.",
          "Truyền dòng điện công nghiệp 4–20 mA: chống nhiễu tốt hơn truyền áp, không sụt áp theo chiều dài dây, và phân biệt được đứt dây (0 mA) với giá trị thấp nhất (4 mA)."
        ]
      }
    ],
    c5: [
      {
        heading: "Cảm biến vị trí tương tự",
        bullets: [
          "Chiết áp (Potentiometer): rẻ, đơn giản, tín hiệu lớn nhưng tiếp xúc cơ khí nên mòn, nhiễu chổi than và có ma sát.",
          "LVDT: đo dịch chuyển thẳng không tiếp xúc, gồm 1 cuộn sơ cấp & 2 cuộn thứ cấp vi sai với lõi sắt di động; để biết chiều lệch khỏi điểm null cần mạch giải điều chế đồng bộ.",
          "Resolver: tương tự LVDT nhưng đo góc quay (rotor sơ cấp + stator 2 cuộn thứ cấp lệch 90°), rất bền trong môi trường khắc nghiệt."
        ]
      },
      {
        heading: "Encoder quang học",
        bullets: [
          "Encoder tuyệt đối: mỗi vị trí có 1 mã bit riêng; thường dùng mã Gray (đổi 1 bit giữa 2 nấc kề) để giảm sai số biên đọc.",
          "Encoder tương đối: 2 kênh xung A, B cùng tần số nhưng lệch pha 90° → xác định chiều quay CW/CCW.",
          "Chế độ giải mã 1X / 2X / 4X: đếm 1 cạnh / 2 cạnh 1 kênh / đủ 4 cạnh cả 2 kênh → tăng độ phân giải ×1 / ×2 / ×4.",
          "Đo tốc độ: đếm số xung trong chu kỳ thời gian cố định (T) hoặc đo chu kỳ giữa 2 xung liên tiếp."
        ]
      }
    ],
    c6: [
      {
        heading: "Strain Gauge & Loadcell",
        bullets: [
          "Đo biến dạng dựa trên sự thay đổi điện trở kim loại: dR/R = F·ε, trong đó hệ số đo F = 1 + 2ν + (dρ/ρ)/ε (lá kim loại thường F ≈ 2).",
          "Dán lên kết cấu chịu lực (loadcell) để: (1) cố định và truyền biến dạng chính xác theo hướng đo; (2) bảo vệ lá kim loại mỏng không bị quá tải/đứt hỏng.",
          "Biến thiên điện trở rất nhỏ (cỡ 0.1% với 500 microstrain) nên bắt buộc dùng mạch cầu Wheatstone + khuếch đại đo lường (IA)."
        ]
      },
      {
        heading: "4 cảm biến nhiệt độ chính",
        bullets: [
          "RTD (Pt100 = 100 Ω tại 0°C): kim loại, hệ số dương, ổn định nhất, kích thích nguồn dòng, ưu tiên 3 dây (công nghiệp) hoặc 4 dây (phòng thí nghiệm).",
          "Thermistor: bán dẫn phi kim, phi tuyến hàm mũ, hệ số âm (NTC phổ biến) hoặc dương (PTC), độ nhạy rất cao.",
          "Thermocouple: hiệu ứng Seebeck tự sinh mV theo hiệu (Tđo − Tref); cần lưu ý 3 định luật (nhiệt độ dây dẫn, kim loại trung gian, nhiệt độ trung gian) và bắt buộc duy trì/bù điểm tham chiếu lạnh.",
          "IC LM35: xuất thẳng áp tuyến tính 10 mV/°C, rẻ, tiện ghép vi điều khiển, dải nhiệt hẹp (−55°C đến 150°C)."
        ]
      }
    ]
  };
})();
