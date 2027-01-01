(function () {
  window.CBApp = window.CBApp || {};

  // 225 verified MCQs merged from:
  // - 200-cau-hoi-trac-nghiem-cam-bien-v2.md (Ch.1-5)
  // - Real exam 27/01/2026 (Ma de 02 & Ma de 06) missing topics
  // - High-value unique traps from Slide thay An / Slide thay Tuan / Studocu
  // Each question uses `answers: number[]` (1, 2, 3, or 4 correct options; no UI hint!).
  CBApp.mcqQuestions = [
  {
    "id": "m001",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Theo định nghĩa trong bài giảng, cảm biến (sensor) là thiết bị có chức năng nào sau đây?",
    "options": [
      "Tạo ra tín hiệu điện (dòng điện, điện áp hoặc điện tích) khi nhận kích thích từ đại lượng vật lý",
      "Luôn tự phát ra nguồn năng lượng điện lớn để điều khiển trực tiếp cơ cấu chấp hành",
      "Thường gồm phần tử nhạy cảm và thành phần chuyển đổi tín hiệu (transducer)",
      "Tạo ra tín hiệu đầu ra có quan hệ hàm số với đại lượng vật lý cần đo"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Cảm biến chuyển kích thích vật lý thành tín hiệu điện có quan hệ hàm số nhờ phần tử nhạy và transducer, không tự phát công suất lớn cho cơ cấu chấp hành.",
    "source": "Ngân hàng 200 câu (Ch.1 · C1)"
  },
  {
    "id": "m002",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Khi phân loại cảm biến theo nguồn cung cấp trong bài giảng tiếng Việt, phát biểu nào sau đây đúng về cảm biến thụ động (passive sensors)?",
    "options": [
      "Thường có số dây kết nối nhiều hơn so với cảm biến tự phát áp",
      "Phải có nguồn cung cấp năng lượng từ bên ngoài mới hoạt động được",
      "Đại lượng biến đổi thường ở dạng trở kháng (điện trở, độ tự cảm, điện dung)",
      "Tự phát ra điện áp hoặc điện tích mà không cần nguồn kích thích ngoài"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Theo bài giảng tiếng Việt, cảm biến thụ động cần nguồn ngoài, biến đổi R/L/C nên thường có nhiều dây hơn.",
    "source": "Ngân hàng 200 câu (Ch.1 · C2)"
  },
  {
    "id": "m003",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Cảm biến nào sau đây thuộc nhóm cảm biến tự phát tín hiệu (không cần nguồn kích thích ngoài) khi xét về nguyên lý tạo tín hiệu điện?",
    "options": [
      "Cảm biến áp điện (Piezoelectric)",
      "Nhiệt điện trở bán dẫn (Thermistor)",
      "Cặp nhiệt điện (Thermocouple)",
      "Biến trở con chạy (Potentiometer)"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Thermocouple (hiệu ứng Seebeck) và Piezoelectric tự phát điện áp/điện tích không cần nguồn ngoài.",
    "source": "Ngân hàng 200 câu (Ch.1 · C3)"
  },
  {
    "id": "m004",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "So sánh giữa cảm biến cân bằng (null-type sensor) và cảm biến lệch không (deflection sensor), nhận định nào sau đây chính xác?",
    "options": [
      "Servo-accelerometer là ví dụ điển hình của cảm biến cân bằng",
      "Cảm biến cân bằng luôn có cấu tạo đơn giản và rẻ hơn cảm biến lệch không",
      "Cảm biến cân bằng thường có độ chính xác và độ nhạy cao hơn",
      "Cảm biến lệch không thường có tốc độ đo nhanh hơn"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Cảm biến cân bằng chính xác/nhạy hơn nhưng chậm và phức tạp hơn cảm biến lệch không.",
    "source": "Ngân hàng 200 câu (Ch.1 · C4)"
  },
  {
    "id": "m005",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đại lượng nào sau đây là tín hiệu đầu ra của cảm biến tương tự (analog sensor)?",
    "options": [
      "Dòng điện liên tục theo thời gian",
      "Điện áp liên tục theo thời gian",
      "Chuỗi xung vuông rời rạc từ đĩa mã hóa",
      "Từ mã nhị phân song song n-bit"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Tín hiệu tương tự liên tục theo thời gian (điện áp, dòng điện); mã nhị phân và xung rời rạc là tín hiệu số.",
    "source": "Ngân hàng 200 câu (Ch.1 · C5)"
  },
  {
    "id": "m006",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong các nguyên lý chuyển đổi vật lý của cảm biến, hiệu ứng nào sau đây được xếp vào nhóm hiện tượng vật lý?",
    "options": [
      "Điện hóa (Electrochemical)",
      "Áp điện (Piezoelectric)",
      "Nhiệt điện (Thermoelectric)",
      "Quang điện (Photoelectric)"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Điện hóa thuộc nhóm chuyển đổi hóa học.",
    "source": "Ngân hàng 200 câu (Ch.1 · C6)"
  },
  {
    "id": "m007",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đường chuẩn của cảm biến (Calibration curve) mang đặc điểm nào sau đây?",
    "options": [
      "Được xây dựng thông qua quá trình hiệu chuẩn (calibration) bằng các đầu vào chuẩn đã biết",
      "Chỉ có thể biểu diễn dưới dạng bảng số liệu, không thể biểu diễn bằng hàm số",
      "Có thể được biểu diễn bằng đồ thị hoặc quan hệ hàm số",
      "Biểu diễn mối quan hệ giữa tín hiệu kích thích đầu vào và tín hiệu đáp ứng đầu ra"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Đường chuẩn biểu diễn được bằng cả đồ thị và hàm số, xây dựng qua hiệu chuẩn.",
    "source": "Ngân hàng 200 câu (Ch.1 · C7)"
  },
  {
    "id": "m008",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về Độ nhạy (Sensitivity / Scale Factor) của cảm biến?",
    "options": [
      "Với đường chuẩn y = f(x), độ nhạy tại x_a là S(x_a) = dy/dx tại x = x_a",
      "Về mặt hình học, độ nhạy tại một điểm làm việc là độ dốc (đạo hàm bậc nhất) của đường chuẩn tại điểm đó",
      "Mọi cảm biến đều có độ nhạy là hằng số trên toàn bộ dải đo",
      "Là sự thay đổi của tín hiệu đáp ứng đầu ra khi tín hiệu kích thích đầu vào thay đổi một đơn vị"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Độ nhạy chỉ là hằng số nếu cảm biến tuyến tính, không phải mọi cảm biến.",
    "source": "Ngân hàng 200 câu (Ch.1 · C8)"
  },
  {
    "id": "m009",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phân biệt giữa Độ chính xác (Accuracy) và Độ chính xác lặp lại (Precision / Repeatability), nhận định nào sau đây đúng?",
    "options": [
      "Độ chính xác là sai lệch lớn nhất giữa giá trị đo được và giá trị thực",
      "Một cảm biến có thể có độ lặp lại cao (các điểm đo tụ sát nhau) nhưng độ chính xác thấp (lệch xa giá trị thực)",
      "Độ chính xác lặp lại phản ánh mức độ gần nhau của các kết quả qua nhiều lần đo cùng một điều kiện",
      "Một cảm biến có độ chính xác lặp lại cao thì chắc chắn có độ chính xác cao"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Độ lặp lại cao chưa chắc độ chính xác cao nếu bị sai số hệ thống (lệch tâm).",
    "source": "Ngân hàng 200 câu (Ch.1 · C9)"
  },
  {
    "id": "m010",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Độ chính xác lặp lại (Repeatability) thường được đánh giá định lượng thông qua đại lượng thống kê nào?",
    "options": [
      "Giá trị cực đại của dải đo",
      "Phương sai (variance) của các lần đo lặp lại",
      "Hệ số tự tỏa nhiệt",
      "Sai số điểm không (zero offset)"
    ],
    "answers": [
      1
    ],
    "explanation": "Độ lặp lại đánh giá bằng phương sai qua nhiều lần đo cùng điều kiện.",
    "source": "Ngân hàng 200 câu (Ch.1 · C10)"
  },
  {
    "id": "m011",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về Độ phân giải (Resolution) và Ngưỡng nhạy (Threshold) của cảm biến?",
    "options": [
      "Độ phân giải có thể được định nghĩa là thay đổi lớn nhất của giá trị đo mà chưa làm thay đổi tín hiệu ra",
      "Độ phân giải là thay đổi nhỏ nhất của tín hiệu kích thích tạo ra sự thay đổi phát hiện được ở đầu ra",
      "Độ phân giải càng lớn (con số bước nhảy càng to) thì cảm biến đo càng mịn",
      "Khi sự thay đổi nhỏ nhất này được tính từ giá trị 0 của đầu vào, nó được gọi là ngưỡng nhạy (threshold)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Độ phân giải là bước nhảy nhỏ nhất phát hiện được (giá trị càng nhỏ thì đo càng mịn).",
    "source": "Ngân hàng 200 câu (Ch.1 · C11)"
  },
  {
    "id": "m012",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Tính trễ (Hysteresis / Backlash) của cảm biến có tính chất nào sau đây?",
    "options": [
      "Là sự sai lệch tín hiệu đầu ra ứng với cùng một giá trị đầu vào khi thay đổi chiều tăng và chiều giảm",
      "Làm suy giảm cả độ chính xác lẫn độ chính xác lặp lại của cảm biến",
      "Chỉ xuất hiện ở cảm biến quang học, không xuất hiện ở cảm biến cơ khí hay từ tính",
      "Có thể quan sát trực tiếp trên đường chuẩn khi đo theo chu trình tăng dần rồi giảm dần đầu vào"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Tính trễ xuất hiện phổ biến ở cả cảm biến cơ khí, từ tính... và làm giảm độ chính xác lẫn độ lặp lại.",
    "source": "Ngân hàng 200 câu (Ch.1 · C12)"
  },
  {
    "id": "m013",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi xét đặc tính động học (tốc độ đáp ứng) của cảm biến, thông số nào sau đây được dùng để đánh giá?",
    "options": [
      "Sai số lượng tử hóa (quantization error)",
      "Thời gian xác lập (settling time)",
      "Hằng số thời gian (time constant)",
      "Thời gian tăng tốc (rise time)"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Sai số lượng tử hóa thuộc về ADC.",
    "source": "Ngân hàng 200 câu (Ch.1 · C13)"
  },
  {
    "id": "m014",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Trong bài toán động lực học, đặc điểm của cảm biến bậc 1 (như cặp nhiệt điện hoặc RTD đo nhiệt độ) là gì?",
    "options": [
      "Phương trình đặc trưng có dạng a₁y' + a₀ y = x hay hàm truyền (Y(s))/(X(s)) = (K)/(τ s + 1)",
      "Không có trễ động học, đầu ra tức thời bằng y = kx",
      "Bậc của cảm biến được quyết định bởi mô hình động học (phương trình vi phân), không gắn cố định với riêng một đại lượng đo nào",
      "Được đặc trưng bởi hai thông số: độ nhạy tĩnh K và hằng số thời gian τ"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Bậc cảm biến phụ thuộc vào mô hình động học; cảm biến bậc 1 (ví dụ cặp nhiệt điện) đặc trưng bởi độ nhạy tĩnh K và hằng số thời gian τ.",
    "source": "Ngân hàng 200 câu (Ch.1 · C14)"
  },
  {
    "id": "m015",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Mô hình phương trình vi phân và hàm truyền đạt nào sau đây mô tả đúng các bậc cảm biến?",
    "options": [
      "Cảm biến bậc 2: a₂y'' + a₁y' + a₀y = x ⇒ (Y(s))/(X(s)) = (1)/(a₂s² + a₁s + a₀)",
      "Cảm biến bậc 0: y = kx ⇒ Y(s) = kX(s)",
      "Cảm biến bậc 0: a₁y' + a₀y = x",
      "Cảm biến bậc 1: a₁y' + a₀y = x ⇒ (Y(s))/(X(s)) = (1)/(a₁s + a₀)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Phương trình bậc 0 là y = kx.",
    "source": "Ngân hàng 200 câu (Ch.1 · C15)"
  },
  {
    "id": "m016",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về Hiệu ứng tải (Loading effect) của cảm biến?",
    "options": [
      "Để giảm hiệu ứng tải cho cảm biến xuất tín hiệu điện áp, mạch sau cần có trở kháng vào Z_i càng nhỏ càng tốt",
      "Cũng xảy ra khi ghép nối cảm biến với tầng xử lý tín hiệu phía sau có trở kháng vào không phù hợp",
      "Để giảm hiệu ứng tải cho cảm biến xuất tín hiệu điện áp, mạch sau cần có trở kháng vào Z_i rất lớn",
      "Xảy ra khi cảm biến tương tác với đối tượng đo làm thay đổi chính giá trị đại lượng cần đo"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Với cảm biến áp, mạch sau cần Z_i rất lớn để tránh sụt áp do dòng tải.",
    "source": "Ngân hàng 200 câu (Ch.1 · C16)"
  },
  {
    "id": "m017",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Theo giáo trình tiếng Anh (Sensors and Signal Conditioning), \"tính khách quan\" (objective) của phép đo trong hệ thống đo lường có nghĩa là gì?",
    "options": [
      "Kết quả đo phụ thuộc hoàn toàn vào kinh nghiệm chủ quan của kỹ thuật viên",
      "Phép đo là việc gán một con số một cách thực nghiệm cho thuộc tính của đối tượng",
      "Kết quả đo luôn phải bằng 0 khi không có nhiễu môi trường",
      "Kết quả đo phải độc lập với người quan sát (independent of the observer)"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Tính khách quan (objective) trong giáo trình tiếng Anh nghĩa là kết quả đo độc lập với người quan sát.",
    "source": "Ngân hàng 200 câu (Ch.1 · C17)"
  },
  {
    "id": "m018",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Theo Slide thầy An, khái niệm Sai số khách quan được hiểu như thế nào?",
    "options": [
      "Đối lập với sai số chủ quan (do người sử dụng gây ra)",
      "Là sai số không bao giờ bị ảnh hưởng bởi môi trường xung quanh",
      "Là sai số gây ra do ảnh hưởng của điều kiện bên ngoài lên đối tượng đo và dụng cụ đo (như nhiệt độ, độ ẩm)",
      "Là sai số do mắt kém hoặc sự cẩu thả của người thực hiện phép đo"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Theo Slide thầy An, sai số khách quan do điều kiện môi trường bên ngoài (nhiệt độ, độ ẩm), đối lập sai số chủ quan của người đo.",
    "source": "Ngân hàng 200 câu (Ch.1 · C18)"
  },
  {
    "id": "m019",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phân biệt giữa Sai số hệ thống và Sai số ngẫu nhiên, phát biểu nào sau đây đúng?",
    "options": [
      "Sai số hệ thống luôn không đổi hoặc thay đổi có quy luật khi đo lặp lại một đại lượng nhiều lần",
      "Sai số hệ thống một khi đã phát hiện được thì có thể đánh giá và loại trừ",
      "Sai số ngẫu nhiên thay đổi không theo quy luật khi lặp lại phép đo nhiều lần",
      "Sai số ngẫu nhiên được giới hạn và định lượng bằng lý thuyết xác suất thống kê và phân bố chuẩn"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Cả 4 ý đều đúng theo định nghĩa phân loại sai số.",
    "source": "Ngân hàng 200 câu (Ch.1 · C19)"
  },
  {
    "id": "m020",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Nguồn sai số nào sau đây thuộc danh mục phân loại sai số trong Slide thầy An?",
    "options": [
      "Sai số khách quan (do điều kiện môi trường bên ngoài)",
      "Sai số chủ quan (do người sử dụng)",
      "Sai số thiết bị (do cấu trúc và mạch đo của dụng cụ không hoàn chỉnh)",
      "Sai số phương pháp (do sự không hoàn thiện của phương pháp đo và biểu thức lý thuyết)"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Đủ 4 nguồn sai số theo Slide thầy An.",
    "source": "Ngân hàng 200 câu (Ch.1 · C20)"
  },
  {
    "id": "m021",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Yếu tố nào sau đây thuộc nhóm đặc tính tĩnh (static characteristics) của cảm biến?",
    "options": [
      "Độ nhạy (Sensitivity)",
      "Độ chính xác (Accuracy)",
      "Tốc độ đáp ứng (Speed of response)",
      "Dải đo (Range / Span)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Tốc độ đáp ứng thuộc đặc tính động học.",
    "source": "Ngân hàng 200 câu (Ch.1 · C21)"
  },
  {
    "id": "m022",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về Dải đo (Range / Span) của cảm biến nhiệt độ IC LM35?",
    "options": [
      "LM35 có dải đo tuyến tính từ -55°C đến +150°C",
      "Dải đo là khoảng giới hạn bởi giá trị cực tiểu và cực đại mà cảm biến được thiết kế để làm việc bình thường",
      "Đầu ra của LM35 là dạng xung số tương thích trực tiếp với cổng SPI",
      "LM35 có thể đo chính xác nhiệt độ lò luyện kim lên tới 1200°C"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "LM35 đo từ -55°C đến +150°C với đầu ra điện áp tương tự 10 mV/°C.",
    "source": "Ngân hàng 200 câu (Ch.1 · C22)"
  },
  {
    "id": "m023",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi đánh giá đặc trưng trở kháng ghép nối giữa cảm biến và mạch xử lý tín hiệu, cặp điều kiện nào sau đây giúp giảm thiểu hiệu ứng tải?",
    "options": [
      "Với cảm biến xuất tín hiệu dòng điện: trở kháng vào mạch sau Z_i nhỏ, trở kháng ra cảm biến Z_o lớn",
      "Với cảm biến xuất tín hiệu điện áp: trở kháng vào mạch sau Z_i rất nhỏ",
      "Với cảm biến xuất tín hiệu dòng điện: trở kháng vào mạch sau Z_i vô cùng lớn",
      "Với cảm biến xuất tín hiệu điện áp: trở kháng vào mạch sau Z_i rất lớn, trở kháng ra cảm biến Z_o nhỏ"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Cảm biến áp cần Z_i lớn, Z_o nhỏ; cảm biến dòng cần Z_i nhỏ, Z_o lớn.",
    "source": "Ngân hàng 200 câu (Ch.1 · C23)"
  },
  {
    "id": "m024",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong bảng các đặc trưng lựa chọn cảm biến (Characteristics to Consider in Sensor Selection), thông số nào thuộc nhóm đặc tính môi trường (Environmental Characteristics)?",
    "options": [
      "Nhiệt độ môi trường (Ambient temperature)",
      "Rung động và sốc cơ học (Vibration, Shock)",
      "Giá thành mua sắm (Acquisition cost)",
      "Độ ẩm (Humidity)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Acquisition cost thuộc nhóm \"Other Characteristics\".",
    "source": "Ngân hàng 200 câu (Ch.1 · C24)"
  },
  {
    "id": "m025",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Độ tuyến tính (Linearity) của cảm biến phản ánh điều gì?",
    "options": [
      "Tỷ số giữa tần số lấy mẫu và tần số tín hiệu",
      "Thời gian cảm biến hồi phục về giá trị ban đầu sau khi ngắt kích thích",
      "Mức độ phù hợp của đường chuẩn thực tế so với một đường thẳng lý tưởng",
      "Thường được đánh giá theo chuẩn đường thẳng độc lập (Independent Linearity) hoặc qua gốc 0 (Zero-Based Linearity)"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "Độ tuyến tính phản ánh mức độ bám sát đường thẳng lý tưởng.",
    "source": "Ngân hàng 200 câu (Ch.1 · C25)"
  },
  {
    "id": "m026",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến nhiệt độ có đường chuẩn tuyến tính cho đầu ra 10 mV/°C. Khi đo ở 0°C, điện áp ra thực tế đo được là 20 mV thay vì 0 mV. Giá trị độ dịch gốc (offset) quy về đầu vào là bao nhiêu?",
    "options": [
      "0.2°C",
      "20°C",
      "200 mV",
      "2°C"
    ],
    "answers": [
      3
    ],
    "explanation": "20 mV / (10 mV/°C) = 2°C.",
    "source": "Ngân hàng 200 câu (Ch.1 · C26)"
  },
  {
    "id": "m027",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến lực có độ nhạy 0.1 V/N. Khi không có lực tác dụng (F = 0 N), điện áp ra đo được là 3 mV. Độ dịch gốc quy về đầu vào của cảm biến là bao nhiêu?",
    "options": [
      "30 mN",
      "0.03 N",
      "0.3 N",
      "3 N"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "0.003 V / 0.1 V/N = 0.03 N = 30 mN.",
    "source": "Ngân hàng 200 câu (Ch.1 · C27)"
  },
  {
    "id": "m028",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một chiết áp tuyến tính có chiều dài dải đo 10 cm và độ phân giải được nhà sản xuất công bố là 0.0001 FS (toàn thang đo). Bước dịch chuyển nhỏ nhất mà cảm biến này phát hiện được là bao nhiêu?",
    "options": [
      "0.01 mm",
      "1 μm",
      "0.1 mm",
      "10 μm"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "10 cm × 0.0001 = 0.001 cm = 0.01 mm = 10 μm.",
    "source": "Ngân hàng 200 câu (Ch.1 · C28)"
  },
  {
    "id": "m029",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một encoder tuyệt đối 12-bit (ví dụ dòng IC AS5045) dùng để đo góc quay 360° (2π rad). Độ phân giải góc của cảm biến này xấp xỉ bao nhiêu?",
    "options": [
      "3.83 × 10⁻⁴ rad",
      "0.0879°",
      "0.022°",
      "1.53 × 10⁻³ rad"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "360°/ 2¹² = 0.0879°; 2π / 4096 = 1.53 × 10⁻³ rad.",
    "source": "Ngân hàng 200 câu (Ch.1 · C29)"
  },
  {
    "id": "m030",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một encoder 14-bit dùng để đo góc quay 360° (2π rad). Độ phân giải góc của encoder này là bao nhiêu?",
    "options": [
      "1.53 × 10⁻³ rad",
      "0.022°",
      "0.088°",
      "3.83 × 10⁻⁴ rad"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "360°/ 2¹⁴ ≈ 0.022°; 2π / 16384 ≈ 3.83 × 10⁻⁴ rad.",
    "source": "Ngân hàng 200 câu (Ch.1 · C30)"
  },
  {
    "id": "m031",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến áp suất có dải đo từ 0 đến 100 kPa, sai số tuyệt đối lớn nhất là ± 1.5 kPa. Nếu đo tại giá trị chuẩn 50 kPa, sai số tương đối và sai số phần trăm toàn thang đo (%FS) là bao nhiêu?",
    "options": [
      "Sai số toàn thang đo là ± 3% FS",
      "Sai số tương đối là ± 3%",
      "Sai số toàn thang đo là ± 1.5% FS",
      "Sai số tương đối là ± 1.5%"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Error% = 1.5/50 × 100% = ± 3%; FS% = 1.5/100 × 100% = ± 1.5% FS.",
    "source": "Ngân hàng 200 câu (Ch.1 · C31)"
  },
  {
    "id": "m032",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến có đường chuẩn y = 2x² + 3x + 1 (với x là đầu vào, y là đầu ra). Độ nhạy của cảm biến tại điểm làm việc x = 2 là bao nhiêu?",
    "options": [
      "8",
      "14",
      "11",
      "15"
    ],
    "answers": [
      2
    ],
    "explanation": "S(x) = y'(x) = 4x + 3 ⇒ S(2) = 4(2) + 3 = 11.",
    "source": "Ngân hàng 200 câu (Ch.1 · C32)"
  },
  {
    "id": "m033",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến có đường chuẩn tuyến tính đi qua hai điểm (x₁ = 10, y₁ = 2.5 V) và (x₂ = 50, y₂ = 10.5 V). Độ nhạy S của cảm biến này là bao nhiêu?",
    "options": [
      "0.25 V/đơn vị",
      "5 đơn vị/V",
      "0.2 V/đơn vị",
      "200 mV/đơn vị"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "S = (10.5 - 2.5)/(50 - 10) = 8/40 = 0.2 V/đơn vị = 200 mV/đơn vị.",
    "source": "Ngân hàng 200 câu (Ch.1 · C33)"
  },
  {
    "id": "m034",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi dùng nhiệt kế thủy ngân hoặc nhiệt kế có khối lượng nhiệt lớn để đo nhiệt độ của một linh kiện điện tử rất nhỏ đang nóng, nhiệt độ đo được thấp hơn nhiệt độ thực trước khi đo. Hiện tượng này minh họa cho khái niệm nào?",
    "options": [
      "Độ phân giải của nhiệt kế",
      "Cảm biến làm trích xuất năng lượng làm biến đổi đại lượng cần đo",
      "Hiện tượng chồng phổ (Aliasing)",
      "Hiệu ứng tải (Loading effect)"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Nhiệt kế hút nhiệt làm nguội đối tượng đo là ví dụ kinh điển của hiệu ứng tải.",
    "source": "Ngân hàng 200 câu (Ch.1 · C34)"
  },
  {
    "id": "m035",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Lý do nào khiến cảm biến tiếp xúc cơ khí (như công tắc hành trình cơ khí) thường được thay thế bằng cảm biến không tiếp xúc (như cảm biến Hall, quang) trong hệ thống hiện đại?",
    "options": [
      "Cảm biến không tiếp xúc giúp giảm lực cản và mài mòn cơ học lên đối tượng đo",
      "Cảm biến tiếp xúc luôn có độ phân giải vô hạn",
      "Tiếp điểm cơ khí bị mòn theo thời gian làm việc",
      "Tiếp điểm cơ khí có thể phát sinh hồ quang điện khi đóng ngắt, tự biến thành nguồn nhiễu"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Cảm biến tiếp xúc mòn cơ học, sinh hồ quang gây nhiễu và cản trở chuyển động.",
    "source": "Ngân hàng 200 câu (Ch.1 · C35)"
  },
  {
    "id": "m036",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Một cảm biến gia tốc được mô hình hóa dưới dạng hệ thống bậc 2 với phương trình a₂y'' + a₁y' + a₀y = x. Thành phần nào trong cấu tạo cơ khí của gia tốc kế tạo nên các hệ số của phương trình này?",
    "options": [
      "Khối lượng quán tính (Seismic mass)",
      "Lò xo đàn hồi (Spring)",
      "Bộ giải mã mã Gray",
      "Bộ giảm chấn (Damper)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Gia tốc kế cơ khí mô hình hóa bằng hệ khối lượng - lò xo - giảm chấn bậc 2.",
    "source": "Ngân hàng 200 câu (Ch.1 · C36)"
  },
  {
    "id": "m037",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong hệ thống cơ điện tử, khối xử lý tín hiệu đầu vào (Input Signal Conditioning) nằm ở vị trí nào trong chuỗi truyền tín hiệu?",
    "options": [
      "Nằm giữa cơ cấu chấp hành và đối tượng cơ khí",
      "Nằm ngay trước khối Điều khiển số (Digital Control Architectures / Vi điều khiển / PLC)",
      "Nằm ngay sau khối Cảm biến (Sensors)",
      "Nằm sau cơ cấu chấp hành (Actuators)"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Nằm giữa Sensors và Digital Control Architectures.",
    "source": "Ngân hàng 200 câu (Ch.1 · C37)"
  },
  {
    "id": "m038",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một tốc độ quay được đo bằng 1800 RPM (vòng/phút). Theo công thức chuyển đổi trong bài giảng (Hz = RPM/60), tần số quay tương ứng là bao nhiêu?",
    "options": [
      "60 Hz",
      "30 Hz",
      "108 000 Hz",
      "1800 Hz"
    ],
    "answers": [
      1
    ],
    "explanation": "1800 / 60 = 30 Hz.",
    "source": "Ngân hàng 200 câu (Ch.1 · C38)"
  },
  {
    "id": "m039",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng khi đánh giá một cảm biến mới dựa trên datasheet của nhà sản xuất?",
    "options": [
      "Không cần hiệu chuẩn cảm biến nếu đã đọc datasheet",
      "Cần kiểm tra độ tuyến tính, độ trễ và dải tần làm việc",
      "Cần kiểm tra thông số dải đo và giới hạn quá tải (Over-load capacity)",
      "Cần kiểm tra độ ổn định dài hạn (Stability) và điều kiện môi trường làm việc"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Cảm biến vẫn cần hiệu chuẩn và kiểm tra thực tế.",
    "source": "Ngân hàng 200 câu (Ch.1 · C39)"
  },
  {
    "id": "m040",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong các đại lượng sau, đại lượng nào phản ánh khả năng cảm biến chống chịu được môi trường đo và sự thay đổi không mong muốn của nhiễu?",
    "options": [
      "Độ chọn lọc (Selectivity) — khả năng chỉ nhạy với đại lượng cần đo mà ít nhạy với đại lượng nhiễu ngang",
      "Độ tin cậy (Reliability) và tuổi thọ hoạt động (Operating life)",
      "Chỉ số 1 LSB của bộ vi điều khiển",
      "Khả năng bảo vệ quá tải (Overload protection)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "1 LSB là thông số của ADC.",
    "source": "Ngân hàng 200 câu (Ch.1 · C40)"
  },
  {
    "id": "m041",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Tín hiệu thô trực tiếp từ cảm biến thường cần qua mạch xử lý tín hiệu trước khi đưa vào vi điều khiển vì lý do nào sau đây?",
    "options": [
      "Tín hiệu cảm biến thường có biên độ rất nhỏ (cỡ μV hoặc mV), cần khuếch đại",
      "Cần phối hợp trở kháng để bảo vệ cảm biến khỏi bị tải (giảm hiệu ứng tải)",
      "Cần nâng tỷ lệ tín hiệu trên tạp âm (S/N) và lọc nhiễu",
      "Cần chuyển mức điện áp và chuẩn hóa để tương thích với đầu vào ADC"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Cả 4 đều là mục đích xử lý tín hiệu sau cảm biến.",
    "source": "Ngân hàng 200 câu (Ch.2 · C41)"
  },
  {
    "id": "m042",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Theo Slide thầy An, 5 kỹ thuật cơ bản để giảm sai số của cảm biến và hệ thống xử lý tín hiệu gồm kỹ thuật nào?",
    "options": [
      "Kỹ thuật bù (Compensation) và Kỹ thuật phản hồi (Feedback)",
      "Kỹ thuật chỉnh sửa tín hiệu (Correction)",
      "Kỹ thuật lọc/che chắn (Filtering) và Kỹ thuật điều chế (Modulation)",
      "Kỹ thuật phóng đại điện áp nguồn vô hạn"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "5 kỹ thuật: Compensation, Feedback, Filtering, Modulation, Correction.",
    "source": "Ngân hàng 200 câu (Ch.2 · C42)"
  },
  {
    "id": "m043",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về Kỹ thuật bù (Compensation) trong xử lý tín hiệu?",
    "options": [
      "Chỉ có thể áp dụng cho cảm biến áp suất, không áp dụng được cho mạch cầu strain gauge",
      "Đưa thêm tín hiệu bù y_c = Sx_i để triệt tiêu sai số do tín hiệu nhiễu ngang x_i gây ra ở đầu ra",
      "Nếu hai nhánh cảm biến có cùng độ nhạy với nhiễu ngang và chịu cùng mức nhiễu ngang thì sai số do nhiễu ngang triệt tiêu bằng 0",
      "Có thể thực hiện bằng cấu hình cân bằng (balanced configuration) dùng hai cảm biến giống nhau mắc vi sai"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Kỹ thuật bù áp dụng rất rộng rãi, đặc biệt trong mạch cầu strain gauge.",
    "source": "Ngân hàng 200 câu (Ch.2 · C43)"
  },
  {
    "id": "m044",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong Kỹ thuật lọc và che chắn (Filtering / Shielding), biện pháp nào sau đây dùng để chống nhiễu cảm ứng điện từ và điện dung?",
    "options": [
      "Dùng vật liệu có độ từ thẩm cao làm lá chắn từ",
      "Dùng dây dẫn thật dài và tách xa nhau ra để giảm cảm ứng từ",
      "Nối đất lớp vỏ bọc kim loại (shield) quanh cảm biến và dây dẫn để thoát dòng nhiễu cảm ứng điện dung xuống đất",
      "Xoắn đôi dây dẫn (twisted pair) hoặc đặt dây đi sát nhau để giảm thiểu diện tích vòng lặp thu từ thông biến thiên"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Xoắn dây đôi làm giảm diện tích vòng lặp; tách xa dây sẽ làm tăng nhiễu cảm ứng từ.",
    "source": "Ngân hàng 200 câu (Ch.2 · C44)"
  },
  {
    "id": "m045",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Ưu điểm chính của Kỹ thuật điều chế (Modulation) (ví dụ cấp nguồn xoay chiều AC cho cầu đo hoặc dùng chopper amplifier) là gì?",
    "options": [
      "Loại bỏ được sai số dịch điểm không (offset) và nhiễu tần số thấp 1/f của bộ khuếch đại DC",
      "Chuyển tín hiệu đo biến thiên chậm sang dải tần cao của sóng mang",
      "Làm tăng tốc độ mài mòn tiếp điểm cơ khí",
      "Không cần bộ giải điều chế ở đầu ra vẫn thu được trực tiếp tín hiệu DC"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Điều chế dịch phổ lên tần số sóng mang để tránh offset/nhiễu 1/f, nhưng cần giải điều chế ở đầu ra.",
    "source": "Ngân hàng 200 câu (Ch.2 · C45)"
  },
  {
    "id": "m046",
    "chapter": "c3",
    "hasCalc": false,
    "trap": true,
    "prompt": "Trong Kỹ thuật phản hồi (Feedback) áp dụng cho hệ thống cảm biến (với hệ số truyền đạt thuận S và khâu phản hồi k), điều kiện nào giúp giảm hiệu quả sai số và phi tuyến của phần tử thuận S?",
    "options": [
      "Khâu phản hồi k phải rất ổn định và tuyến tính",
      "Hệ số truyền đạt đường thuận S càng nhỏ hơn 1 càng tốt",
      "Khi |kS| ≫ 1, hàm truyền đạt toàn hệ thống xấp xỉ 1/k, ít phụ thuộc vào biến thiên của S",
      "Hệ số truyền đạt đường thuận S phải rất lớn (|kS| ≫ 1)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Cần S lớn (|kS| ≫ 1) và k ổn định tuyến tính để hàm truyền đạt toàn hệ xấp xỉ 1/k.",
    "source": "Ngân hàng 200 câu (Ch.2 · C46)"
  },
  {
    "id": "m047",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Một Op-Amp được mô hình hóa lý tưởng khi phân tích mạch có phản hồi âm dựa trên giả thiết nào sau đây?",
    "options": [
      "Hệ số khuếch đại vòng hở vô cùng lớn (A_v = ∞)",
      "Dòng điện đi vào hai chân đảo và không đảo rất lớn",
      "Trở kháng vào vô cùng lớn (R_in = ∞)",
      "Trở kháng ra bằng không (R_out = 0)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Dòng điện vào hai ngõ vào Op-Amp lý tưởng bằng 0.",
    "source": "Ngân hàng 200 câu (Ch.2 · C47)"
  },
  {
    "id": "m048",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Hai quy tắc vàng khi phân tích mạch Op-Amp làm việc ở chế độ tuyến tính (có phản hồi âm, chưa bão hòa) là gì?",
    "options": [
      "Điện thế tại hai lối vào đảo và không đảo bằng nhau (V_+ = V_-)",
      "Điện áp đầu ra luôn bằng điện áp nguồn +V_CC",
      "V_+ + V_- = 0 trong mọi trường hợp",
      "Dòng điện đi vào hai lối vào của Op-Amp bằng 0 (I_+ = I_- = 0)"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Hai quy tắc vàng: V_+ = V_- và I_+ = I_- = 0.",
    "source": "Ngân hàng 200 câu (Ch.2 · C48)"
  },
  {
    "id": "m049",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về đặc tính vào – ra của Op-Amp vòng hở (không có hồi tiếp)?",
    "options": [
      "Khi V_+ > V_- vượt ngưỡng tuyến tính, đầu ra bị bão hòa ở +V_s (gần +V_CC)",
      "Khi dùng hồi tiếp âm (vòng kín), băng thông của bộ khuếch đại được mở rộng so với vòng hở",
      "Hệ số khuếch đại vòng hở của Op-Amp không phụ thuộc vào tần số tín hiệu",
      "Do hệ số khuếch đại vòng hở rất lớn, phạm vi tuyến tính của (V_+ - V_-) rất hẹp (chỉ cỡ μV đến mV)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Độ lợi vòng hở của Op-Amp giảm khi tần số tăng.",
    "source": "Ngân hàng 200 câu (Ch.2 · C49)"
  },
  {
    "id": "m050",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong các IC Op-Amp sau, IC nào được nêu trong tài liệu bài giảng me4511?",
    "options": [
      "LM324, OP-07A",
      "ATmega328, PIC16F887",
      "TL072, TL082",
      "LM741, LF411"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "ATmega328 và PIC16F887 là vi điều khiển.",
    "source": "Ngân hàng 200 câu (Ch.2 · C50)"
  },
  {
    "id": "m051",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đặc điểm nào sau đây đúng với Mạch lặp điện áp (Voltage Follower / Buffer) dùng Op-Amp?",
    "options": [
      "Dùng để phối hợp trở kháng, ngăn chặn hiệu ứng tải giữa cảm biến và mạch đo phía sau",
      "Có trở kháng vào rất lớn (Z_in ≈ ∞) và trở kháng ra rất nhỏ (Z_out ≈ 0)",
      "Gây đảo pha tín hiệu đầu ra 180° so với đầu vào",
      "Hệ số khuếch đại điện áp bằng +1 (V_out = V_in)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Mạch lặp điện áp không đảo pha (A_v = +1).",
    "source": "Ngân hàng 200 câu (Ch.2 · C51)"
  },
  {
    "id": "m052",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Vì sao Bộ khuếch đại đo lường (Instrumentation Amplifier — IA) được ưu tiên dùng để khuếch đại tín hiệu từ mạch cầu Wheatstone thay cho mạch vi sai 1 Op-Amp thông thường?",
    "options": [
      "Có trở kháng vào rất cao ở cả hai ngõ vào vi sai nên không gây hiệu ứng tải lên mạch cầu",
      "Có hệ số triệt tín hiệu đồng pha (CMRR) rất cao",
      "Có thể điều chỉnh hệ số khuếch đại dễ dàng chỉ bằng một điện trở ngoài duy nhất",
      "Có trở kháng vào rất thấp để tiêu thụ dòng lớn từ mạch cầu"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "IA có trở kháng vào cực lớn, CMRR cao và chỉnh lợi bằng 1 điện trở.",
    "source": "Ngân hàng 200 câu (Ch.2 · C52)"
  },
  {
    "id": "m053",
    "chapter": "c3",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về Hệ số triệt tín hiệu đồng pha (CMRR)?",
    "options": [
      "A_d là hệ số khuếch đại vi sai, A_c là hệ số khuếch đại đồng pha",
      "CMRR lý tưởng của một bộ khuếch đại vi sai là 0 dB",
      "CMRR càng lớn thì mạch khuếch đại càng khử nhiễu đồng pha tốt",
      "Được tính theo công thức CMRR (dB) = 20log₁₀(A_d/A_c)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "CMRR lý tưởng tiến tới ∞ dB.",
    "source": "Ngân hàng 200 câu (Ch.2 · C53)"
  },
  {
    "id": "m054",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Quá trình số hóa tín hiệu tương tự (ADC) gồm bước cơ bản nào?",
    "options": [
      "Điều chế sóng mang tần số cao",
      "Mã hóa thành các bit nhị phân (Encoding)",
      "Lấy mẫu và giữ mẫu (Sample & Hold)",
      "Lượng tử hóa (Quantization)"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Số hóa ADC gồm lấy mẫu & giữ mẫu, lượng tử hóa và mã hóa bit.",
    "source": "Ngân hàng 200 câu (Ch.2 · C54)"
  },
  {
    "id": "m055",
    "chapter": "c4",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về Định lý lấy mẫu Nyquist và hiện tượng chồng phổ (aliasing)?",
    "options": [
      "Nếu lấy mẫu với tần số thấp hơn 2f_max sẽ xảy ra hiện tượng chồng phổ làm biến dạng tín hiệu tái tạo",
      "Tần số lấy mẫu chỉ cần bằng 0.5 f_max là đủ để tái tạo chính xác tín hiệu",
      "Tần số lấy mẫu f_s phải lớn hơn hoặc bằng ít nhất 2 lần tần số thành phần cao nhất có trong tín hiệu (f_s ≥ 2f_max)",
      "Tăng tốc độ lấy mẫu và tăng độ phân giải (số bit) đều giúp tín hiệu số bám sát tín hiệu tương tự ban đầu hơn"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Theo Nyquist, f_s ≥ 2f_max.",
    "source": "Ngân hàng 200 câu (Ch.2 · C55)"
  },
  {
    "id": "m056",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Vai trò của mạch Trích mẫu và Giữ mẫu (Sample & Hold — S/H) ở đầu vào ADC là gì?",
    "options": [
      "Ngăn ngừa sai số biên độ khi tín hiệu vào biến thiên nhanh trong khoảng thời gian mở cửa (aperture time)",
      "Khuếch đại tín hiệu lên mức hàng nghìn Volt",
      "Thực hiện trực tiếp phép chia độ phân giải 2ⁿ",
      "Giữ điện áp đầu vào ổn định trên tụ điện trong suốt thời gian ADC thực hiện chuyển đổi"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "S/H giữ điện áp ổn định trên tụ suốt quá trình chuyển đổi, tránh sai số do thời gian mở cửa.",
    "source": "Ngân hàng 200 câu (Ch.2 · C56)"
  },
  {
    "id": "m057",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về Sai số lượng tử hóa trong bộ biến đổi ADC?",
    "options": [
      "Thể hiện giống như một nguồn nhiễu nền cộng vào tín hiệu số",
      "Có thể thu nhỏ bằng cách tăng số bit độ phân giải n của ADC",
      "Có thể triệt tiêu hoàn toàn về 0 ngay cả với ADC 4-bit",
      "Xuất hiện do làm tròn biên độ liên tục về một trong 2ⁿ mức rời rạc hữu hạn"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Sai số lượng tử hóa không thể triệt tiêu hoàn toàn về 0 với số bit hữu hạn.",
    "source": "Ngân hàng 200 câu (Ch.2 · C57)"
  },
  {
    "id": "m058",
    "chapter": "c4",
    "hasCalc": false,
    "trap": true,
    "prompt": "Khi so sánh 4 kiến trúc ADC cơ bản trong tài liệu me4511, nhận định nào sau đây chính xác?",
    "options": [
      "Flash ADC (song song) có tốc độ biến đổi rất nhanh nhưng giá thành cao và công suất tiêu thụ lớn",
      "Delta-Sigma (ΔΣ) ADC có độ phân giải rất cao (12 - 24 bit) nhưng tốc độ biến đổi chậm",
      "SAR ADC (xấp xỉ liên tiếp) có tốc độ trung bình–nhanh, giá thành thấp, độ phân giải phổ biến 8 - 16 bit",
      "Dual Slope ADC (hai sườn xung) có tốc độ nhanh nhất trong cả 4 loại"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Dual Slope có tốc độ chậm, không phải nhanh nhất.",
    "source": "Ngân hàng 200 câu (Ch.2 · C58)"
  },
  {
    "id": "m059",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một bộ Flash ADC có độ phân giải n = 8 bit cần sử dụng bao nhiêu bộ so sánh (comparator)?",
    "options": [
      "256 bộ so sánh (2⁸)",
      "255 bộ so sánh (2⁸ - 1)",
      "16 bộ so sánh",
      "8 bộ so sánh"
    ],
    "answers": [
      1
    ],
    "explanation": "Flash ADC n-bit cần 2ⁿ - 1 = 255 bộ so sánh.",
    "source": "Ngân hàng 200 câu (Ch.2 · C59)"
  },
  {
    "id": "m060",
    "chapter": "c4",
    "hasCalc": false,
    "trap": true,
    "prompt": "Hoạt động của bộ ADC xấp xỉ liên tiếp (SAR) gồm đặc điểm nào sau đây?",
    "options": [
      "Thực hiện phép thử tìm kiếm nhị phân bắt đầu từ bit có trọng số lớn nhất (MSB) xuống bit thấp nhất (LSB)",
      "Sử dụng một bộ DAC nội trong vòng phản hồi kết hợp bộ so sánh và thanh ghi SAR",
      "Một bộ SAR ADC n-bit cần n bước so sánh để hoàn tất một lần chuyển đổi",
      "Không cần mạch Sample & Hold (S/H) ở đầu vào ngay cả khi tín hiệu biến thiên"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "SAR ADC cần S/H ở đầu vào nếu tín hiệu biến thiên.",
    "source": "Ngân hàng 200 câu (Ch.2 · C60)"
  },
  {
    "id": "m061",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Những IC ADC nào sau đây thuộc loại Flash ADC hoặc Delta-Sigma ADC theo bảng tổng hợp trong me4511?",
    "options": [
      "AD7710 là Delta-Sigma ADC 24-bit",
      "ADS7805 và AD7621 là SAR ADC",
      "AD7710 có tốc độ lấy mẫu nhanh nhất lên tới 1500 MSPS",
      "MAX108 và AD9410 là Flash ADC"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "AD7710 là Delta-Sigma ADC và MAX108/AD9410 là Flash ADC; ADS7805 và AD7621 thuộc loại SAR ADC nên không nằm trong nhóm đề hỏi.",
    "source": "Ngân hàng 200 câu (Ch.2 · C61)"
  },
  {
    "id": "m062",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Những tham số nào sau đây là tham số quan trọng cần quan tâm khi chọn một bộ ADC?",
    "options": [
      "Độ phân giải (số bit đầu ra)",
      "Dải điện áp tương tự đầu vào cho phép và sai số biến đổi",
      "Hệ số Poisson ν của vật liệu",
      "Thời gian biến đổi (conversion time) / tốc độ lấy mẫu"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Hệ số Poisson ν là của vật liệu strain gauge.",
    "source": "Ngân hàng 200 câu (Ch.2 · C62)"
  },
  {
    "id": "m063",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cho mạch khuếch đại đảo dùng Op-Amp lý tưởng với R₁ = 2 kΩ (nối với V_in) và điện trở hồi tiếp R₂ = 20 kΩ. Nếu V_in = 0.5 V, điện áp đầu ra V_out và trở kháng vào Z_in của mạch là bao nhiêu?",
    "options": [
      "Z_in = ∞",
      "V_out = -5 V",
      "V_out = +5 V",
      "Z_in = 2 kΩ"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "V_out = -(20/2) × 0.5 = -5 V; mạch đảo có Z_in = R₁ = 2 kΩ.",
    "source": "Ngân hàng 200 câu (Ch.2 · C63)"
  },
  {
    "id": "m064",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cho mạch khuếch đại không đảo dùng Op-Amp lý tưởng với R₁ = 10 kΩ (nối đất) và điện trở hồi tiếp R₂ = 40 kΩ. Nếu V_in = 1 V, giá trị điện áp ra V_out và độ lợi điện áp A_v là bao nhiêu?",
    "options": [
      "V_out = -4 V",
      "A_v = 4",
      "A_v = 5",
      "V_out = 5 V"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "A_v = 1 + 40/10 = 5 ⇒ V_out = 5 V.",
    "source": "Ngân hàng 200 câu (Ch.2 · C64)"
  },
  {
    "id": "m065",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cho mạch cộng đảo có 3 ngõ vào V₁ = 1 V, V₂ = 2 V, V₃ = 0.5 V đi qua các điện trở bằng nhau R₁ = R₂ = R₃ = 10 kΩ, điện trở hồi tiếp R_f = 20 kΩ. Điện áp đầu ra V_out bằng bao nhiêu?",
    "options": [
      "-7 V",
      "-3.5 V",
      "-1.75 V",
      "+7 V"
    ],
    "answers": [
      0
    ],
    "explanation": "V_out = -(20/10)(1 + 2 + 0.5) = -2 × 3.5 = -7 V.",
    "source": "Ngân hàng 200 câu (Ch.2 · C65)"
  },
  {
    "id": "m066",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cho mạch khuếch đại vi sai cân bằng với R₁ = R₃ = 10 kΩ và R₂ = R₄ = 100 kΩ. Nếu hai điện áp đầu vào là V₁ = 2.50 V và V₂ = 2.55 V, điện áp đầu ra V_out là bao nhiêu?",
    "options": [
      "5 V",
      "0.5 V",
      "500 mV",
      "-0.5 V"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "V_out = (100/10)(2.55 - 2.50) = 10 × 0.05 = 0.5 V = 500 mV.",
    "source": "Ngân hàng 200 câu (Ch.2 · C66)"
  },
  {
    "id": "m067",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một bộ khuếch đại vi sai có hệ số khuếch đại vi sai A_d = 1000 và hệ số khuếch đại đồng pha A_c = 0.1. Chỉ số CMRR của bộ khuếch đại này bằng bao nhiêu?",
    "options": [
      "60 dB",
      "10 000 (tỷ số tuyến tính)",
      "40 dB",
      "80 dB"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "A_d/A_c = 1000/0.1 = 10 000; CMRR = 20log₁₀(10 000) = 80 dB.",
    "source": "Ngân hàng 200 câu (Ch.2 · C67)"
  },
  {
    "id": "m068",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một bộ khuếch đại đo lường có CMRR = 100 dB và hệ số khuếch đại vi sai A_d = 100. Hệ số khuếch đại đồng pha A_c của nó là bao nhiêu?",
    "options": [
      "10⁻³",
      "0.001",
      "10⁻⁵",
      "0.1"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "100 dB ⇒ A_d/A_c = 10⁵ ⇒ A_c = 100/10⁵ = 10⁻³ = 0.001.",
    "source": "Ngân hàng 200 câu (Ch.2 · C68)"
  },
  {
    "id": "m069",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một tín hiệu âm thanh từ micro có băng thông (tần số cao nhất) là 10 kHz. Theo tiêu chuẩn lấy mẫu Nyquist, tần số lấy mẫu tối thiểu và chu kỳ lấy mẫu tối đa tương ứng là bao nhiêu?",
    "options": [
      "Chu kỳ lấy mẫu tối đa T_s = 50 μs",
      "Chu kỳ lấy mẫu tối đa T_s = 100 μs",
      "Tần số lấy mẫu tối thiểu f_s = 10 kHz",
      "Tần số lấy mẫu tối thiểu f_s = 20 kHz"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "f_s ≥ 2 × 10 = 20 kHz; T_s = 1/20 000 = 50 μs.",
    "source": "Ngân hàng 200 câu (Ch.2 · C69)"
  },
  {
    "id": "m070",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một ADC 10-bit có điện áp tham chiếu V_REF = 2.048 V (dải đo 0 đến 2.048 V). Giá trị điện áp ứng với 1 LSB (theo công thức V_REF/2ⁿ) là bao nhiêu?",
    "options": [
      "1 mV",
      "20 mV",
      "2 mV",
      "0.002 V"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "2.048 / 1024 = 0.002 V = 2 mV.",
    "source": "Ngân hàng 200 câu (Ch.2 · C70)"
  },
  {
    "id": "m071",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một ADC 12-bit có dải điện áp đầu vào từ -5 V đến +5 V. Sử dụng quy ước chia đều 2ⁿ mức, độ phân giải điện áp nhỏ nhất phát hiện được xấp xỉ bao nhiêu?",
    "options": [
      "2.44 mV",
      "4.88 mV",
      "0.244 mV",
      "1.22 mV"
    ],
    "answers": [
      0
    ],
    "explanation": "10 V / 2¹² = 10/4096 ≈ 2.44 mV.",
    "source": "Ngân hàng 200 câu (Ch.2 · C71)"
  },
  {
    "id": "m072",
    "chapter": "c4",
    "hasCalc": true,
    "trap": true,
    "prompt": "Một ADC 8-bit làm việc trong dải 0 V đến 5 V. Áp dụng quy ước Trường hợp 1 (q = (V_max-V_min)/(2ⁿ)), bước lượng tử hóa q và sai số lượng tử hóa lớn nhất Δ V_qmax bằng bao nhiêu?",
    "options": [
      "Δ V_qmax = ± 9.8 mV",
      "Δ V_qmax = -19.53 mV",
      "q = 19.61 mV",
      "q = 19.53 mV"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "q = 5 / 256 = 19.53 mV, Δ V_qmax = -q = -19.53 mV.",
    "source": "Ngân hàng 200 câu (Ch.2 · C72)"
  },
  {
    "id": "m073",
    "chapter": "c4",
    "hasCalc": true,
    "trap": true,
    "prompt": "Một ADC 3-bit có dải đo 0 V đến 7 V. Nếu áp dụng quy ước Trường hợp 2 (q = (V_max-V_min)/(2ⁿ - 1)), bước lượng tử hóa q và sai số lượng tử hóa lớn nhất Δ V_qmax bằng bao nhiêu?",
    "options": [
      "Δ V_qmax = ± 0.5 V",
      "q = 0.875 V",
      "Δ V_qmax = -1 V",
      "q = 1 V"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "q = 7 / (2³ - 1) = 7/7 = 1 V, Δ V_qmax = ± q/2 = ± 0.5 V.",
    "source": "Ngân hàng 200 câu (Ch.2 · C73)"
  },
  {
    "id": "m074",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến nhiệt độ đo dải 0°C đến 100°C xuất ra điện áp tuyến tính từ 0 V đến 5 V, nối vào ADC 10-bit (0 - 5 V). Khi mã số nguyên đọc được từ ADC là PW = 511, nhiệt độ đo được xấp xỉ bao nhiêu?",
    "options": [
      "50°C",
      "2.5 V ở đầu vào ADC",
      "25°C",
      "75°C"
    ],
    "answers": [
      0
    ],
    "explanation": "T = 100 × (511/1023) ≈ 50°C (ý B là giá trị điện áp đầu vào ADC, không phải nhiệt độ).",
    "source": "Ngân hàng 200 câu (Ch.2 · C74)"
  },
  {
    "id": "m075",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Khi số hóa một tín hiệu sin băng thông 10 kHz bằng ADC 10-bit (N = 1024 trạng thái) mà không sử dụng mạch Sample & Hold (S/H), thời gian mở cửa tối đa cho phép Δ T_a = (2)/(N ω) xấp xỉ bằng bao nhiêu?",
    "options": [
      "Rất nhỏ so với chu kỳ lấy mẫu 50 μs",
      "50 μs",
      "3.2 ms",
      "31.1 ns (xấp xỉ 32 ns)"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Δ T_a = (2)/(1024 × 2π × 10 000) ≈ 3.11 × 10⁻⁸ s ≈ 31.1 ns ≪ 50 μs.",
    "source": "Ngân hàng 200 câu (Ch.2 · C75)"
  },
  {
    "id": "m076",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Để giảm thiểu nhiễu nguồn 1/f và độ trôi điện áp offset (drift) khi khuếch đại tín hiệu DC rất nhỏ từ cảm biến, mạch nào sau đây được dùng trong giáo trình Sensors and Signal Conditioning?",
    "options": [
      "Mắc nối tiếp thêm một điện trở 10 Ω xuống đất ở đầu ra",
      "Bộ khuếch đại Chopper (Chopper amplifier) dùng chuyển mạch đóng cắt AC, khuếch đại AC rồi giải điều chế đồng bộ",
      "Bộ khuếch đại tự chỉnh không (Autozero amplifier) dùng tụ S/H trừ lặp lại điện áp offset",
      "Bộ khuếch đại vòng hở không có hồi tiếp"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Chopper và Autozero dùng để triệt tiêu offset và drift ở tần số thấp.",
    "source": "Ngân hàng 200 câu (Ch.2 · C76)"
  },
  {
    "id": "m077",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cho mạch khuếch đại đảo có độ lợi mong muốn G = -200 sử dụng Op-Amp có hệ số khuếch đại vòng hở hữu hạn A_d0 = 10⁶. Nếu đầu vào là 50 mV, nhận xét nào sau đây đúng về đầu ra thực tế?",
    "options": [
      "Đầu ra thực tế bằng -20 V",
      "Sai số độ lợi tăng lên khi A_d0 càng lớn",
      "Đầu ra thực tế có độ lớn nhỏ hơn 10 V một chút (khoảng -9.998 V) do A_d0 hữu hạn",
      "Đầu ra lý tưởng là -10 V"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "Với A_d0 hữu hạn, độ lợi thực tế hơi nhỏ hơn độ lớn lý tưởng (-199.96 ⇒ -9.998 V).",
    "source": "Ngân hàng 200 câu (Ch.2 · C77)"
  },
  {
    "id": "m078",
    "chapter": "c3",
    "hasCalc": false,
    "trap": true,
    "prompt": "Với một Op-Amp có băng thông giới hạn (hệ số khuếch đại vòng hở giảm dần khi tần số tăng), điều gì xảy ra khi ta thiết kế mạch khuếch đại vòng kín với hệ số khuếch đại k càng lớn?",
    "options": [
      "Tín hiệu tần số cao dễ bị suy giảm biên độ",
      "Tích giữa độ lợi và băng thông (Gain-Bandwidth Product) bị giới hạn bởi đặc tính Op-Amp",
      "Băng thông tăng lên tỷ lệ thuận với k",
      "Băng thông làm việc hiệu dụng (f_e) của mạch càng bị thu hẹp lại"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Độ lợi vòng kín càng lớn thì băng thông hiệu dụng càng hẹp.",
    "source": "Ngân hàng 200 câu (Ch.2 · C78)"
  },
  {
    "id": "m079",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi ghép nối cảm biến với bộ ADC của vi điều khiển (như ATmega328 hoặc PIC16F887), lưu ý nào sau đây cần thực hiện?",
    "options": [
      "Dùng mạch lọc thông thấp chống chồng phổ (anti-aliasing filter) trước khi lấy mẫu nếu tín hiệu có nhiễu tần số cao",
      "Đảm bảo trở kháng nguồn cấp vào chân ADC đủ nhỏ để tụ S/H nội của ADC nạp kịp trong thời gian lấy mẫu",
      "Cấp trực tiếp điện áp âm -12 V vào chân ADC của vi điều khiển 5V",
      "Đảm bảo dải điện áp đầu ra của mạch xử lý nằm trong dải điện áp đầu vào cho phép của ADC (0 đến V_REF)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Cấp trực tiếp -12 V sẽ làm hỏng chân ADC vi điều khiển 5V.",
    "source": "Ngân hàng 200 câu (Ch.2 · C79)"
  },
  {
    "id": "m080",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Kỹ thuật chỉnh sửa tín hiệu (Correction) dựa trên nguyên lý nào sau đây?",
    "options": [
      "Thực hiện các phép đo phụ thêm (đo điểm nối đất 0, đo nguồn chuẩn tham chiếu) để tính toán và hiệu chỉnh sai số tỷ lệ và độ dịch không",
      "Sử dụng phương pháp hoán đổi cặp cảm biến (matching) hoặc đảo chiều (flipping)",
      "Chỉ lọc thông thấp bằng tụ điện thụ động",
      "Luôn yêu cầu thay đổi cấu tạo vật lý bên trong lõi cảm biến"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Kỹ thuật Correction đo thêm điểm chuẩn/nối đất hoặc hoán đổi/đảo chiều để hiệu chỉnh sai số.",
    "source": "Ngân hàng 200 câu (Ch.2 · C80)"
  },
  {
    "id": "m081",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về Biến trở con chạy (Potentiometer) khi dùng làm cảm biến đo vị trí?",
    "options": [
      "Khi nối với mạch đo có trở kháng vào hữu hạn sẽ xuất hiện hiệu ứng tải làm đặc tuyến đầu ra bị cong (phi tuyến)",
      "Không bao giờ bị mài mòn cơ học vì hoạt động theo nguyên lý không tiếp xúc",
      "Là cảm biến điện trở bậc 0, đo được cả dịch chuyển thẳng và góc quay",
      "Có thể kết hợp với lò xo để đo gián tiếp lực tác dụng"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Biến trở con chạy có tiếp xúc trượt cơ khí nên vẫn bị mài mòn theo số chu kỳ.",
    "source": "Ngân hàng 200 câu (Ch.3 · C81)"
  },
  {
    "id": "m082",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Giải pháp nào sau đây giúp khắc phục hiệu ứng tải hoặc sai số nguồn của biến trở con chạy?",
    "options": [
      "Thay thế dây quấn bằng vật liệu màng dẫn (film) để cải thiện độ phân giải và độ bền",
      "Giảm điện trở vào của vôn kế đo xuống càng gần 0 Ω càng tốt",
      "Đặt một mạch đệm lặp điện áp (Op-Amp Buffer) ngay sau chân giữa (con chạy) của biến trở",
      "Sử dụng phương pháp đo tỷ lệ (ratiometric) bằng cách lấy chính nguồn cấp biến trở làm điện áp tham chiếu V_REF cho ADC"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "Op-Amp Buffer khắc phục hiệu ứng tải, còn đo tỷ lệ (ratiometric) khử sai số dao động nguồn; dùng màng dẫn chỉ cải thiện độ phân giải/độ bền chứ không khắc phục hiệu ứng tải hay sai số nguồn.",
    "source": "Ngân hàng 200 câu (Ch.3 · C82)"
  },
  {
    "id": "m083",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Cấu tạo và nguyên lý hoạt động của LVDT (Linear Variable Differential Transformer) có đặc điểm nào sau đây?",
    "options": [
      "Gồm 1 cuộn sơ cấp kích thích bằng nguồn AC và 2 cuộn thứ cấp đối xứng quấn ngược pha nhau nối tiếp",
      "Là cảm biến đo dịch chuyển thẳng không tiếp xúc",
      "Khi lõi sắt từ nằm chính giữa (vị trí cân bằng), điện áp cảm ứng trên hai cuộn thứ cấp bằng nhau và triệt tiêu nhau (V_out = 0)",
      "Hoạt động tốt với nguồn kích thích một chiều (DC) không đổi"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "LVDT hoạt động dựa trên cảm ứng điện từ nên bắt buộc kích thích bằng nguồn AC.",
    "source": "Ngân hàng 200 câu (Ch.3 · C83)"
  },
  {
    "id": "m084",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Khi đọc tín hiệu đầu ra của cảm biến LVDT, vì sao cần sử dụng mạch giải điều chế đồng bộ nhạy pha (phase-sensitive demodulator) (hoặc IC như AD598)?",
    "options": [
      "Để biến đổi LVDT thành cảm biến đo nhiệt độ",
      "Để chuyển đổi tín hiệu xoay chiều biên độ điều chế (AC) thành điện áp một chiều (DC) tỷ lệ thuận với độ dịch chuyển",
      "Vì biên độ điện áp hiệu dụng |V_out| ở hai phía đối xứng của điểm 0 là giống hệt nhau",
      "Để phân biệt chiều dịch chuyển âm hay dương của lõi sắt từ dựa vào pha của tín hiệu ra so với kích thích sơ cấp"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Giải điều chế đồng bộ nhạy pha giúp biết chiều dịch chuyển và chuyển sang điện áp DC.",
    "source": "Ngân hàng 200 câu (Ch.3 · C84)"
  },
  {
    "id": "m085",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về Resolver?",
    "options": [
      "Là cảm biến biến áp quay không tiếp xúc dùng để đo góc quay",
      "Có hai cuộn thứ cấp đặt vuông góc nhau 90° trên stator (hoặc rotor)",
      "Điện áp cảm ứng trên hai cuộn thứ cấp tỷ lệ với sinα và cosα của góc quay α",
      "Thường kết hợp với bộ chuyển đổi Resolver-to-Digital (RDC) để xuất ra góc quay dạng số"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Cả 4 ý đều đúng về Resolver.",
    "source": "Ngân hàng 200 câu (Ch.3 · C85)"
  },
  {
    "id": "m086",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "So sánh giữa Inductosyn và Resolver, nhận định nào sau đây đúng theo giáo trình Sensors for Mechatronics?",
    "options": [
      "Inductosyn hoạt động theo nguyên lý cảm ứng điện từ tương tự resolver với hai tín hiệu kích thích lệch pha π/2",
      "Inductosyn không sử dụng lõi sắt từ nên có thể hoạt động ở tần số cao hơn (tới khoảng 150 kHz)",
      "Inductosyn chỉ dùng cho chuyển động thẳng, không thể chế tạo dạng quay",
      "Trong Inductosyn, pha của tín hiệu cảm ứng là đại lượng phản ánh vị trí dịch chuyển"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Inductosyn có cả dạng thẳng và dạng quay.",
    "source": "Ngân hàng 200 câu (Ch.3 · C86)"
  },
  {
    "id": "m087",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến Encoder quang học (Digital Optical Encoder) hoạt động dựa trên nguyên lý nào?",
    "options": [
      "Chuyển đổi chuyển động quay hoặc tịnh tiến thành chuỗi xung số hoặc từ mã nhị phân",
      "Có hai dạng cơ bản là encoder tuyệt đối (Absolute) và encoder tương đối (Incremental)",
      "Sử dụng đĩa hoặc thước mã hóa có các vùng sáng/tối (hoặc phản xạ/không phản xạ) đi qua cặp phát LED và thu quang (photodetector)",
      "Dựa trên hiệu ứng áp điện của tinh thể thạch anh"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Encoder quang học không dùng hiệu ứng áp điện.",
    "source": "Ngân hàng 200 câu (Ch.3 · C87)"
  },
  {
    "id": "m088",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đặc điểm nào sau đây thuộc về Encoder tuyệt đối (Absolute Encoder)?",
    "options": [
      "Mỗi vị trí góc ứng với một từ mã nhị phân duy nhất",
      "Cấu tạo đơn giản và rẻ tiền hơn nhiều so với encoder tương đối chỉ có 1 vòng rãnh",
      "Không bị mất thông tin vị trí khi mất nguồn điện và không cần chạy về gốc (homing) khi khởi động lại",
      "Đĩa mã hóa có n vòng rãnh đồng tâm tương ứng với n bit đầu ra, cần n đầu đọc riêng biệt"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Encoder tuyệt đối phức tạp và đắt tiền hơn encoder tương đối.",
    "source": "Ngân hàng 200 câu (Ch.3 · C88)"
  },
  {
    "id": "m089",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Vì sao các đĩa Encoder tuyệt đối thương mại thường sử dụng mã Gray thay vì mã nhị phân tự nhiên?",
    "options": [
      "Mã Gray có số lượng bit ít hơn một nửa so với mã nhị phân tự nhiên",
      "Giữa hai vị trí liền kề nhau, mã Gray chỉ thay đổi đúng 1 bit",
      "Tránh được sai số đọc nhầm mã lớn khi đầu đọc chuyển qua ranh giới giữa hai vị trí (ví dụ chuyển từ 0111 sang 1000 ở nhị phân tự nhiên)",
      "Mã Gray có thể đưa thẳng vào phép cộng số học mà không cần mạch giải mã sang nhị phân tự nhiên"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Mã Gray có số bit bằng mã nhị phân tự nhiên và cần giải mã sang nhị phân để tính toán.",
    "source": "Ngân hàng 200 câu (Ch.3 · C89)"
  },
  {
    "id": "m090",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong cấu tạo của Encoder tương đối (Incremental Encoder), tín hiệu đầu ra tiêu chuẩn nào thường được sử dụng?",
    "options": [
      "Hai kênh xung vuông A và B lệch pha nhau 90° (1/4 chu kỳ — tín hiệu quadrature)",
      "Kênh INDEX (ký hiệu Z hoặc I) phát 1 xung/vòng dùng để xác định mốc 0 hoặc đếm số vòng quay",
      "Bus song song 16 bit mã Gray",
      "Tín hiệu analog sinα và cosα dạng hình sin chuẩn"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Encoder tương đối xuất xung vuông A, B lệch pha 90° và kênh INDEX (Z).",
    "source": "Ngân hàng 200 câu (Ch.3 · C90)"
  },
  {
    "id": "m091",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Nếu một encoder tương đối chỉ có duy nhất 1 kênh xung (chỉ có kênh A, không có kênh B), nhược điểm nào sẽ xảy ra?",
    "options": [
      "Mất hoàn toàn khả năng đo tốc độ quay một chiều",
      "Không thể xác định được chiều quay của trục (thuận hay ngược)",
      "Rất dễ đếm sai xung khi trục bị rung lắc (jitter) qua lại ngay tại ranh giới sườn xung",
      "Không thể tăng độ phân giải lên chế độ 4X bằng giải mã quadrature"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Vẫn đo được tốc độ một chiều bằng cách đếm xung trên T₀.",
    "source": "Ngân hàng 200 câu (Ch.3 · C91)"
  },
  {
    "id": "m092",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Nguyên lý xác định chiều quay của encoder tương đối có 2 kênh A và B lệch pha 90° dựa vào điều gì?",
    "options": [
      "Nếu ở chế độ 1X (ví dụ mạch D flip-flop): khi kênh A có sườn xuống mà kênh B đang ở mức 1 là quay một chiều (ví dụ CW), còn khi kênh B có sườn xuống mà kênh A đang ở mức 1 là quay chiều ngược lại (CCW)",
      "So sánh tần số trung bình của kênh A phải luôn lớn gấp đôi kênh B khi quay thuận",
      "Kiểm tra mức logic (0 hoặc 1) của kênh này tại thời điểm xuất hiện sườn xung (lên hoặc xuống) của kênh kia",
      "Dựa vào biên độ điện áp của kênh A lớn hơn kênh B"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Dựa vào mức logic của kênh này tại sườn xung của kênh kia; hai kênh có cùng tần số.",
    "source": "Ngân hàng 200 câu (Ch.3 · C92)"
  },
  {
    "id": "m093",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về các chế độ giải mã độ phân giải 1X, 2X, 4X của encoder tương đối?",
    "options": [
      "Chế độ 1X đếm 1 sườn xung (lên hoặc xuống của 1 kênh) trong mỗi chu kỳ quadrature",
      "Chế độ 2X đếm cả sườn lên và sườn xuống của một kênh, tăng độ phân giải lên gấp 2 lần",
      "Chế độ 4X đếm toàn bộ 4 sườn (cả lên và xuống của cả hai kênh A và B) trong một chu kỳ, tăng độ phân giải lên gấp 4 lần",
      "Chế độ 4X yêu cầu phải khắc thêm số rãnh vật lý trên đĩa gấp 4 lần so với chế độ 1X"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Chế độ 4X tăng độ phân giải bằng điện tử mà không cần khắc thêm rãnh đĩa.",
    "source": "Ngân hàng 200 câu (Ch.3 · C93)"
  },
  {
    "id": "m094",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Để giải mã tín hiệu quadrature (A, B) từ encoder tương đối và đếm xung trong hệ thống vi điều khiển, giải pháp nào có thể sử dụng?",
    "options": [
      "Dùng IC giải mã chuyên dụng như HCTL-2016",
      "Dùng mạch logic phần cứng với các D flip-flop và bộ đếm thuận/nghịch (up-down counter)",
      "Dùng bộ ADC 8-bit đọc liên tục mức áp của kênh A",
      "Dùng ngắt ngoài (external interrupt) hoặc bộ timer phần cứng chế độ encoder trên vi điều khiển"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Không dùng ADC đọc mức áp để giải mã quadrature tốc độ cao.",
    "source": "Ngân hàng 200 câu (Ch.3 · C94)"
  },
  {
    "id": "m095",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về IC giải mã HCTL-2016 được giới thiệu trong giáo trình Alciatore?",
    "options": [
      "Nhận trực tiếp hai kênh tín hiệu quadrature A và B từ encoder",
      "Chứa bộ đếm 16-bit bên trong và giao tiếp với cổng 8-bit của vi điều khiển bằng cách đọc từng byte thông qua chân chọn SEL và chân chốt OE",
      "Cần xung đồng hồ (clock) ngoài để hoạt động và có chân RST để đặt lại vị trí 0",
      "Là bộ khuếch đại thuật toán chuyên dùng cho mạch cầu strain gauge"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "HCTL-2016 là IC giải mã và đếm xung encoder 16-bit.",
    "source": "Ngân hàng 200 câu (Ch.3 · C95)"
  },
  {
    "id": "m096",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Để đo tốc độ quay của trục động cơ bằng encoder tương đối, phương pháp nào sau đây được sử dụng?",
    "options": [
      "Đo điện áp rơi trên điện trở chuẩn mắc nối tiếp với đèn LED của encoder",
      "Đếm số xung N thu được trong một khoảng thời gian lấy mẫu cố định T₀ (bài toán đo tần số)",
      "Đo điện trở tương đương giữa kênh A và kênh B",
      "Đo chu kỳ (khoảng thời gian) giữa hai sườn xung liên tiếp bằng xung đồng hồ tần số cao"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Đo tốc độ bằng đếm xung trong T₀ hoặc đo chu kỳ giữa hai xung.",
    "source": "Ngân hàng 200 câu (Ch.3 · C96)"
  },
  {
    "id": "m097",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Khi so sánh cảm biến tiệm cận cảm ứng từ (Inductive) và cảm biến tiệm cận điện dung (Capacitive), nhận định nào sau đây chính xác?",
    "options": [
      "Cảm biến tiệm cận điện dung có tầm phát hiện lớn hơn (có thể gấp đôi) so với cảm biến tiệm cận từ cùng kích thước",
      "Cảm biến tiệm cận điện dung thường có tầm phát hiện ngắn hơn một nửa so với cảm biến từ cùng kích thước",
      "Cảm biến tiệm cận điện dung dựa trên sự thay đổi điện dung (hằng số điện môi), phát hiện được cả vật kim loại lẫn phi kim (nhựa, gỗ, giấy, thủy tinh, chất lỏng)",
      "Cảm biến tiệm cận từ dựa trên sự thay đổi độ tự cảm hoặc dòng điện xoáy, chỉ phát hiện được vật bằng kim loại"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Cảm biến điện dung phát hiện được cả phi kim và có tầm phát hiện lớn hơn (gấp đôi) cảm biến từ cùng kích thước.",
    "source": "Ngân hàng 200 câu (Ch.3 · C97)"
  },
  {
    "id": "m098",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến quang (Photoelectric sensor) thường hoạt động theo 3 chế độ nào sau đây?",
    "options": [
      "Thu - phát đối diện (Through-beam)",
      "Phản xạ gương (Retroreflective)",
      "Phản xạ khuếch tán (Diffuse / Proximity)",
      "Cảm ứng từ trường biến thiên (Eddy current)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Eddy current là nguyên lý của cảm biến tiệm cận từ.",
    "source": "Ngân hàng 200 câu (Ch.3 · C98)"
  },
  {
    "id": "m099",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về Cảm biến siêu âm (Ultrasonic sensor)?",
    "options": [
      "Bị ảnh hưởng bởi vật liệu kim loại nhưng hoàn toàn không đo được chất lỏng",
      "Có thể đo vận tốc dựa trên hiệu ứng dịch tần Doppler",
      "Hoạt động tốt trong môi trường chân không tuyệt đối vì sóng siêu âm truyền nhanh nhất trong chân không",
      "Đo khoảng cách hoặc mức chất lỏng bằng cách đo thời gian truyền sóng âm phản xạ (Time-of-Flight)"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Sóng âm cơ học không thể truyền trong chân không.",
    "source": "Ngân hàng 200 câu (Ch.3 · C99)"
  },
  {
    "id": "m100",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Ưu điểm nào thuộc về Cảm biến hiệu ứng Hall (Hall Effect sensor)?",
    "options": [
      "Có thể đo trực tiếp khoảng cách tới tấm bìa giấy cách xa 5 m",
      "Có thể dùng để đo vị trí, tiệm cận và tốc độ quay (đếm răng bánh răng từ tính)",
      "Không bị mài mòn cơ khí và không phát sinh hồ quang điện như tiếp điểm cơ khí",
      "Hoạt động không tiếp xúc, phát hiện từ trường hoặc vật mang nam châm"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Cảm biến Hall cần từ trường, không phát hiện bìa giấy cách xa 5 m.",
    "source": "Ngân hàng 200 câu (Ch.3 · C100)"
  },
  {
    "id": "m101",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Tachometer (Máy phát tốc) có đặc điểm nào sau đây?",
    "options": [
      "Loại tương tự (DC/AC tachometer) tạo ra điện áp đầu ra tỷ lệ thuận với tốc độ góc",
      "Chỉ đo được góc quay tĩnh khi trục đứng yên",
      "Dùng để đo tốc độ quay của trục máy",
      "Loại số hoạt động bằng cách đếm xung từ đĩa quang hoặc cảm biến từ trường"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Tachometer đo tốc độ quay, khi trục đứng yên đầu ra bằng 0.",
    "source": "Ngân hàng 200 câu (Ch.3 · C101)"
  },
  {
    "id": "m102",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Với Cảm biến điện dung đo dịch chuyển, các cấu hình thiết kế cơ bản dựa trên sự thay đổi yếu tố nào trong công thức điện dung C = εA/d?",
    "options": [
      "Thay đổi khoảng cách d giữa hai bản cực (thường dùng cho dịch chuyển rất nhỏ hoặc khoảng cách biến thiên)",
      "Thay đổi hằng số điện môi ε (ít phổ biến hơn trong đo dịch chuyển cơ khí do khó chế tạo và vận hành, nhưng dùng tốt trong đo mức chất lỏng)",
      "Thay đổi diện tích chồng lấp A giữa hai bản cực (thường dùng cho dải trung bình 1 cm đến 10 cm)",
      "Thay đổi điện trở suất của dây đồng nối ra ngoài"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Điện dung phụ thuộc A, d, ε.",
    "source": "Ngân hàng 200 câu (Ch.3 · C102)"
  },
  {
    "id": "m103",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Theo bảng thông số điển hình của biến trở con chạy (Table 4.2 trong tài liệu), nhận định nào sau đây đúng?",
    "options": [
      "Loại màng dẫn (film) có độ phân giải mịn hơn (tới 0.1 μm) và tuổi thọ cao hơn (10⁷ - 10⁸ lần dịch chuyển) so với loại dây quấn (10 μm, 10⁶ lần)",
      "Dải điện trở phổ biến của biến trở cảm biến nằm từ 1 kΩ đến 1 MΩ",
      "Độ phi tuyến điển hình nằm trong khoảng 0.01 - 1% FS",
      "Biến trở dây quấn có độ phân giải vô hạn lớn hơn loại màng dẫn"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Loại màng dẫn có độ phân giải mịn hơn loại dây quấn.",
    "source": "Ngân hàng 200 câu (Ch.3 · C103)"
  },
  {
    "id": "m104",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một encoder tuyệt đối có 8 rãnh đồng tâm (8-bit). Số vị trí góc phân biệt được trên một vòng quay và độ phân giải góc của encoder này là bao nhiêu?",
    "options": [
      "8 vị trí",
      "256 vị trí",
      "1.40625°",
      "45°"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "2⁸ = 256 vị trí; 360°/ 256 = 1.40625°.",
    "source": "Ngân hàng 200 câu (Ch.3 · C104)"
  },
  {
    "id": "m105",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cần chọn một encoder tuyệt đối để đo góc quay 360° với độ phân giải yêu cầu tốt hơn 0.1°. Số bit tối thiểu (n rãnh) của encoder phải chọn là bao nhiêu?",
    "options": [
      "11 bit (cho 2048 vị trí, độ phân giải ≈ 0.176°)",
      "10 bit (cho 1024 vị trí, độ phân giải ≈ 0.352°)",
      "12 bit (cho 4096 vị trí, độ phân giải ≈ 0.0879°)",
      "8 bit"
    ],
    "answers": [
      2
    ],
    "explanation": "360°/ 2¹¹ = 0.176°> 0.1°; 360°/ 2¹² = 0.0879°< 0.1°⇒ cần tối thiểu 12 bit.",
    "source": "Ngân hàng 200 câu (Ch.3 · C105)"
  },
  {
    "id": "m106",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Chuyển đổi số nhị phân tự nhiên 4-bit là 1011₂ sang mã Gray sẽ thu được giá trị nào?",
    "options": [
      "1110 (Gray)",
      "0100 (Gray)",
      "1001 (Gray)",
      "1101 (Gray)"
    ],
    "answers": [
      0
    ],
    "explanation": "Bit MSB giữ nguyên là 1; các bit sau XOR từng cặp: 1⊕ 0=1, 0⊕ 1=1, 1⊕ 1=0 ⇒ 1110 (Gray).",
    "source": "Ngân hàng 200 câu (Ch.3 · C106)"
  },
  {
    "id": "m107",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một đĩa encoder tương đối có 500 xung/vòng (PPR) trên mỗi kênh A và B. Khi sử dụng bộ giải mã ở chế độ 4X, số xung đếm được trên một vòng quay và độ phân giải góc tương ứng là bao nhiêu?",
    "options": [
      "0.18°",
      "0.72°",
      "2000 xung/vòng",
      "500 xung/vòng"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "4X đếm 4 × 500 = 2000 xung/vòng; độ phân giải 360°/ 2000 = 0.18°.",
    "source": "Ngân hàng 200 câu (Ch.3 · C107)"
  },
  {
    "id": "m108",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một encoder tương đối 1000 PPR được đọc ở chế độ 2X. Trong khoảng thời gian lấy mẫu T₀ = 0.1 s, bộ đếm ghi nhận được 5000 xung. Tốc độ quay của trục động cơ bằng bao nhiêu?",
    "options": [
      "3000 RPM",
      "50 vòng/giây",
      "1500 RPM (vòng/phút)",
      "25 vòng/giây"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "Một vòng 2X có 2000 xung. Số vòng trong 0.1 s là 5000/2000 = 2.5 vòng ⇒ 25 vòng/s = 1500 RPM.",
    "source": "Ngân hàng 200 câu (Ch.3 · C108)"
  },
  {
    "id": "m109",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một động cơ quay với tốc độ 1200 RPM gắn encoder tương đối có 250 PPR. Nếu mạch giải mã hoạt động ở chế độ 4X, tần số xung đầu ra sau bộ giải mã là bao nhiêu?",
    "options": [
      "5000 Hz (5 kHz)",
      "20 000 Hz (20 kHz)",
      "10 000 Hz",
      "1200 Hz"
    ],
    "answers": [
      1
    ],
    "explanation": "1200 RPM = 20 vòng/s; 4X có 4 × 250 = 1000 xung/vòng ⇒ f = 20 × 1000 = 20 000 Hz.",
    "source": "Ngân hàng 200 câu (Ch.3 · C109)"
  },
  {
    "id": "m110",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến có đầu ra là tín hiệu tần số biến thiên trong dải từ f_min = 9 kHz đến f_max = 11 kHz. Để đo dải tần số này bằng phương pháp đếm xung với độ phân giải 12 bit, thời gian lấy mẫu tối thiểu T₀ bằng bao nhiêu?",
    "options": [
      "2.048 s",
      "0.2048 s",
      "1.024 s",
      "4.096 s"
    ],
    "answers": [
      0
    ],
    "explanation": "T₀ = (2¹²)/(11 000 - 9000) = 4096/2000 = 2.048 s.",
    "source": "Ngân hàng 200 câu (Ch.3 · C110)"
  },
  {
    "id": "m111",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một thước quang tuyến tính (linear encoder) có bước rãnh 0.1 mm/chu kỳ, xuất ra hai kênh A và B lệch pha 90°. Khi sử dụng mạch giải mã chế độ 4X, độ phân giải dịch chuyển thẳng đạt được là bao nhiêu?",
    "options": [
      "0.05 mm",
      "0.1 mm",
      "0.025 mm (25 μm)",
      "0.4 mm"
    ],
    "answers": [
      2
    ],
    "explanation": "0.1 mm / 4 = 0.025 mm = 25 μm.",
    "source": "Ngân hàng 200 câu (Ch.3 · C111)"
  },
  {
    "id": "m112",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một biến trở thẳng dài l = 100 mm được cấp nguồn V_r = 5 V. Khi không xét hiệu ứng tải, con chạy ở vị trí x = 35 mm tính từ đầu nối đất sẽ cho điện áp ra là bao nhiêu?",
    "options": [
      "1.75 V",
      "2.50 V",
      "1.50 V",
      "3.25 V"
    ],
    "answers": [
      0
    ],
    "explanation": "V_out = 5 × (35/100) = 1.75 V.",
    "source": "Ngân hàng 200 câu (Ch.3 · C112)"
  },
  {
    "id": "m113",
    "chapter": "c5",
    "hasCalc": true,
    "trap": true,
    "prompt": "Một biến trở con chạy có tổng điện trở R_p = 10 kΩ cấp nguồn V_r = 10 V, con chạy đang ở đúng vị trí giữa (x = 0.5 l). Nếu mắc trực tiếp một vôn kế có trở kháng vào R_m = 10 kΩ vào chân giữa (không có mạch đệm), điện áp đo được bị sụt xuống còn bao nhiêu?",
    "options": [
      "2.5 V",
      "Sai số do hiệu ứng tải là -1.0 V",
      "4.0 V (thay vì 5.0 V)",
      "5.0 V (không bị sụt áp)"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Hai nửa biến trở là 5 kΩ và 5 kΩ. Nửa dưới mắc song song với R_m = 10 kΩ thành R_// = (5× 10)/(5+10) = 10/3 kΩ. Điện áp đo được V_m = 10 × (10/3)/(5 + 10/3) = 4.0 V, sai số -1.0 V.",
    "source": "Ngân hàng 200 câu (Ch.3 · C113)"
  },
  {
    "id": "m114",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến siêu âm đo khoảng cách trong không khí (tốc độ truyền âm v ≈ 340 m/s). Thời gian từ lúc phát xung siêu âm đến khi thu được xung phản xạ là 10 ms. Khoảng cách từ cảm biến đến vật cản là bao nhiêu?",
    "options": [
      "3.4 m",
      "1.7 m",
      "17 m",
      "0.85 m"
    ],
    "answers": [
      1
    ],
    "explanation": "d = (v · t)/(2) = (340 × 0.01)/(2) = 1.7 m.",
    "source": "Ngân hàng 200 câu (Ch.3 · C114)"
  },
  {
    "id": "m115",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một LVDT có dải đo ± 20 mm và độ nhạy 50 mV/mm sau bộ giải điều chế đồng bộ. Khi lõi dịch chuyển từ vị trí 0 sang +12 mm, điện áp DC đầu ra là bao nhiêu?",
    "options": [
      "-600 mV",
      "+250 mV",
      "+0.6 V",
      "+600 mV"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "50 mV/mm × 12 mm = +600 mV = +0.6 V.",
    "source": "Ngân hàng 200 câu (Ch.3 · C115)"
  },
  {
    "id": "m116",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi một thanh kim loại đi qua trước đầu một cảm biến tiệm cận cảm ứng từ, hiện tượng vật lý nào xảy ra bên trong cảm biến để kích hoạt ngõ ra?",
    "options": [
      "Suy giảm biên độ dao động của mạch dao động nội hoặc thay đổi độ tự cảm cuộn dây",
      "Tạo ra điện áp Hall nhờ hiệu ứng quang điện",
      "Làm thay đổi hằng số điện môi giữa hai bản tụ điện",
      "Xuất hiện dòng điện xoáy (eddy current) trên bề mặt vật kim loại"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Dòng điện xoáy gây suy giảm biên độ dao động/thay đổi tự cảm.",
    "source": "Ngân hàng 200 câu (Ch.3 · C116)"
  },
  {
    "id": "m117",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong đo vận tốc bằng cảm biến tốc độ điện từ (LVT — Linear Velocity Transducer) kết hợp hệ khối lượng – lò xo (theo giáo trình Sensors and Signal Conditioning), đáp ứng tần số của hệ thống có dạng nào?",
    "options": [
      "Cho phép đo vận tốc tương đối của khối lượng x_o để suy ra vận tốc tuyệt đối x_i",
      "Độ nhạy điển hình khoảng 20 mV/(mm/s)",
      "Chỉ đo được gia tốc tĩnh không đổi bằng 0",
      "Đáp ứng thông cao (high-pass response)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Theo giáo trình, LVT kết hợp khối lượng-lò xo có đáp ứng thông cao, độ nhạy ~ 20 mV/(mm/s).",
    "source": "Ngân hàng 200 câu (Ch.3 · C117)"
  },
  {
    "id": "m118",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một động cơ gắn encoder tương đối 360 PPR quay được đúng 3 vòng và 90° theo chiều thuận tính từ xung INDEX (Z). Nếu bộ đếm giải mã ở chế độ 4X và được xóa về 0 tại xung Z đầu tiên, giá trị bộ đếm cuối cùng là bao nhiêu?",
    "options": [
      "1170 xung",
      "1440 xung",
      "4680 xung",
      "3600 xung"
    ],
    "answers": [
      2
    ],
    "explanation": "3.25 vòng × (360 × 4) = 3.25 × 1440 = 4680 xung.",
    "source": "Ngân hàng 200 câu (Ch.3 · C118)"
  },
  {
    "id": "m119",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Lưu ý nào đúng khi thiết kế mạch giao tiếp với cảm biến vị trí kiểu tỷ lệ (ratiometric) như biến trở con chạy?",
    "options": [
      "Nếu dùng chung nguồn V_r cho cả biến trở và chân V_REF của ADC, kết quả số đọc được sẽ độc lập với sự thăng giáng của điện áp nguồn V_r",
      "Chỉ đúng khi điện áp nguồn V_r bằng đúng 100 V",
      "Mạch đệm Op-Amp giữa chân giữa biến trở và đầu vào ADC giúp loại bỏ hiệu ứng tải",
      "Giảm thiểu được sai số do nguồn cấp không ổn định"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Phép đo tỷ lệ triệt tiêu sự phụ thuộc vào V_r ở mọi điện áp nguồn hợp lệ.",
    "source": "Ngân hàng 200 câu (Ch.3 · C119)"
  },
  {
    "id": "m120",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi chọn cảm biến phát hiện mức chất lỏng trong bình nhựa kín từ bên ngoài thành bình (không tiếp xúc trực tiếp với chất lỏng), loại cảm biến tiệm cận nào phù hợp nhất?",
    "options": [
      "Cảm biến tiệm cận điện dung (Capacitive proximity sensor)",
      "Công tắc hành trình cơ khí (Limit switch)",
      "Cảm biến tiệm cận cảm ứng từ (Inductive proximity sensor)",
      "Biến trở con chạy"
    ],
    "answers": [
      0
    ],
    "explanation": "Cảm biến điện dung phát hiện được chất lỏng phi kim xuyên qua thành bình nhựa mỏng.",
    "source": "Ngân hàng 200 câu (Ch.3 · C120)"
  },
  {
    "id": "m121",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về Ứng suất (σ) và Biến dạng tương đối (ε) trong giới hạn đàn hồi?",
    "options": [
      "Ứng suất pháp tuyến được tính bằng tỷ số giữa lực tác dụng vuông góc lên tiết diện và diện tích tiết diện (σ = F/A)",
      "Theo định luật Hooke, trong vùng đàn hồi ta có σ = E · ε với E là suất đàn hồi Young",
      "Biến dạng tương đối có đơn vị chuẩn là N/m² (Pascal)",
      "Biến dạng tương đối là tỷ số giữa độ thay đổi chiều dài và chiều dài ban đầu (ε = Δ L / L), thường biểu diễn theo đơn vị microstrain (1 με = 10⁻⁶)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Biến dạng tương đối ε = Δ L/L là đại lượng không thứ nguyên (hay viết με).",
    "source": "Ngân hàng 200 câu (Ch.4 · C121)"
  },
  {
    "id": "m122",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến đo biến dạng (Strain Gauge) hoạt động dựa trên nguyên lý nào?",
    "options": [
      "Sự thay đổi điện trở của dây kim loại hoặc vật liệu bán dẫn khi bị biến dạng trong giới hạn đàn hồi",
      "Khi kéo giãn dây kim loại, chiều dài tăng lên và tiết diện giảm đi, đồng thời điện trở suất có thể thay đổi",
      "Phản ánh giá trị biến dạng trung bình trên diện tích lưới cảm biến nơi nó được dán (bằng keo epoxy hoặc cyanoacrylate)",
      "Hoạt động dựa trên hiệu ứng Seebeck sinh ra sức điện động nhiệt điện"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Seebeck là nguyên lý của cặp nhiệt điện.",
    "source": "Ngân hàng 200 câu (Ch.4 · C122)"
  },
  {
    "id": "m123",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Công thức tính Hệ số độ nhạy (Gage Factor — K hoặc G) của strain gauge là gì?",
    "options": [
      "K = (Δ R / R)/(Δ L / L) = (Δ R / R)/(ε)",
      "Trong trường hợp lý tưởng bỏ qua biến đổi điện trở suất và lấy ν = 0.5 (thể tích không đổi) thì K ≈ 2",
      "K = 1 - 2ν",
      "K = 1 + 2ν + (dρ / ρ)/(dl / l) (với ν là hệ số Poisson)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Công thức đúng là K = 1 + 2ν + (dρ/ρ)/(dl/l).",
    "source": "Ngân hàng 200 câu (Ch.4 · C123)"
  },
  {
    "id": "m124",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "So sánh giữa Strain Gauge kim loại (Metal foil) và Strain Gauge bán dẫn (Semiconductor), nhận định nào sau đây chính xác?",
    "options": [
      "Strain gauge kim loại có hệ số độ nhạy K ≈ 1.8 - 4.5 (phổ biến ≈ 2 hoặc 2.1)",
      "Strain gauge bán dẫn có dải đo biến dạng lớn hơn gấp nhiều lần so với strain gauge kim loại",
      "Strain gauge bán dẫn có hệ số độ nhạy rất cao (K ≈ 40 - 200)",
      "Strain gauge bán dẫn có nhược điểm là đặc tuyến phi tuyến mạnh và rất nhạy với nhiệt độ"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Strain gauge bán dẫn có dải đo biến dạng hẹp hơn (0.001 - 3000 με) so với kim loại (tới 50 000 με).",
    "source": "Ngân hàng 200 câu (Ch.4 · C124)"
  },
  {
    "id": "m125",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Giá trị điện trở danh định phổ biến của Strain Gauge kim loại thương mại được nêu trong bài giảng gồm giá trị nào?",
    "options": [
      "250 Ω, 700 Ω và 1000 Ω",
      "120 Ω và 350 Ω",
      "1 Ω và 5 Ω",
      "10 MΩ"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Điện trở danh định chuẩn thường là 120, 250, 350, 700, 1000 Ω.",
    "source": "Ngân hàng 200 câu (Ch.4 · C125)"
  },
  {
    "id": "m126",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về Độ nhạy ngang (Transverse sensitivity) của strain gauge kim loại dán trên bề mặt chi tiết?",
    "options": [
      "Có thể gây sai số nhỏ khi chi tiết chịu biến dạng đồng thời theo hai phương vuông góc",
      "Là độ nhạy của các vòng uốn đầu lưới đối với biến dạng theo phương vuông góc với trục đo chính",
      "Luôn bằng 100% ở mọi loại strain gauge",
      "Thường có giá trị nhỏ, khoảng gần 1%"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Độ nhạy ngang thường khoảng 1%.",
    "source": "Ngân hàng 200 câu (Ch.4 · C126)"
  },
  {
    "id": "m127",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cấu tạo và nguyên lý của Load cell gồm thành phần nào?",
    "options": [
      "Gồm một phần tử đàn hồi bằng kim loại (thanh kéo/nén, dầm uốn, vòng đàn hồi...)",
      "Các strain gauge (thường là 4 chiếc) được dán chặt lên các vị trí thích hợp của phần tử đàn hồi",
      "Lý tưởng nhất là bố trí 1 cặp strain gauge chịu kéo (+Δ R) và 1 cặp chịu nén (-Δ R) mắc vào mạch cầu đầy đủ",
      "Nếu kết cấu không cho phép tạo cặp nén/kéo đối xứng, có thể dùng 1 cặp strain gauge không chịu biến dạng chỉ để ổn định điểm 0 và bù nhiệt độ"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Cả 4 ý đều đúng về cấu tạo và bố trí strain gauge trên load cell.",
    "source": "Ngân hàng 200 câu (Ch.4 · C127)"
  },
  {
    "id": "m128",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Xét mạch cầu Wheatstone tổng quát gồm 4 nhánh R₁, R₂, R₃, R₄ cấp nguồn V_in, điều kiện để cầu cân bằng (V_out = 0) và điều kiện để cầu đạt độ nhạy lớn nhất là gì?",
    "options": [
      "Độ nhạy lớn nhất khi một nhánh có điện trở bằng 0 Ω",
      "Cân bằng khi R₁ + R₂ + R₃ + R₄ = 0",
      "Độ nhạy lớn nhất đạt được khi 4 điện trở danh định ban đầu bằng nhau (R₁ = R₂ = R₃ = R₄ = R)",
      "Cân bằng khi (R₁)/(R₄) = (R₂)/(R₃) (hay R₁ R₃ = R₂ R₄ tùy cách đánh số đối diện)"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "Cân bằng khi tỷ số điện trở hai vế bằng nhau; độ nhạy cực đại khi 4 điện trở ban đầu bằng nhau.",
    "source": "Ngân hàng 200 câu (Ch.4 · C128)"
  },
  {
    "id": "m129",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Trong 4 cấu hình mạch cầu Wheatstone đo biến dạng chuẩn (với điện áp kích thích V_B), đặc điểm của Cầu 1/4 (Quarter-bridge — 1 phần tử thay đổi R+Δ R) là gì?",
    "options": [
      "Có đặc tuyến phi tuyến (sai số tuyến tính 0.5%/%)",
      "Công thức điện áp ra chính xác là V_o = V_B/4 (Δ R)/(R + Δ R/2)",
      "Độ nhạy thấp nhất trong 4 cấu hình và không tự bù nhiệt độ (phải mắc 3 dây để bù điện trở dây dẫn, hoặc thêm dummy gauge để bù nhiệt cho strain gauge)",
      "Tuyến tính hoàn toàn với sai số tuyến tính bằng 0"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Cầu 1/4 bị phi tuyến (0.5%/%); lưu ý kiểu 3 dây bù điện trở dây dẫn, còn dummy gauge bù nhiệt cho strain gauge.",
    "source": "Ngân hàng 200 câu (Ch.4 · C129)"
  },
  {
    "id": "m130",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Đặc điểm của Cầu 1/2 cùng dấu (Two-element varying — 2 nhánh đối diện cùng biến thiên +Δ R) là gì?",
    "options": [
      "Độ nhạy tăng gấp 2 lần so với cầu 1/4",
      "Vẫn còn sai số phi tuyến (0.5%/%)",
      "Hoàn toàn không có sai số phi tuyến",
      "Công thức điện áp ra chính xác là V_o = V_B/2 (Δ R)/(R + Δ R/2)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Cầu 1/2 cùng dấu vẫn bị phi tuyến (0.5%/%).",
    "source": "Ngân hàng 200 câu (Ch.4 · C130)"
  },
  {
    "id": "m131",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Đặc điểm của Cầu 1/2 vi sai (Half-bridge — 2 phần tử trên cùng một vế biến thiên trái dấu +Δ R và -Δ R) là gì?",
    "options": [
      "Công thức điện áp ra là V_o = V_B/2 (Δ R)/(R)",
      "Độ nhạy bằng một nửa so với cầu 1/4",
      "Có khả năng tự bù nhiệt độ nếu hai strain gauge đặt gần nhau trên cùng vật liệu",
      "Đặc tuyến đầu ra tuyến tính hoàn toàn (sai số tuyến tính bằng 0)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Độ nhạy cầu 1/2 vi sai gấp đôi cầu 1/4.",
    "source": "Ngân hàng 200 câu (Ch.4 · C131)"
  },
  {
    "id": "m132",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Vì sao Cầu đầy đủ (Full-bridge — 2 nhánh +Δ R và 2 nhánh -Δ R) được coi là trường hợp tối ưu nhất trong mạch cầu với load cell?",
    "options": [
      "Cho độ nhạy lớn nhất, gấp 4 lần so với cầu 1/4 (V_o = V_B (Δ R)/(R) = V_B K ε)",
      "Đặc tuyến đầu ra tuyến tính hoàn toàn (sai số tuyến tính bằng 0)",
      "Tự động bù sai số nhiệt độ triệt để trên cả 4 nhánh cầu",
      "Không cần cấp nguồn kích thích V_B vẫn xuất ra điện áp lớn"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Cầu đầy đủ vẫn cần cấp nguồn kích thích V_B.",
    "source": "Ngân hàng 200 câu (Ch.4 · C132)"
  },
  {
    "id": "m133",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Trong mạch cầu với load cell, tại trạng thái nào thì điện trở của cảm biến strain gauge đạt giá trị thấp nhất?",
    "options": [
      "Khi cảm biến chịu lực nén cực đại (trạng thái chịu nén lớn nhất: R_min = R - Δ R_max)",
      "Khi tải trọng tác dụng bằng 0",
      "Khi cảm biến chịu lực kéo cực đại",
      "Khi nhiệt độ giảm làm điện trở dây kim loại tăng mạnh"
    ],
    "answers": [
      0
    ],
    "explanation": "Khi chịu nén cực đại, điện trở giảm sâu nhất thành R - Δ R_max.",
    "source": "Ngân hàng 200 câu (Ch.4 · C133)"
  },
  {
    "id": "m134",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong tính toán phân tích mạch cầu Wheatstone và load cell, những thành phần hoặc trường hợp nào sau đây thường được bỏ qua (không xét đến)?",
    "options": [
      "Toàn bộ điện trở danh định R của strain gauge",
      "Số hạng phi tuyến Δ R / 2R ở mẫu số của cầu 1/4 khi biến dạng nhỏ (Δ R ≪ R) để xấp xỉ tuyến tính V_o ≈ V_B (Δ R)/(4R)",
      "Dòng điện chạy qua vôn kế hoặc bộ khuếch đại đo lường (Hi-Z) nối trên đường chéo đo V_o do trở kháng vào rất lớn",
      "Điện trở của dây dẫn thứ 3 trong cấu hình cầu 1/4 mắc 3 dây (3-wire) vì dây này nối vào đầu vào trở kháng cao mang dòng không đáng kể"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Không thể bỏ qua điện trở danh định R trong tính toán.",
    "source": "Ngân hàng 200 câu (Ch.4 · C134)"
  },
  {
    "id": "m135",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Vì sao mạch cầu 1/4 đo tĩnh strain gauge ở xa thường phải dùng cấu hình 3 dây (3-wire) thay vì 2 dây (2-wire)?",
    "options": [
      "Vì hệ số nhiệt điện trở của dây đồng nối dài lớn hơn nhiều lần (khoảng 2 bậc độ lớn) so với strain gauge, gây trôi điểm 0 lớn nếu dùng 2 dây",
      "Dây thứ 3 nối vào đầu vào trở kháng cao của mạch đo nên không gây sụt áp",
      "Trong cấu hình 3 dây, hai dây mang dòng giống nhau được đưa vào hai nhánh liền kề của cầu để sự thay đổi điện trở dây theo nhiệt độ tự triệt tiêu lẫn nhau",
      "Cấu hình 3 dây giúp tăng hệ số độ nhạy K của strain gauge lên 3 lần"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Cấu hình 3 dây dùng để bù nhiệt độ dây dẫn, không làm tăng hệ số nhạy K.",
    "source": "Ngân hàng 200 câu (Ch.4 · C135)"
  },
  {
    "id": "m136",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phương pháp dùng Dummy gauge (cảm biến giả) để bù nhiệt độ trong cầu 1/2 hoạt động như thế nào?",
    "options": [
      "Dummy gauge được dán trực tiếp lên vùng chịu ứng suất lớn nhất để tăng gấp đôi tín hiệu lực",
      "Dummy gauge giống hệt active gauge nhưng dán lên một mẫu vật liệu không chịu tải đặt ở cùng nhiệt độ môi trường",
      "Dummy gauge dùng để tạo ra điện áp kích thích AC cho mạch cầu",
      "Cả active gauge và dummy gauge đều chịu cùng biến thiên nhiệt độ nên tỷ số điện trở của hai nhánh cầu không đổi theo nhiệt độ"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Dummy gauge không chịu biến dạng cơ học mà chỉ chịu cùng nhiệt độ để bù trừ.",
    "source": "Ngân hàng 200 câu (Ch.4 · C136)"
  },
  {
    "id": "m137",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong bài toán thiết kế mạch cầu Wheatstone, việc tăng điện áp kích thích V_in ảnh hưởng như thế nào đến hệ thống?",
    "options": [
      "Làm tăng tỷ lệ thuận độ nhạy và biên độ điện áp ra V_out của mạch cầu",
      "Tăng V_in không làm thay đổi công suất tiêu tán trên các điện trở",
      "Có thể tăng điện áp kích thích lên cao hơn nữa nếu cấp nguồn dưới dạng xung điện áp chu kỳ làm việc ngắn (duty cycle thấp)",
      "Bị giới hạn bởi hiệu ứng tự tỏa nhiệt của các điện trở strain gauge (P = V_in² / 4R)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Tăng V_in làm tăng công suất tỏa nhiệt P = V_in²/4R.",
    "source": "Ngân hàng 200 câu (Ch.4 · C137)"
  },
  {
    "id": "m138",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một strain gauge kim loại có R = 120 Ω, hệ số nhạy K = 2.0 chịu biến dạng kéo ε = 500 με. Độ biến thiên điện trở Δ R bằng bao nhiêu?",
    "options": [
      "1.2 Ω",
      "120 mΩ",
      "0.12 Ω",
      "0.012 Ω"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Δ R = R K ε = 120 × 2.0 × 500 × 10⁻⁶ = 0.12 Ω = 120 mΩ.",
    "source": "Ngân hàng 200 câu (Ch.4 · C138)"
  },
  {
    "id": "m139",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một thanh thép tròn có tiết diện A = 200 mm², suất Young E = 200 GPa, chịu lực kéo dọc trục F = 40 kN. Ứng suất σ và biến dạng ε của thanh thép là bao nhiêu?",
    "options": [
      "σ = 20 MPa",
      "ε = 100 με",
      "σ = 200 MPa",
      "ε = 1000 με (10⁻³)"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "σ = (40 000)/(200 × 10^-6) = 200 MPa; ε = (200 × 10⁶)/(200 × 10⁹) = 10⁻³ = 1000 με.",
    "source": "Ngân hàng 200 câu (Ch.4 · C139)"
  },
  {
    "id": "m140",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một strain gauge có R = 350 Ω, G = 2.1 được dán lên một ống nhôm có đường kính ngoài D = 50 mm, đường kính trong d = 47.5 mm, suất Young E = 73 GPa. Khi ống nhôm đỡ vật nặng m = 1000 kg (lấy g = 9.8 m/s²), độ biến thiên điện trở Δ R xấp xỉ bao nhiêu?",
    "options": [
      "5.2 Ω",
      "1.04 Ω",
      "0.25 Ω",
      "0.52 Ω"
    ],
    "answers": [
      3
    ],
    "explanation": "A = π(50² - 47.5²)/4 ≈ 191 mm²; Δ R = (350 × 2.1 × 9800)/(1.91× 10^-4) × 73× 10⁹ ≈ 0.52 Ω.",
    "source": "Ngân hàng 200 câu (Ch.4 · C140)"
  },
  {
    "id": "m141",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một strain gauge mắc theo cấu hình cầu 1/4 với R = 120 Ω, K = 2.0, nguồn kích cầu V_B = 10 V. Khi chịu biến dạng ε = 1000 με, sử dụng công thức xấp xỉ tuyến tính, điện áp ra V_o bằng bao nhiêu?",
    "options": [
      "10 mV",
      "0.005 V",
      "5 mV",
      "20 mV"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Δ R/R = 2 × 10⁻³ ⇒ V_o ≈ 10 × (2× 10⁻³)/(4) = 5 mV = 0.005 V.",
    "source": "Ngân hàng 200 câu (Ch.4 · C141)"
  },
  {
    "id": "m142",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cũng với strain gauge có Δ R / R = 2 × 10⁻³ và nguồn kích cầu V_B = 10 V như câu trên, nếu dùng cấu hình cầu đầy đủ (Full-bridge) gồm 2 nhánh kéo và 2 nhánh nén đối xứng, điện áp ra V_o bằng bao nhiêu?",
    "options": [
      "10 mV",
      "5 mV",
      "20 mV",
      "0.02 V"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "V_o = 10 × 2× 10⁻³ = 20 mV = 0.02 V.",
    "source": "Ngân hàng 200 câu (Ch.4 · C142)"
  },
  {
    "id": "m143",
    "chapter": "c6",
    "hasCalc": true,
    "trap": true,
    "prompt": "Một cầu 1/4 dùng strain gauge có độ biến thiên tương đối rất lớn là (Δ R)/(R) = 0.04 (4%). Nếu tính theo công thức chính xác V_o = V_B/4 (Δ R / R)/(1 + Δ R / (2R)) so với công thức xấp xỉ tuyến tính V_o,lin = V_B/4 (Δ R)/(R), sai số phi tuyến tương đối giữa công thức tuyến tính và giá trị thực là bao nhiêu?",
    "options": [
      "Bằng 0%",
      "Khoảng 20%",
      "Khoảng 2%",
      "Giá trị thực nhỏ hơn giá trị xấp xỉ tuyến tính do có số hạng +Δ R/2R ở mẫu số"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "Thực tế (0.04)/(1 + 0.02) = 0.039216, lệch khoảng 2% so với 0.04.",
    "source": "Ngân hàng 200 câu (Ch.4 · C143)"
  },
  {
    "id": "m144",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một mạch cầu Wheatstone mắc với các điện trở R₁ = 100 Ω, R₂ = 100 Ω, R₃ = 100 Ω, R₄ = 102 Ω (theo sơ đồ V_out = V_in((R₂)/(R₁+R₂) - (R₃)/(R₃+R₄))) và nguồn V_in = 10 V. Điện áp đầu ra V_out xấp xỉ bằng bao nhiêu?",
    "options": [
      "+49.5 mV",
      "+100 mV",
      "-49.5 mV",
      "+0.0495 V"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "V_out = 10(100/200 - 100/202) = 10(0.5 - 0.49505) ≈ +0.0495 V = +49.5 mV.",
    "source": "Ngân hàng 200 câu (Ch.4 · C144)"
  },
  {
    "id": "m145",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một mạch cầu Wheatstone gồm 4 strain gauge giống nhau R = 350 Ω được cấp nguồn DC không đổi V_in = 10 V. Tổng công suất tỏa nhiệt trên cả mạch cầu (khi chưa biến dạng) là bao nhiêu?",
    "options": [
      "≈ 0.286 W (285.7 mW)",
      "≈ 71.4 mW trên mỗi strain gauge",
      "1.14 W",
      "0.071 W tổng cả cầu"
    ],
    "answers": [
      0
    ],
    "explanation": "Tổng công suất cả cầu là P_tổng = (10²)/(350) ≈ 0.286 W (ý B là công suất trên mỗi gauge, không phải tổng công suất).",
    "source": "Ngân hàng 200 câu (Ch.4 · C145)"
  },
  {
    "id": "m146",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Để hạn chế độ tăng nhiệt độ tự tỏa nhiệt không vượt quá Δ T = 2°C cho một mạch cầu gồm 4 strain gauge R = 120 Ω, biết diện tích tản nhiệt mỗi gauge là A = 10 mm² và hệ số tản nhiệt K = 0.005 W/(mm²·°C), điện áp kích cầu tối đa V_in có thể cấp là bao nhiêu?",
    "options": [
      "≈ 6.93 V",
      "3.46 V",
      "√(0.005 × 2 × 4 × 120 × 10) V",
      "12 V"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "V_in = √(0.005 × 2 × 4 × 120 × 10) = √(48) ≈ 6.93 V.",
    "source": "Ngân hàng 200 câu (Ch.4 · C146)"
  },
  {
    "id": "m147",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một strain gauge gắn trên bề mặt chi tiết chịu đồng thời biến dạng dọc trục ε_axial = 50 με và biến dạng ngang ε_trans = 100 με. Biết độ nhạy ngang (transverse sensitivity) của gauge là 1%. Giá trị biến dạng biểu kiến mà strain gauge cảm nhận được là bao nhiêu?",
    "options": [
      "50 με",
      "51 με",
      "50.5 με",
      "150 με"
    ],
    "answers": [
      1
    ],
    "explanation": "ε_cảm nhận = 50 + 1% × 100 = 51 με.",
    "source": "Ngân hàng 200 câu (Ch.4 · C147)"
  },
  {
    "id": "m148",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một load cell cầu đầy đủ dùng 4 strain gauge R = 250 Ω, K = 2.0, dán trên thép (E = 210 GPa), cấp nguồn 10 V. Khi chịu ứng suất nén 100 kg/cm² (≈ 9.81 MPa), biến thiên điện trở tương đối Δ R / R xấp xỉ 93.4 × 10⁻⁶. Điện áp đầu ra của cầu đầy đủ là bao nhiêu?",
    "options": [
      "93.4 mV",
      "233.5 μV",
      "934 μV",
      "0.934 mV"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "ε = σ/E ≈ 46.7× 10⁻⁶ ⇒ Δ R/R = Kε ≈ 93.4× 10⁻⁶, suy ra V_o = V_B (Δ R)/(R) = 10 × 93.4 × 10⁻⁶ = 934 μV = 0.934 mV.",
    "source": "Ngân hàng 200 câu (Ch.4 · C148)"
  },
  {
    "id": "m149",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Khi sử dụng các điện trở cố định có sai số chế tạo (tolerance) trong mạch cầu Wheatstone mà không có mạch chỉnh điểm không (zero balance), điều gì xảy ra?",
    "options": [
      "Xuất hiện điện áp lệch không (zero offset voltage) ở đầu ra ngay cả khi tải trọng bằng 0",
      "Sai số chế tạo điện trở luôn tự triệt tiêu về 0 trong cầu 1/4",
      "Làm tăng độ nhạy lên vô hạn",
      "Có thể gây sai số quy đổi tương đương một tải trọng giả khá lớn"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Sai số điện trở làm cầu mất cân bằng tại trạng thái nghỉ, gây zero offset.",
    "source": "Ngân hàng 200 câu (Ch.4 · C149)"
  },
  {
    "id": "m150",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Vì sao không nên dán strain gauge tại vùng có gradien ứng suất lớn (như ngay sát mép lỗ khoét tập trung ứng suất)?",
    "options": [
      "Kết quả đo trung bình sẽ thấp hơn giá trị ứng suất cực đại thực tế tại điểm tập trung ứng suất",
      "Vì strain gauge có kích thước hữu hạn nên chỉ đo được giá trị biến dạng trung bình trên diện tích lưới dán",
      "Vì keo epoxy không dính được lên bề mặt có ứng suất lớn",
      "Vì điện trở của strain gauge biến thành vô cực"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Kích thước hữu hạn khiến strain gauge chỉ đo biến dạng trung bình trên vùng dán.",
    "source": "Ngân hàng 200 câu (Ch.4 · C150)"
  },
  {
    "id": "m151",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Ngoài strain gauge, mạch cầu Wheatstone còn được dùng để đo tín hiệu từ loại cảm biến điện trở nào khác?",
    "options": [
      "Nhiệt điện trở kim loại (RTD) và Thermistor",
      "Cảm biến áp suất và cảm biến lực kiểu điện trở (flex sensor)",
      "Cặp nhiệt điện (Thermocouple) tự phát áp",
      "Quang điện trở (Photoresistor / LDR)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Cặp nhiệt điện là cảm biến phát áp, không đo bằng cầu điện trở Wheatstone.",
    "source": "Ngân hàng 200 câu (Ch.4 · C151)"
  },
  {
    "id": "m152",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi mạch cầu Wheatstone được xây dựng từ các tụ điện hoặc cuộn cảm (để đo cảm biến điện dung hoặc điện cảm), nguồn kích thích và cách đo phải thay đổi như thế nào?",
    "options": [
      "Đo sự thay đổi cả biên độ và pha của tín hiệu đầu ra",
      "Vẫn dùng nguồn kích thích pin DC 5 V như cầu điện trở thuần",
      "Chỉ đo được bằng ampe kế một chiều",
      "Phải dùng nguồn kích thích xoay chiều (AC) có tần số phù hợp thay cho nguồn DC"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Cầu điện dung/điện cảm phải kích thích bằng nguồn AC và đo biên độ + pha.",
    "source": "Ngân hàng 200 câu (Ch.4 · C152)"
  },
  {
    "id": "m153",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong mạch cầu đầy đủ (Full-bridge) gồm 4 strain gauge đối xứng có điện trở R, tổng trở kháng ra nhìn từ hai đầu đo V_o bằng bao nhiêu (khi nguồn V_B lý tưởng)?",
    "options": [
      "Bằng 2R",
      "Bằng 0 Ω",
      "Bằng R",
      "Bằng 4R"
    ],
    "answers": [
      2
    ],
    "explanation": "Nguồn V_B lý tưởng nối tắt khi tính trở kháng ra, hai nhánh song song mắc nối tiếp cho (R//R) + (R//R) = R/2 + R/2 = R.",
    "source": "Ngân hàng 200 câu (Ch.4 · C153)"
  },
  {
    "id": "m154",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Một dầm công-xôn (cantilever beam) chịu uốn xuống dưới: mặt trên của dầm chịu kéo và mặt dưới chịu nén cùng độ lớn biến dạng ε. Nếu dán 2 strain gauge ở mặt trên (chịu kéo +Δ R) và 2 strain gauge ở mặt dưới (chịu nén -Δ R) thành cầu đầy đủ, cặp gauge mặt trên phải đặt ở vị trí nào trên mạch cầu?",
    "options": [
      "Đặt ở hai nhánh đối diện nhau qua tâm cầu (ví dụ R₁ và R₃ theo thứ tự vòng tròn)",
      "Cặp gauge mặt dưới đặt ở hai nhánh đối diện còn lại (R₂ và R₄)",
      "Đặt ở hai nhánh cùng một vế cầu (ví dụ R₁ và R₂) để triệt tiêu nhau",
      "Không thể mắc 4 gauge của dầm uốn vào cùng một mạch cầu"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Hai phần tử cùng dấu đặt đối diện nhau qua tâm cầu (R₁, R₃); hai phần tử trái dấu đặt ở hai nhánh đối diện còn lại (R₂, R₄).",
    "source": "Ngân hàng 200 câu (Ch.4 · C154)"
  },
  {
    "id": "m155",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến lực (load cell) có thông số định mức: Độ nhạy toàn thang đo 2 mV/V, tải trọng định mức 100 kg, cấp nguồn kích thích V_B = 5 V. Điện áp đầu ra của load cell khi đặt tải 100 kg và khi đặt tải 40 kg là bao nhiêu?",
    "options": [
      "10 mV tại 100 kg",
      "20 mV tại 40 kg",
      "4 mV tại 40 kg",
      "2 mV tại 100 kg"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Tại 100 kg: 2 mV/V × 5 V = 10 mV; tại 40 kg: 10 × (40/100) = 4 mV.",
    "source": "Ngân hàng 200 câu (Ch.4 · C155)"
  },
  {
    "id": "m156",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Với load cell ở Câu 155 (đầu ra cực đại 10 mV tại 100 kg), nếu muốn đưa tín hiệu này vào ADC có dải 0 - 5 V của vi điều khiển, hệ số khuếch đại cần thiết của bộ khuếch đại đo lường (IA) là bao nhiêu?",
    "options": [
      "G = 1000",
      "G = 50",
      "G = 250",
      "G = 500"
    ],
    "answers": [
      3
    ],
    "explanation": "G = 5 V / 10 mV = 500.",
    "source": "Ngân hàng 200 câu (Ch.4 · C156)"
  },
  {
    "id": "m157",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Trong cấu hình cầu 1/2 (Half-bridge) với 1 active gauge (chịu biến dạng) và 1 dummy gauge (không chịu biến dạng) đặt ở nhánh liền kề trên cùng một vế cầu, công thức điện áp ra khi biến dạng nhỏ là gì?",
    "options": [
      "Độ nhạy tăng gấp 4 lần so với cầu 1/4",
      "Không bù được nhiệt độ",
      "Độ nhạy không tăng gấp đôi so với cầu 1/4, nhưng đạt được khả năng bù nhiệt độ",
      "Giống cầu 1/4: V_o ≈ V_B/4 (Δ R)/(R)"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "Chỉ có 1 active gauge nên độ nhạy như cầu 1/4, nhưng dummy gauge giúp bù nhiệt.",
    "source": "Ngân hàng 200 câu (Ch.4 · C157)"
  },
  {
    "id": "m158",
    "chapter": "c4",
    "hasCalc": false,
    "trap": true,
    "prompt": "Theo bài giảng me4511, vì sao không thể tăng tùy ý điện áp tham chiếu V_B cấp cho mạch cầu Wheatstone để tăng độ nhạy, và giải pháp khắc phục là gì?",
    "options": [
      "Có thể tăng đáng kể điện áp tham chiếu nếu cấp nguồn cho mạch cầu dưới dạng xung điện áp",
      "Vì tăng V_B quá lớn gây hiệu ứng tự tỏa nhiệt trên các điện trở strain gauge (P = V_B² / 4R)",
      "Vì tăng V_B làm độ nhạy của mạch cầu giảm về 0",
      "Khi strain gauge chịu nén cực đại, điện trở của bản thân gauge đạt giá trị thấp nhất (R - Δ R_max)"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Tăng V_B liên tục bị giới hạn bởi tỏa nhiệt; cấp nguồn xung giúp tăng V_B đỉnh mà vẫn giữ công suất trung bình thấp.",
    "source": "Ngân hàng 200 câu (Ch.4 · C158)"
  },
  {
    "id": "m159",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Xét đường cong quan hệ Ứng suất – Biến dạng (σ - ε) của kim loại, strain gauge được phép làm việc tin cậy trong vùng nào?",
    "options": [
      "Vùng phá hủy (Rupture) sau điểm bền cực đại (Ultimate strength)",
      "Nơi quan hệ σ = Eε là tuyến tính",
      "Trong vùng đàn hồi (Elastic zone), nằm dưới giới hạn đàn hồi (Elastic limit) và điểm chảy (Yield point)",
      "Vùng biến dạng dẻo vĩnh viễn"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Strain gauge làm việc tin cậy trong giới hạn đàn hồi tuyến tính.",
    "source": "Ngân hàng 200 câu (Ch.4 · C159)"
  },
  {
    "id": "m160",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Những IC chuyên dụng hoặc mạch giao tiếp nào thường đi sau load cell để đọc giá trị chính xác về vi điều khiển?",
    "options": [
      "Bộ khuếch đại đo lường (Instrumentation Amplifier — IA) kết hợp ADC độ phân giải cao (như Delta-Sigma 24-bit)",
      "Bộ Flash ADC 4-bit không cần khuếch đại",
      "Mạch lặp điện áp 1 đầu có trở kháng vào 100 Ω",
      "Bộ khuếch đại vi sai 3 Op-Amp có CMRR cao"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Tín hiệu load cell rất nhỏ nên cần IA có CMRR cao và ADC độ phân giải cao.",
    "source": "Ngân hàng 200 câu (Ch.4 · C160)"
  },
  {
    "id": "m161",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Nhóm cảm biến đo nhiệt độ phổ biến nào được tổng kết trong giáo trình và bài giảng Chương 5?",
    "options": [
      "Cặp nhiệt điện (Thermocouple)",
      "Cảm biến nhiệt độ IC bán dẫn (IC Sensor như LM35, AD590)",
      "Nhiệt điện trở kim loại (RTD — Resistance Temperature Detector)",
      "Nhiệt điện trở bán dẫn (Thermistor)"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Đủ 4 loại cảm biến nhiệt độ phổ biến.",
    "source": "Ngân hàng 200 câu (Ch.5 · C161)"
  },
  {
    "id": "m162",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về Nhiệt điện trở kim loại (RTD)?",
    "options": [
      "Đặc tuyến giữa điện trở và nhiệt độ gần như tuyến tính và rất ổn định dài hạn",
      "Là cảm biến tích cực (tự phát ra điện áp mV không cần nguồn kích thích ngoài)",
      "Có hệ số nhiệt điện trở dương (α > 0), tức là điện trở tăng khi nhiệt độ tăng",
      "Chế tạo từ kim loại tinh khiết như Platin (Pt), Đồng (Cu), Niken (Ni)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "RTD là cảm biến thụ động cần nguồn dòng kích thích ngoài.",
    "source": "Ngân hàng 200 câu (Ch.5 · C162)"
  },
  {
    "id": "m163",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Ký hiệu cảm biến PT100 có ý nghĩa gì?",
    "options": [
      "Có dải đo tối đa chỉ từ 0°C đến 100°C",
      "Phần tử cảm biến làm từ kim loại Platin (Pt)",
      "Có điện trở danh định là 100 Ω tại nhiệt độ 0°C",
      "Hệ số nhiệt tiêu chuẩn công nghiệp thường là α₀ = 0.00385 Ω/(Ω·°C)"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "PT100 đo được rộng hơn nhiều (-220°C đến 750°C), ký hiệu 100 là 100 Ω tại 0°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C163)"
  },
  {
    "id": "m164",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Vì sao RTD cần được kích thích bằng nguồn dòng không đổi thay vì nguồn áp trực tiếp, và cần lưu ý điều gì khi chọn giá trị dòng điện kích thích?",
    "options": [
      "Cấp dòng điện càng lớn (vài Ampe) thì phép đo PT100 càng chính xác vì không bao giờ bị tự tỏa nhiệt",
      "Trong điều kiện nước chảy hoặc dầu, hệ số tản nhiệt δ lớn hơn trong không khí tĩnh nên cho phép cấp dòng kích thích lớn hơn",
      "Dòng điện kích thích quá lớn sẽ gây ra hiệu ứng tự tỏa nhiệt (self-heating) làm tăng nhiệt độ chính cảm biến và gây sai số đo",
      "Nguồn dòng giúp điện áp đo trên RTD tỷ lệ trực tiếp với điện trở V = I · R (nếu dòng đủ nhỏ)"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Dòng quá lớn gây sai số tự tỏa nhiệt nghiêm trọng.",
    "source": "Ngân hàng 200 câu (Ch.5 · C164)"
  },
  {
    "id": "m165",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "So sánh 3 cấu hình đấu dây của RTD (2 dây, 3 dây, 4 dây), nhận định nào sau đây đúng?",
    "options": [
      "Cấu hình 2 dây cho độ chính xác cao hơn cấu hình 4 dây khi dây dài 100 m",
      "Cấu hình 2 dây không loại bỏ được ảnh hưởng điện trở dây dẫn, chỉ dùng khi dây ngắn hoặc không đòi hỏi độ chính xác cao",
      "Cấu hình 4 dây loại bỏ hoàn toàn ảnh hưởng điện trở dây dẫn (tách riêng 2 dây cấp dòng và 2 dây đo áp trở kháng cao), thường dùng trong phòng thí nghiệm",
      "Cấu hình 3 dây là cấu hình phổ biến nhất trong công nghiệp, cho phép loại bỏ ảnh hưởng của điện trở dây dẫn (khi các dây giống nhau)"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Cấu hình 4 dây chính xác nhất, không phải 2 dây.",
    "source": "Ngân hàng 200 câu (Ch.5 · C165)"
  },
  {
    "id": "m166",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Khi mắc RTD PT100 vào mạch cầu Wheatstone (ví dụ đo dải 0°C đến 100°C khiến R tăng từ 100 Ω lên khoảng 138.5 - 140 Ω), vấn đề gì xảy ra và cách khắc phục là gì?",
    "options": [
      "Do biến thiên tương đối Δ R / R lớn (tới ~ 40%), mạch cầu cân bằng đều nhánh sẽ bị phi tuyến mạnh",
      "Có thể giảm sai số phi tuyến bằng cách tăng tỷ số điện trở nhánh nối tiếp (k ≥ 10 hoặc lớn hơn) kết hợp khuếch đại/tăng nguồn xung, hoặc tuyến tính hóa bằng mạch tương tự/số",
      "Cầu Wheatstone với PT100 luôn tuyến tính hoàn toàn ở mọi dải nhiệt mà không cần hiệu chỉnh",
      "Có thể cấp nguồn xung chu kỳ ngắn để tăng điện áp đỉnh mà giữ công suất tỏa nhiệt trung bình (RMS) thấp"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Cầu cân bằng đều với PT100 bị phi tuyến mạnh do Δ R/R lớn.",
    "source": "Ngân hàng 200 câu (Ch.5 · C166)"
  },
  {
    "id": "m167",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đặc điểm nào sau đây thuộc về Nhiệt điện trở bán dẫn (Thermistor)?",
    "options": [
      "Chế tạo từ vật liệu gốm bán dẫn (các oxit kim loại thiêu kết như Mn₃O₄)",
      "Độ nhạy cao hơn rất nhiều lần so với RTD kim loại và kích thước có thể làm rất nhỏ",
      "Loại phổ biến nhất là NTC (Negative Temperature Coefficient) có điện trở giảm mạnh theo hàm mũ khi nhiệt độ tăng",
      "Có dải đo rộng hơn nhiều so với cặp nhiệt điện (đo được trên 1500°C)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Thermistor có dải đo hẹp hơn nhiều so với cặp nhiệt điện.",
    "source": "Ngân hàng 200 câu (Ch.5 · C167)"
  },
  {
    "id": "m168",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "So sánh Thermistor (NTC) và RTD (PT100), nhận định nào sau đây chính xác?",
    "options": [
      "RTD có độ nhạy tương đối (1/RdR/dT) lớn gấp 10 lần Thermistor",
      "Thermistor có đặc tuyến phi tuyến mạnh và kém ổn định theo thời gian hơn RTD",
      "Thermistor sau hiệu chuẩn có thể đạt độ chính xác rất cao (tới ± 0.01°C), nhưng dải đo hẹp hơn RTD (thường -80°C đến +120°C, tối đa khoảng 350°C)",
      "Thermistor có độ nhạy lớn hơn nhiều và kích thước nhỏ hơn, phù hợp đo ở vị trí hẹp hoặc đối tượng nhỏ"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Thermistor có độ nhạy cao hơn RTD nhiều lần.",
    "source": "Ngân hàng 200 câu (Ch.5 · C168)"
  },
  {
    "id": "m169",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về PTC Thermistor và Silistor theo giáo trình Sensors and Signal Conditioning?",
    "options": [
      "PTC không thể dùng trong bất kỳ mạch đo nhiệt độ nào",
      "Switching PTC thermistor thường làm từ gốm barium titanate, dùng làm bảo vệ quá nhiệt hoặc chuyển mạch",
      "Silistor dựa trên silicon pha tạp, có hệ số nhiệt dương khoảng +0.77%/°C, hay dùng để bù nhiệt cho linh kiện bán dẫn",
      "Mọi PTC thermistor đều có điện trở giảm khi nhiệt độ tăng"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "PTC có hệ số nhiệt dương (điện trở tăng khi nhiệt độ tăng).",
    "source": "Ngân hàng 200 câu (Ch.5 · C169)"
  },
  {
    "id": "m170",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phương trình xấp xỉ Steinhart-Hart dùng cho Thermistor NTC có dạng và đặc điểm nào?",
    "options": [
      "1/T = a + bln(R) + c[ln(R)]³",
      "Nhiệt độ T trong công thức bắt buộc phải tính theo đơn vị Kelvin (K)",
      "Cần biết ít nhất 3 cặp điểm hiệu chuẩn (R₁, T₁), (R₂, T₂), (R₃, T₃) để xác định 3 hằng số a, b, c",
      "Nhiệt độ T trong công thức tính trực tiếp theo độ Celsius (°C)"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Steinhart-Hart bắt buộc tính T bằng Kelvin.",
    "source": "Ngân hàng 200 câu (Ch.5 · C170)"
  },
  {
    "id": "m171",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cặp nhiệt điện (Thermocouple) hoạt động dựa trên hiệu ứng vật lý nào?",
    "options": [
      "Sự thay đổi điện trở theo chiều dài dây dẫn",
      "Là cảm biến tích cực (tự phát áp mV, không cần nguồn nuôi ngoài)",
      "Hiệu ứng Seebeck: hai dây kim loại khác bản chất nối thành vòng kín, khi hai mối nối ở hai nhiệt độ khác nhau (T₁ ≠ T₂) sẽ sinh ra sức điện động nhiệt điện",
      "Hiệu ứng áp điện khi nén tinh thể"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Cặp nhiệt điện dựa trên hiệu ứng Seebeck và tự phát áp.",
    "source": "Ngân hàng 200 câu (Ch.5 · C171)"
  },
  {
    "id": "m172",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Định luật nhiệt độ dây dẫn (Law of leadwire temperatures / Homogeneous circuits) của cặp nhiệt điện phát biểu điều gì?",
    "options": [
      "Phải bọc cách nhiệt toàn bộ chiều dài dây dẫn ở cùng một nhiệt độ nếu không điện áp sẽ bằng 0",
      "Phân bố nhiệt độ dọc theo thân các dây dẫn ở giữa hai mối nối không ảnh hưởng đến điện áp đo được",
      "Nhiệt độ môi trường dọc dây dẫn càng cao thì sức điện động càng tăng gấp đôi",
      "Điện áp nhiệt điện sinh ra chỉ phụ thuộc vào nhiệt độ tại hai mối nối (T₁ và T₂)"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Điện áp chỉ phụ thuộc nhiệt độ tại hai mối nối.",
    "source": "Ngân hàng 200 câu (Ch.5 · C172)"
  },
  {
    "id": "m173",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Định luật kim loại trung gian (Law of intermediate leadwire metals) trong mạch cặp nhiệt điện có ý nghĩa thực tiễn gì?",
    "options": [
      "Mắc thêm dây đồng luôn làm đảo dấu điện áp ra dù hai đầu nối cùng nhiệt độ",
      "Nhờ định luật này, ta có thể đấu nối trực tiếp vôn kế đo áp vào mạch cặp nhiệt điện",
      "Có thể mắc thêm kim loại thứ ba (như dây đồng của vôn kế) vào mạch đo mà không làm sai lệch điện áp nhiệt điện",
      "Điều kiện bắt buộc là hai mối nối mới tạo ra với kim loại thứ ba phải có cùng một nhiệt độ (T₃ = T₄)"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Mắc thêm vôn kế dây đồng không gây sai số nếu hai mối nối mới cùng nhiệt độ.",
    "source": "Ngân hàng 200 câu (Ch.5 · C173)"
  },
  {
    "id": "m174",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Vì sao cặp nhiệt điện bắt buộc phải có khâu tham chiếu hoặc bù đầu lạnh (Cold Junction Compensation — CJC)?",
    "options": [
      "Vì cặp nhiệt điện chỉ đo chênh lệch nhiệt độ giữa đầu đo (đầu nóng) và đầu tham chiếu (đầu lạnh), không đo trực tiếp nhiệt độ tuyệt đối",
      "Có thể bù bằng cách giữ đầu lạnh ở 0°C (bình nước đá) hoặc đo nhiệt độ đầu lạnh bằng cảm biến khác (như NTC, IC sensor) rồi cộng bù điện áp",
      "Vì cặp nhiệt điện không tạo ra điện áp nếu đầu nóng ở trên 100°C",
      "Nếu nhiệt độ môi trường tại đầu lạnh thay đổi mà không bù, kết quả đo nhiệt độ đầu nóng sẽ bị sai lệch tương ứng"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Cặp nhiệt điện chỉ đo hiệu nhiệt độ nên cần bù đầu lạnh.",
    "source": "Ngân hàng 200 câu (Ch.5 · C174)"
  },
  {
    "id": "m175",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong thực tế thiết kế mạch đo cặp nhiệt điện, IC chuyên dụng nào được nêu trong tài liệu để thực hiện khuếch đại và bù đầu lạnh (CJC)?",
    "options": [
      "HCTL-2016",
      "LM741 (tự động bù đầu lạnh bằng phần cứng nội)",
      "LT1025 (bù đầu lạnh cho các loại E, J, K, R, S, T)",
      "AD594 (cho loại J) và AD595 (cho loại K)"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "HCTL-2016 dùng cho encoder, LM741 là Op-Amp thường không tích hợp CJC.",
    "source": "Ngân hàng 200 câu (Ch.5 · C175)"
  },
  {
    "id": "m176",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Nhận xét nào sau đây đúng về các dạng đầu đo (junction types) của cặp nhiệt điện trong công nghiệp?",
    "options": [
      "Khi dải đo rất rộng, thay vì dùng đa thức xấp xỉ bậc quá cao, nên chia nhỏ thành nhiều khoảng nhiệt độ và dùng đa thức bậc thấp cho mỗi khoảng",
      "Đầu đo hở (Exposed junction) có thời gian đáp ứng nhanh nhất nhưng dễ hỏng trong môi trường ăn mòn",
      "Đầu đo bọc kín dày luôn có tốc độ đáp ứng nhanh hơn đầu đo hở",
      "Đầu đo bọc kín cách ly (Enclosed / Ungrounded junction) dùng trong môi trường ăn mòn hoặc cần cách ly điện, thường dùng bột cách điện dẫn nhiệt như MgO, Al₂O₃"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Đầu đo hở đáp ứng nhanh hơn đầu đo bọc kín.",
    "source": "Ngân hàng 200 câu (Ch.5 · C176)"
  },
  {
    "id": "m177",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đặc điểm nào đúng khi so sánh Cảm biến nhiệt độ IC bán dẫn (như LM35, AD590, TMP03/TMP04) với các nhóm cảm biến nhiệt khác?",
    "options": [
      "Có thể đo trực tiếp nhiệt độ ngọn lửa lên đến 1600°C",
      "Đầu ra tuyến tính sẵn (ví dụ LM35 cho 10 mV/°C, AD590 xuất dòng 1 μA/K) nên rất dễ ghép nối vi điều khiển",
      "Có dải đo nhiệt độ hẹp nhất (thường -55°C đến +150°C) do giới hạn của vật liệu bán dẫn và vỏ bọc",
      "TMP03/TMP04 tích hợp bộ điều biến sigma-delta cho đầu ra dạng tỷ lệ xung số (mark-space ratio) không phụ thuộc tần số clock"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "IC sensor chỉ đo tối đa khoảng 150°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C177)"
  },
  {
    "id": "m178",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Xét hình dạng đường đặc tuyến vào – ra của 4 cảm biến nhiệt độ phổ biến (Thermocouple, RTD, Thermistor, IC Sensor), nhận định nào sau đây đúng?",
    "options": [
      "Thermocouple có đường đặc tuyến V(T) đồng biến (tăng theo T) và phi tuyến nhẹ",
      "Thermistor (NTC) có đường đặc tuyến R(T) giảm dốc mạnh theo hàm mũ khi T tăng",
      "IC Sensor có đường đặc tuyến V(T) hoặc I(T) giảm dần về 0 khi T tăng",
      "RTD có đường đặc tuyến R(T) tăng gần như tuyến tính theo T"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "IC sensor có đầu ra tăng tuyến tính theo nhiệt độ.",
    "source": "Ngân hàng 200 câu (Ch.5 · C178)"
  },
  {
    "id": "m179",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến PT100 có R₀ = 100 Ω tại 0°C và hệ số nhiệt α₀ = 0.00385 Ω/(Ω·°C). Theo công thức tuyến tính R = R₀[1 + α₀(T - T₀)], giá trị điện trở tại 100°C và độ nhạy S của cảm biến là bao nhiêu?",
    "options": [
      "R₁00 = 103.85 Ω",
      "Độ nhạy S = 0.385 Ω/°C",
      "Độ nhạy S = 3.85 Ω/°C",
      "R₁00 = 138.5 Ω"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "R₁00 = 100(1 + 0.00385 × 100) = 138.5 Ω; S = 100 × 0.00385 = 0.385 Ω/°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C179)"
  },
  {
    "id": "m180",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến PT100 (R₀ = 100 Ω, α₀ = 0.00385 Ω/(Ω·°C)) đo được giá trị điện trở là R = 119.25 Ω. Nhiệt độ đo được tương ứng bằng bao nhiêu?",
    "options": [
      "50°C",
      "323.15 K",
      "19.25°C",
      "100°C"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "T = (119.25 - 100) / (100 × 0.00385) = 19.25 / 0.385 = 50°C = 323.15 K.",
    "source": "Ngân hàng 200 câu (Ch.5 · C180)"
  },
  {
    "id": "m181",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến PT100 (R ≈ 100 Ω) có hệ số tản nhiệt δ = 6 mW/K trong không khí và δ = 100 mW/K trong nước. Để sai số do hiệu ứng tự tỏa nhiệt không vượt quá Δ T_max = 0.1°C, dòng điện tối đa cho phép đi qua cảm biến trong không khí và trong nước là bao nhiêu?",
    "options": [
      "10 mA trong nước",
      "10 mA trong không khí",
      "Khoảng 2.45 mA trong không khí",
      "2.45 mA trong nước"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Không khí: √(0.1 × 0.006 / 100) ≈ 2.45 mA; Nước: √(0.1 × 0.1 / 100) = 10 mA.",
    "source": "Ngân hàng 200 câu (Ch.5 · C181)"
  },
  {
    "id": "m182",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến PT1000 có R₀ = 1000 Ω tại 0°C, α₀ = 0.00385 Ω/(Ω·°C), hệ số tản nhiệt δ = 7 mW/K. Nếu cho dòng điện I = 1 mA chạy qua khi cảm biến đang ở nhiệt độ 0°C, độ tăng nhiệt độ do tự tỏa nhiệt Δ T bằng bao nhiêu?",
    "options": [
      "≈ 0.143°C",
      "1 mW công suất tiêu tán trên cảm biến",
      "0.014°C",
      "1.43°C"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "P = (10⁻³)² × 1000 = 1 mW; Δ T = 1 mW / (7 mW/K) ≈ 0.143°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C182)"
  },
  {
    "id": "m183",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến PT100 (α₀ = 0.00385 Ω/(Ω·°C) tại 0°C) khi dùng phương pháp kích thích dòng không đổi I = V_r/R_r với V_r = 5 V, mắc nối tiếp với điện trở chuẩn R_r. Để đạt độ nhạy điện áp ra S = 1 mV/°C (tức I R₀ α₀ = 1 mV/°C), giá trị điện trở R_r cần chọn là bao nhiêu?",
    "options": [
      "1925 Ω (chọn chuẩn ≈ 1.93 kΩ)",
      "Dòng điện qua cảm biến xấp xỉ 2.6 mA",
      "100 Ω",
      "5000 Ω"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "R_r = (V_r R₀ α₀)/(S) = (5 × 100 × 0.00385)/(0.001) = 1925 Ω; I = 5 / 1925 ≈ 2.6 mA.",
    "source": "Ngân hàng 200 câu (Ch.5 · C183)"
  },
  {
    "id": "m184",
    "chapter": "c6",
    "hasCalc": true,
    "trap": true,
    "prompt": "Khi dùng mạch đo RTD kiểu 2 dây với cảm biến PT100 (độ nhạy 0.385 Ω/°C) nối với bộ đo bằng 2 dây đồng có điện trở tổng cộng của cả 2 dây là R_dây = 1.54 Ω. Nếu bộ đo không bù điện trở dây dẫn, sai số nhiệt độ đọc được là bao nhiêu?",
    "options": [
      "-4°C",
      "0°C",
      "+1.54°C",
      "+4°C (đọc cao hơn thực tế 4°C)"
    ],
    "answers": [
      3
    ],
    "explanation": "Δ T_sai số = 1.54 / 0.385 = +4°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C184)"
  },
  {
    "id": "m185",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một Thermistor NTC có R₀ = 10 kΩ tại T₀ = 25°C (298.15 K) và hằng số β = 3600 K. Theo công thức độ nhạy tương đối S = 1/RdR/dT = -(β)/(T²), độ nhạy tương đối của thermistor này tại nhiệt độ phòng T = 300 K bằng bao nhiêu?",
    "options": [
      "+4%/K",
      "-4%/K (-0.04 K⁻¹)",
      "-12%/K",
      "-3%/K"
    ],
    "answers": [
      1
    ],
    "explanation": "S = -3600 / 300² = -0.04 K⁻¹ = -4%/K.",
    "source": "Ngân hàng 200 câu (Ch.5 · C185)"
  },
  {
    "id": "m186",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một Thermistor NTC có R₀ = 10 kΩ tại 25°C (298.15 K) và β = 3500 K. Tại nhiệt độ 50°C (323.15 K), điện trở R_T của thermistor bằng bao nhiêu?",
    "options": [
      "Giảm xuống thấp hơn nhiều so với 10 kΩ",
      "≈ 24.8 kΩ",
      "10 kΩ",
      "≈ 4.03 kΩ"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "R = 10 000 · e³500(1/323.15 - 1/298.15) = 10 000 · e^-0.908 ≈ 4.03 kΩ.",
    "source": "Ngân hàng 200 câu (Ch.5 · C186)"
  },
  {
    "id": "m187",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Theo thông số của Thermistor 44004 (YSI Inc.), thông số nào sau đây đúng?",
    "options": [
      "Hệ số tự tỏa nhiệt trong không khí (1.0°C/mW) lớn hơn trong dầu (0.13°C/mW)",
      "Độ ổn định trong 12 tháng tại 25°C kém hơn ± 10°C",
      "Hằng số thời gian đáp ứng trong dầu (< 1.0 s) nhanh hơn rất nhiều so với trong không khí tĩnh (10 s)",
      "Điện trở tại 25°C là 2252 Ω, dải đo điển hình -80°C đến +120°C (nhiệt độ làm việc tối đa theo datasheet là 150°C)"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Độ ổn định tại 25°C trong 12 tháng của 44004 là < 0.02°C (lưu ý slide me4511 in nhầm tối đa 250°C và < 60 s, theo datasheet chuẩn của YSI 44004 là 150°C và 10 s).",
    "source": "Ngân hàng 200 câu (Ch.5 · C187)"
  },
  {
    "id": "m188",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một Thermistor NTC có hệ số tự tỏa nhiệt là 1.0°C/mW trong không khí tĩnh (tương đương δ = 1 mW/K). Nếu công suất điện tiêu tán trên thermistor là P = 2.5 mW, nhiệt độ của thermistor tự nóng lên thêm bao nhiêu so với môi trường?",
    "options": [
      "25°C",
      "0.4°C",
      "2.5°C",
      "0.25°C"
    ],
    "answers": [
      2
    ],
    "explanation": "Δ T = 2.5 mW × 1.0°C/mW = 2.5°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C188)"
  },
  {
    "id": "m189",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Khi hiệu chuẩn một Thermistor bằng phương trình Steinhart-Hart, người ta đo được 3 điểm (0°C, 7355 Ω), (40°C, 1200 Ω) và (70°C, 394.5 Ω). Trước khi lập hệ 3 phương trình tìm a, b, c, các giá trị nhiệt độ phải được chuyển sang giá trị nào?",
    "options": [
      "Giữ nguyên 0, 40, 70 để thay vào vế trái 1/T",
      "Tính ln(R) cho các giá trị điện trở",
      "Lấy nghịch đảo 1/T theo đơn vị K⁻¹",
      "273.15 K, 313.15 K và 343.15 K"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Steinhart-Hart dùng nhiệt độ tuyệt đối Kelvin và ln(R).",
    "source": "Ngân hàng 200 câu (Ch.5 · C189)"
  },
  {
    "id": "m190",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cặp nhiệt điện loại K có hệ số Seebeck xấp xỉ S ≈ 41 μV/°C. Nếu đầu nóng ở 200°C và đầu lạnh (tham chiếu) ở nhiệt độ phòng 25°C, điện áp đầu ra đo được xấp xỉ bằng bao nhiêu?",
    "options": [
      "1.025 mV",
      "7175 μV",
      "7.175 mV",
      "8.2 mV"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "V = 41 μV/°C × (200 - 25) = 41 × 175 = 7175 μV = 7.175 mV.",
    "source": "Ngân hàng 200 câu (Ch.5 · C190)"
  },
  {
    "id": "m191",
    "chapter": "c6",
    "hasCalc": true,
    "trap": true,
    "prompt": "Cũng cặp nhiệt điện loại K (S ≈ 41 μV/°C) ở Câu 190: giả sử hệ thống đo quên thực hiện bù đầu lạnh (mặc định coi đầu lạnh ở 0°C trong khi thực tế đầu lạnh đang ở 25°C). Nếu đầu nóng đang ở 200°C, nhiệt độ hiển thị bị sai lệch thành bao nhiêu?",
    "options": [
      "200°C",
      "25°C",
      "175°C (thấp hơn thực tế 25°C)",
      "225°C"
    ],
    "answers": [
      2
    ],
    "explanation": "Đo được chênh lệch 175°C so với 0°C giả định, tức hiển thị 175°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C191)"
  },
  {
    "id": "m192",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Theo nguyên lý bù đầu lạnh điện tử dùng mạch cầu chứa Thermistor NTC (như Example 6.3 trong Sensors and Signal Conditioning), mạch cầu tạo ra điện áp bù V_b có tính chất gì?",
    "options": [
      "Làm cho nhiệt độ thực tế của đầu lạnh tự động giảm xuống 0°C bằng hiệu ứng Peltier",
      "Điện áp V_b biến thiên theo nhiệt độ môi trường T_a tại đầu lạnh với độ dốc xấp xỉ hệ số Seebeck của cặp nhiệt điện (nhưng ngược dấu với sự sụt áp của đầu lạnh)",
      "Chỉ bù được khi nhiệt độ đầu nóng bằng 0°C",
      "Cộng nối tiếp điện áp V_b vào mạch vòng đo để kết quả tổng V tương ứng như khi đầu lạnh được giữ cố định ở 0°C"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Bù đầu lạnh điện tử cộng thêm điện áp bù tương đương, không làm lạnh vật lý đầu nối.",
    "source": "Ngân hàng 200 câu (Ch.5 · C192)"
  },
  {
    "id": "m193",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến nhiệt độ dạng mạch tích hợp IC (ví dụ AD590) hoạt động như một nguồn dòng tỷ lệ với nhiệt độ tuyệt đối với độ nhạy 1 μA/K. Tại nhiệt độ 27°C (300.15 K), dòng điện chạy qua cảm biến và điện áp rơi trên điện trở tải 10 kΩ mắc nối tiếp với nó bằng bao nhiêu?",
    "options": [
      "Dòng điện là 27 μA",
      "Điện áp trên điện trở 10 kΩ là ≈ 3.0015 V",
      "Điện áp trên điện trở 10 kΩ là 0.27 V",
      "Dòng điện ≈ 300.15 μA"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "I = 300.15 μA; V = 300.15 × 10⁻⁶ × 10⁴ = 3.0015 V.",
    "source": "Ngân hàng 200 câu (Ch.5 · C193)"
  },
  {
    "id": "m194",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cảm biến TMP03 xuất ra tín hiệu xung có thời gian mức cao T₁ = 10 ms và thời gian mức thấp T₂ = 20 ms. Theo công thức trong giáo trình T(°C) = 235 - (400 T₁)/(T₂), nhiệt độ đo được là bao nhiêu?",
    "options": [
      "-35°C",
      "155°C",
      "35°C",
      "215°C"
    ],
    "answers": [
      2
    ],
    "explanation": "T = 235 - 400 × (10/20) = 235 - 200 = 35°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C194)"
  },
  {
    "id": "m195",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Trong mạch đo cặp nhiệt điện có điện áp ra chỉ vài mV (cỡ μV/°C), cần lưu ý gì khi ghép nối với vi điều khiển có ADC 10-bit (V_REF = 5 V)?",
    "options": [
      "Bắt buộc phải qua bộ khuếch đại vi sai / bộ khuếch đại đo lường có độ lợi lớn và trôi offset thấp trước khi đưa vào ADC",
      "Có thể nối thẳng không cần khuếch đại vẫn đạt độ phân giải 0.01°C",
      "Dùng Op-Amp khuếch đại với độ lợi khoảng 200 - 500 kết hợp bù đầu lạnh",
      "Nếu nối trực tiếp 7 mV vào ADC 10-bit (1 LSB ≈ 4.88 mV) thì chỉ đọc được 1 đến 2 mức số, sai số lượng tử hóa cực lớn"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Tín hiệu mV quá nhỏ so với 1 LSB của ADC 10-bit 5V nên bắt buộc phải khuếch đại.",
    "source": "Ngân hàng 200 câu (Ch.5 · C195)"
  },
  {
    "id": "m196",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Tại sao ở Thermistor NTC, trong mạch chia áp đơn giản nối tiếp với một điện trở cố định R_s, người ta thường chọn R_s gần bằng giá trị điện trở của thermistor tại nhiệt độ giữa của dải đo?",
    "options": [
      "Biến thermistor NTC thành cặp nhiệt điện",
      "Giúp tuyến tính hóa một phần đặc tuyến điện áp đầu ra V_out(T) quanh vùng làm việc giữa dải",
      "Đạt độ nhạy điện áp thay đổi theo nhiệt độ tốt ở tâm dải đo",
      "Làm cho thermistor tự tỏa nhiệt mạnh nhất có thể"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Chọn điện trở nối tiếp bằng giá trị thermistor ở giữa dải giúp tuyến tính hóa tốt quanh vùng đó.",
    "source": "Ngân hàng 200 câu (Ch.5 · C196)"
  },
  {
    "id": "m197",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi đo nhiệt độ bề mặt một ống kim loại nhỏ hoặc linh kiện điện tử công suất nhỏ, vì sao Thermistor hạt nhỏ (bead) hoặc cặp nhiệt điện dây mảnh thường được ưu tiên hơn RTD công nghiệp bọc vỏ thép dày?",
    "options": [
      "Có hằng số thời gian nhiệt nhỏ nên tốc độ đáp ứng nhanh hơn",
      "Vì thermistor có giá trị điện trở luôn bằng 0 Ω",
      "Có kích thước rất nhỏ và khối lượng nhiệt bé nên giảm thiểu hiệu ứng tải nhiệt (ít làm nguội đối tượng cần đo)",
      "Vì RTD không thể đo được nhiệt độ dưới 500°C"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Kích thước và khối lượng nhiệt nhỏ giúp giảm hiệu ứng tải nhiệt và tăng tốc độ đáp ứng.",
    "source": "Ngân hàng 200 câu (Ch.5 · C197)"
  },
  {
    "id": "m198",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến PT100 (R₀ = 100 Ω, α₀ = 0.00385 Ω/(Ω·°C)) được cấp dòng I = 1 mA (đã kiểm tra không gây tự tỏa nhiệt đáng kể). Khi đo ở 20°C, điện áp rơi trên hai đầu cảm biến là bao nhiêu?",
    "options": [
      "0.1077 V",
      "100 mV",
      "138.5 mV",
      "107.7 mV"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "R₂0 = 100(1 + 0.00385 × 20) = 107.7 Ω; V = 1 mA × 107.7 Ω = 107.7 mV = 0.1077 V.",
    "source": "Ngân hàng 200 câu (Ch.5 · C198)"
  },
  {
    "id": "m199",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cho một PT100 có R₀ = 100 Ω tại 0°C, α₀ = 0.00385 Ω/(Ω·°C). Tại 25°C, giá trị điện trở R₂5 và hệ số nhiệt tương đối tại 25°C (α₂5 = (α₀)/(1 + 25α₀)) lần lượt bằng bao nhiêu?",
    "options": [
      "α₂5 ≈ 0.00351 Ω/(Ω·°C)",
      "R₂5 = 109.625 Ω",
      "α₂5 = 0.00385 Ω/(Ω·°C)",
      "R₂5 = 125 Ω"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "R₂5 = 100(1 + 0.00385× 25) = 109.625 Ω; α₂5 = (0.00385)/(1 + 0.09625) ≈ 0.00351 Ω/(Ω·°C).",
    "source": "Ngân hàng 200 câu (Ch.5 · C199)"
  },
  {
    "id": "m200",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi cần lựa chọn cảm biến nhiệt độ cho lò nung công nghiệp hoạt động liên tục ở dải nhiệt độ 800°C - 1100°C, cảm biến nào không thể sử dụng trực tiếp trong lòng lò?",
    "options": [
      "RTD PT100 tiêu chuẩn (vượt quá dải đo 750°C)",
      "Thermistor NTC thông thường vì giới hạn tối đa khoảng 120°C - 350°C",
      "Cặp nhiệt điện (Thermocouple) chịu nhiệt cao",
      "IC Sensor (LM35, AD590) vì giới hạn tối đa khoảng 150°C"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Chỉ cặp nhiệt điện chịu nhiệt cao mới dùng được ở 800 - 1100°C.",
    "source": "Ngân hàng 200 câu (Ch.5 · C200)"
  },
  {
    "id": "r001",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Ưu điểm nổi bật của cảm biến thông minh (Smart sensor) so với cảm biến truyền thống là:",
    "options": [
      "Xử lý và truyền dữ liệu số trực tiếp",
      "Không cần nguồn nuôi để hoạt động",
      "Luôn có giá thành rẻ hơn cảm biến analog cơ bản",
      "Không bao giờ cần hiệu chuẩn trong suốt vòng đời"
    ],
    "answers": [
      0
    ],
    "explanation": "Cảm biến thông minh tích hợp mạch xử lý tín hiệu/MCU và giao tiếp số (chuẩn IEEE 1451), cho phép xử lý tại chỗ và truyền dữ liệu số trực tiếp chống nhiễu tốt hơn.",
    "source": "Đề thi 27/01/2026 (M02 C16 / M06 C12)"
  },
  {
    "id": "r002",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong hệ thống cơ điện tử, cảm biến dạng nhị phân (binary sensors / digital ON-OFF) phù hợp cho mục đích nào?",
    "options": [
      "Đo định lượng chính xác lực kéo hoặc mô-men xoắn liên tục",
      "Thiết bị phát hiện sự kiện hoặc thiết bị an toàn",
      "Theo dõi liên tục sự thay đổi nhiệt độ trong phòng thí nghiệm",
      "Làm công tắc hành trình (end stops)"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Cảm biến nhị phân chỉ xuất 2 trạng thái ON/OFF nên dùng tốt làm công tắc hành trình, phát hiện sự kiện hoặc khóa liên động an toàn — không dùng để đo định lượng liên tục.",
    "source": "Đề thi 27/01/2026 (M02 C19 / M06 C18)"
  },
  {
    "id": "r003",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đối với module cảm biến điện trở (như LDR hoặc khí gas) có tích hợp bộ so sánh (comparator) và biến trở chỉnh ngưỡng (threshold), đầu ra DO (Digital Output) hoạt động theo nguyên lý nào?",
    "options": [
      "Chuyển đổi trạng thái giữa 0 và 1 khi đại lượng đo vượt qua ngưỡng thiết lập trước",
      "Xuất điện áp tương tự tỉ lệ thuận với nồng độ hoặc độ rọi",
      "Tự động chỉnh điện trở cảm biến để bù trừ sai số nhiệt độ",
      "Thay đổi tần số xung đầu ra tỉ lệ với giá trị điện trở cảm biến"
    ],
    "answers": [
      0
    ],
    "explanation": "Chân DO là đầu ra số lấy từ mạch so sánh (comparator) đối chiếu điện áp cảm biến với điện áp đặt bởi biến trở ngưỡng; vượt ngưỡng sẽ lật trạng thái logic 0 ↔ 1. Điện áp tỉ lệ thuận nằm ở chân AO.",
    "source": "Đề thi 27/01/2026 (M02 C8 / M06 C7)"
  },
  {
    "id": "r004",
    "chapter": "c4",
    "hasCalc": false,
    "trap": true,
    "prompt": "Ưu điểm chính của cảm biến đầu ra dạng tần số khi truyền tín hiệu đi xa là:",
    "options": [
      "Không bao giờ xảy ra trễ pha khi truyền dẫn",
      "Tự động loại bỏ hoàn toàn mọi nguồn nhiễu mà không cần lọc",
      "Không cần cấp nguồn điện cho cảm biến hoạt động",
      "Không bị ảnh hưởng đáng kể bởi suy hao biên độ trên dây dẫn"
    ],
    "answers": [
      3
    ],
    "explanation": "Thông tin đo được mang trong tần số xung chứ không phải biên độ điện áp nên khi dây dẫn dài gây sụt áp/suy hao biên độ, tần số nhận được vẫn giữ nguyên.",
    "source": "Đề thi 27/01/2026 (M02 C2 / M06 C17)"
  },
  {
    "id": "r005",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến nào xuất tín hiệu trực tiếp dưới dạng xung tần số?",
    "options": [
      "Thermistor NTC",
      "RTD (nhiệt điện trở kim loại Pt100)",
      "Hall effect speed sensor (cảm biến tốc độ hiệu ứng Hall)",
      "Strain gauge (lá điện trở đo biến dạng)"
    ],
    "answers": [
      2
    ],
    "explanation": "Hall effect speed sensor tạo chuỗi xung khi răng bánh răng sắt từ quét qua đầu dò nên tần số xung tỉ lệ trực tiếp tốc độ quay. Strain gauge, RTD và Thermistor đều xuất biến thiên điện trở.",
    "source": "Đề thi 27/01/2026 (M02 C4 / M06 C10)"
  },
  {
    "id": "r006",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến quang điện khuếch tán (diffuse) phát hiện vật dựa trên nguyên lý nào?",
    "options": [
      "Nhiệt lượng bức xạ do vật tự phát ra",
      "Từ trường biến thiên do vật tạo ra",
      "Ánh sáng phát ra phản xạ trực tiếp từ bề mặt vật về đầu thu",
      "Dòng điện xoáy cảm ứng trên bề mặt vật kim loại"
    ],
    "answers": [
      2
    ],
    "explanation": "Chế độ diffuse đặt cả bộ phát và bộ thu chung một đầu; khi có vật đi vào vùng phát hiện, tia sáng phản xạ trực tiếp từ bề mặt vật quay lại mắt thu quang.",
    "source": "Đề thi 27/01/2026 (M02 C7 / M06 C16)"
  },
  {
    "id": "r007",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong cảm biến tiệm cận điện dung, khi vật thể có hằng số điện môi lớn hơn không khí đi vào vùng cảm biến sẽ xảy ra hiện tượng nào?",
    "options": [
      "Tần số/biên độ mạch dao động nội thay đổi làm kích hoạt ngõ ra",
      "Điện dung của đầu dò tăng lên",
      "Điện dung giảm mạnh làm cảm biến luôn tắt",
      "Điện áp mạch cấp nguồn sụt về 0 V"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Vật có hằng số điện môi ε lớn hơn không khí làm tăng điện dung C = εA/d của đầu dò, khiến mạch dao động nội thay đổi trạng thái và mạch kích hoạt xuất tín hiệu báo có vật.",
    "source": "Đề thi 27/01/2026 (M02 C15 / M06 C20)"
  },
  {
    "id": "r008",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một bộ ADC 12-bit có điện áp tham chiếu Vref = 3.3 V. Độ phân giải (1 LSB) xấp xỉ là:",
    "options": [
      "1.6 mV",
      "3.3 mV",
      "0.8 mV",
      "8.0 mV"
    ],
    "answers": [
      2
    ],
    "explanation": "1 LSB = Vref / 2¹² = 3.3 / 4096 ≈ 0.000806 V ≈ 0.8 mV.",
    "source": "Đề thi 27/01/2026 (M02 C11 / M06 C2)"
  },
  {
    "id": "r009",
    "chapter": "c5",
    "hasCalc": true,
    "trap": true,
    "prompt": "Một encoder gia tăng có 600 xung/vòng (PPR) và xuất tín hiệu xung vuông trên 2 kênh A và B lệch pha 90°. Độ phân giải góc lớn nhất đạt được là:",
    "options": [
      "0.15°",
      "0.30°",
      "0.60°",
      "0.075°"
    ],
    "answers": [
      0
    ],
    "explanation": "Ở chế độ giải mã quadrature 4X (đếm cả sườn lên và sườn xuống của cả 2 kênh A, B), số xung/vòng = 600 × 4 = 2400 → độ phân giải = 360° / 2400 = 0.15°.",
    "source": "Đề thi 27/01/2026 (M02 C14 / M06 C6)"
  },
  {
    "id": "r010",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu đúng khi đo tốc độ quay và giải mã chiều quay bằng encoder tương đối 2 kênh A, B:",
    "options": [
      "Thường dùng khối Timer / Counter của vi điều khiển để đếm xung",
      "Hai kênh A và B có cùng tần số và lệch pha nhau 90°",
      "Dùng bộ ADC để chuyển trực tiếp chuỗi xung vuông sang số góc",
      "Phân biệt chiều quay nhờ sự chênh lệch tần số giữa kênh A và B"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Vi điều khiển dùng Timer/Counter để đếm xung/đo chu kỳ. Hai kênh A, B luôn cùng tần số khi trục quay đều; chiều quay xác định bằng quan hệ sớm/trễ pha 90° (bẫy hay sai ở tài liệu Studocu!).",
    "source": "Đề thi 27/01/2026 (M02 C12) · Slide thầy An tr.151–153"
  },
  {
    "id": "r011",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong hệ thống đo lường điều khiển, vì sao tín hiệu từ bộ khuếch đại Op-Amp cần được chuẩn hóa để khớp với dải điện áp đầu vào của ADC?",
    "options": [
      "Đảm bảo Op-Amp luôn làm việc trong vùng bão hòa điện áp",
      "Giảm sai số lượng tử hóa tương đối so với dải tín hiệu hữu ích",
      "Tận dụng tối đa độ phân giải (resolution) sẵn có của bộ ADC",
      "Làm tăng tốc độ lấy mẫu (sampling rate) của bộ ADC"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Nếu tín hiệu quá nhỏ so với Vref của ADC, chỉ một phần nhỏ số mức lượng tử được dùng khiến sai số tương đối rất lớn. Chuẩn hóa vừa khít dải ADC giúp tận dụng toàn bộ N bit (không làm tăng fs hay gây bão hòa).",
    "source": "Đề thi 27/01/2026 (M02 C6 / M06 C11)"
  },
  {
    "id": "r012",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Một bộ ADC 8-bit đang số hóa tín hiệu Op-Amp trong dải 0–2.5 V. Giải pháp hiệu quả nhất để biểu diễn đại lượng tương tự mịn hơn (tăng độ phân giải) là:",
    "options": [
      "Sử dụng bộ ADC có số bit (N) lớn hơn",
      "Giảm điện áp nguồn cấp cho Op-Amp",
      "Thay Op-Amp bằng mạch chỉnh lưu tín hiệu",
      "Tăng hệ số khuếch đại của Op-Amp vượt quá 2.5 V"
    ],
    "answers": [
      0
    ],
    "explanation": "Tăng N từ 8-bit lên 10/12/16-bit làm giảm mạnh bước lượng tử 1 LSB. Tăng độ lợi Op-Amp vượt quá dải đầu vào sẽ gây cắt ngọn/bão hòa làm méo tín hiệu (lưu ý ảnh đề M06 C3 khoanh nhầm D!).",
    "source": "Đề thi 27/01/2026 (M02 C3 / M06 C3)"
  },
  {
    "id": "r013",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Cách phân biệt cảm biến Active (tích cực) và Passive (thụ động) theo hai giáo trình phổ biến trong môn ME4511:",
    "options": [
      "Theo Slide thầy An (Pallás-Areny): Active cần nguồn phụ bên ngoài (RTD, Strain gauge)",
      "Theo Slide thầy Tuấn (Fraden): Active tự sinh tín hiệu không cần nguồn ngoài (Thermocouple, Piezo)",
      "Hai bộ slide đều quy ước giống hệt nhau về tên gọi Active và Passive",
      "Cảm biến Passive theo cả hai slide đều là loại có mạch vi điều khiển bên trong"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Bẫy kinh điển nhất môn ME4511! Slide thầy An (tr.42) & Pallás-Areny định nghĩa NGƯỢC tên gọi với Slide thầy Tuấn (tr.4, chuẩn Fraden). Khi thi luôn đọc kỹ ngữ cảnh 'tự phát áp' vs 'cần nguồn nuôi'.",
    "source": "Slide thầy An tr.42 · Slide thầy Tuấn tr.4"
  },
  {
    "id": "r014",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Vì sao chuẩn truyền dòng 4–20 mA được ưa chuộng trong công nghiệp hơn chuẩn điện áp 0–10 V?",
    "options": [
      "Dễ phát hiện đứt dây hoặc mất nguồn vì trạng thái lỗi ứng với 0 mA khác hẳn mức đo thấp nhất 4 mA",
      "Chỉ hoạt động với dây dẫn ngắn dưới 1 m",
      "Ít bị suy hao/sụt áp khi kéo dây dài",
      "Chống nhiễu điện từ công nghiệp tốt hơn"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Chuẩn 4–20 mA có đủ 3 ưu điểm lớn: truyền xa không sụt áp (dòng trong mạch nối tiếp không đổi), chống nhiễu tốt và ngưỡng sống 4 mA giúp nhận biết ngay sự cố đứt dây (0 mA).",
    "source": "Slide thầy Tuấn tr.22–23 · Alciatore Ch.8"
  },
  {
    "id": "r015",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong hệ thống cảm biến thông minh chuẩn IEEE 1451, các khái niệm STIM và TEDS đóng vai trò gì?",
    "options": [
      "TEDS là tên một loại mạch cầu Wheatstone dùng cho Strain gauge",
      "TEDS là bảng dữ liệu điện tử lưu thông tin hiệu chuẩn và nhận dạng ngay trong cảm biến",
      "STIM là mô-đun giao tiếp cảm biến thông minh gồm cảm biến, xử lý tín hiệu và giao tiếp số",
      "STIM là cơ cấu chấp hành thủy lực công suất lớn"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "Theo chuẩn IEEE 1451 (Slide thầy An tr.57), STIM (Smart Transducer Interface Module) là khối giao tiếp thông minh và TEDS (Transducer Electronic Data Sheet) lưu sẵn dữ liệu hiệu chuẩn/nhận dạng để hệ thống tự cấu hình.",
    "source": "Slide thầy An tr.57"
  },
  {
    "id": "x001",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Theo quy ước trong Slide thầy An (giáo trình Pallás-Areny), cảm biến tích cực (Active / Modulating sensor) là loại:",
    "options": [
      "Chỉ xuất tín hiệu nhị phân 0 hoặc 1",
      "Cần nguồn năng lượng kích thích phụ từ bên ngoài để tạo ra tín hiệu đầu ra",
      "Tự sinh điện áp hoặc điện tích mà không cần nguồn phụ",
      "Luôn chỉ có đúng 2 dây kết nối"
    ],
    "answers": [
      1
    ],
    "explanation": "Slide thầy An (tr.42) & Pallás-Areny (tr.17) định nghĩa Active (modulating) = cần nguồn kích thích phụ (RTD, Strain gauge, Thermistor). Lưu ý Slide thầy Tuấn (theo Fraden) gọi ngược lại.",
    "source": "Slide thầy An tr.42 · Pallás-Areny tr.17"
  },
  {
    "id": "x002",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Theo quy ước trong Slide thầy Tuấn (giáo trình Fraden), cảm biến TỰ hoạt động không cần nguồn ngoài (dạng máy phát sinh Q/V/I) được gọi là:",
    "options": [
      "Cảm biến cân bằng (Null-type sensor)",
      "Cảm biến vi sai điện trở",
      "Cảm biến thụ động (Passive sensor)",
      "Cảm biến tích cực/chủ động (Active sensor)"
    ],
    "answers": [
      3
    ],
    "explanation": "Theo Fraden (Slide thầy Tuấn tr.4): Active = tự phát (Thermocouple, Piezo); Passive = cần nguồn ngoài (RTD, Strain gauge, Thermistor).",
    "source": "Slide thầy Tuấn tr.4 (Fraden)"
  },
  {
    "id": "x003",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Sai số xuất hiện do ma sát cơ khí hoặc hiện tượng từ trễ khiến đường chuẩn khi tăng và khi giảm không trùng nhau gọi là:",
    "options": [
      "Độ lặp lại (Repeatability)",
      "Độ trễ (Hysteresis)",
      "Độ phân giải (Resolution)",
      "Sai số lượng tử hóa (Quantization error)"
    ],
    "answers": [
      1
    ],
    "explanation": "Hysteresis (tính trễ) là độ lệch đầu ra ứng với cùng giá trị đầu vào khi tiếp cận từ hai chiều tăng dần và giảm dần.",
    "source": "Slide thầy An tr.48 · Regtien Ch.3"
  },
  {
    "id": "x004",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Một cảm biến nhiệt độ có các lần đo lặp lại đều nằm sát nhau ở 84.9–85.1°C trong khi nhiệt độ chuẩn là 80.0°C. Kết luận đúng là:",
    "options": [
      "Độ chính xác cao nhưng độ lặp lại thấp",
      "Cảm biến bị lỗi lượng tử hóa",
      "Cả độ chính xác và độ lặp lại đều rất cao",
      "Độ lặp lại (Precision) cao nhưng độ chính xác (Accuracy) thấp"
    ],
    "answers": [
      3
    ],
    "explanation": "Các kết quả tụ sát nhau → Precision/Repeatability cao; nhưng lệch xa giá trị chuẩn 80°C (sai số hệ thống ≈ +5°C) → Accuracy thấp.",
    "source": "Slide thầy An tr.46 · Regtien Ch.3"
  },
  {
    "id": "x005",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Mạch khuếch đại nào có lợi ích chính là không gây hiệu ứng tải lên cảm biến nhờ trở kháng vào rất lớn, trở kháng ra rất nhỏ và hệ số khuếch đại bằng +1?",
    "options": [
      "Mạch khuếch đại đảo (Inverting amplifier)",
      "Mạch đệm / lặp điện áp (Voltage follower / Buffer)",
      "Mạch so sánh vòng hở (Comparator)",
      "Mạch vi phân (Differentiator)"
    ],
    "answers": [
      1
    ],
    "explanation": "Voltage follower (mạch đệm) có Av = +1, Zin → ∞, Zout → 0, dùng để cách ly và phối hợp trở kháng giữa cảm biến và tải.",
    "source": "Slide thầy An tr.104 · Đề thi 27/01/2026 (M02 C9 / M06 C1)"
  },
  {
    "id": "x006",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong 4 kiến trúc ADC sau, loại nào thường có tốc độ chuyển đổi NHANH NHẤT (biến đổi tức thời trong 1 chu kỳ so sánh)?",
    "options": [
      "Delta-Sigma (ΔΣ) ADC",
      "Flash ADC (song song)",
      "Dual-Slope ADC (hai sườn xung)",
      "SAR ADC (xấp xỉ liên tiếp)"
    ],
    "answers": [
      1
    ],
    "explanation": "Flash ADC dùng 2ⁿ − 1 bộ so sánh làm việc song song nên tốc độ cực nhanh, nhưng tốn diện tích chip và công suất.",
    "source": "Slide thầy An tr.125–128 · Alciatore Ch.8"
  },
  {
    "id": "x007",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong các cảm biến sau, cảm biến nào có đặc trưng tiêu biểu được mắc vào mạch cầu Wheatstone để chuyển biến thiên điện trở rất nhỏ thành điện áp?",
    "options": [
      "Strain gauge (lá điện trở đo biến dạng)",
      "Cặp nhiệt điện (Thermocouple)",
      "Cảm biến tốc độ Hall (xuất xung tần số)",
      "Cảm biến áp điện (Piezoelectric)"
    ],
    "answers": [
      0
    ],
    "explanation": "Mạch cầu Wheatstone chuyển đổi sự thay đổi điện trở rất nhỏ ΔR thành điện áp đầu ra vi sai Vo (dùng cho Strain gauge, RTD, Thermistor).",
    "source": "Đề thi 27/01/2026 (M02 C1 / M06 C8)"
  },
  {
    "id": "x008",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến Resolver xuất tín hiệu đầu ra tiêu biểu ở dạng nào?",
    "options": [
      "Hai tín hiệu analog dạng sin và cos",
      "Tín hiệu số nhị phân ON/OFF",
      "Điện áp một chiều DC tỉ lệ tuyến tính góc",
      "Chuỗi xung vuông TTL 5 V lệch pha 90°"
    ],
    "answers": [
      0
    ],
    "explanation": "Resolver là biến áp quay không tiếp xúc có 2 cuộn thứ cấp vuông góc 90°, xuất ra hai điện áp AC điều chế biên độ theo sin(α) và cos(α).",
    "source": "Đề thi 27/01/2026 (M02 C10 / M06 C14) · Slide thầy An tr.146"
  },
  {
    "id": "x009",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Muốn tăng GẤP ĐÔI độ phân giải của một encoder tương đối (tức giảm một nửa góc bước nhỏ nhất) mà không thay đĩa mới, giải pháp chuẩn là:",
    "options": [
      "Đếm cả sườn lên và sườn xuống của một kênh (chế độ 2X)",
      "Cấp điện áp nguồn LED phát cao gấp đôi",
      "Chỉ đếm sườn lên của duy nhất một kênh (1X)",
      "Dùng hộp số tăng tốc để trục encoder quay chậm đi 2 lần"
    ],
    "answers": [
      0
    ],
    "explanation": "Đếm cả 2 sườn của 1 kênh (2X) nhân đôi số xung/vòng nên giảm một nửa góc bước. Muốn tăng gấp 4 lần thì dùng chế độ 4X (đếm cả 2 sườn của cả 2 kênh A, B).",
    "source": "Studocu Q25 (đã hiệu đính) · Slide thầy An tr.152–153"
  },
  {
    "id": "x010",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Cảm biến nhiệt độ nào sau đây TỰ SINH suất điện động nhỏ (cỡ μV/°C) mà KHÔNG cần nguồn kích thích ngoài?",
    "options": [
      "Thermistor NTC",
      "RTD (Pt100)",
      "Cặp nhiệt điện (Thermocouple)",
      "Cảm biến IC LM35"
    ],
    "answers": [
      2
    ],
    "explanation": "Cặp nhiệt điện hoạt động theo hiệu ứng Seebeck tại mối nối 2 kim loại khác nhau, tự phát áp tỉ lệ hiệu nhiệt độ (Tđo − Tref). RTD, Thermistor và LM35 đều cần nguồn nuôi/kích thích.",
    "source": "Slide thầy An tr.193–198 · Alciatore Ch.9.4"
  },
  {
    "id": "h001",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu đúng về mạch cầu Wheatstone:",
    "options": [
      "Mạch cầu Wheatstone được sử dụng rộng rãi để đo sự biến đổi tương đối của điện trở.",
      "Điện áp ra của mạch cầu Wheatstone chỉ phụ thuộc vào biến thiên của các điện trở trong mạch, mà không phụ thuộc điện áp nguồn cấp cho mạch cầu.",
      "Nếu tăng điện áp nguồn cấp cho mạch cầu thì sẽ tăng được độ nhạy của mạch cầu Wheatstone.",
      "Chỉ có thể mắc cảm biến điện trở trên một trong các nhánh của mạch cầu Wheatstone."
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Mạch cầu Wheatstone đo rất tốt biến đổi tương đối ΔR/R và có độ nhạy tỉ lệ thuận với điện áp nguồn cấp. Có thể mắc cảm biến ở 1, 2 hoặc cả 4 nhánh (cầu 1/4, 1/2, đầy đủ).",
    "source": "ME4511 – Đề thi HK 20231 (Câu 1.4)"
  },
  {
    "id": "h002",
    "chapter": "c3",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu đúng về khái niệm op-amp lý tưởng:",
    "options": [
      "Op-amp lý tưởng là loại op-amp được chế tạo với tiêu chuẩn cao và có các đặc tính kỹ thuật tốt nhất.",
      "Op-amp lý tưởng là một mô hình xấp xỉ của op-amp thực, nhằm giúp cho việc phân tích các mạch sử dụng op-amp có phản hồi âm được đơn giản hơn.",
      "Op-amp lý tưởng có hệ số khuếch đại vòng hở rất lớn.",
      "Op-amp lý tưởng có trở kháng ra bằng 0."
    ],
    "answers": [
      1,
      2,
      3
    ],
    "explanation": "Op-amp lý tưởng là mô hình lý thuyết (Av → ∞, Rin → ∞, Rout = 0) giúp đơn giản hóa phân tích mạch phản hồi âm — không phải linh kiện thương mại được chế tạo thực tế.",
    "source": "ME4511 – Đề thi HK 20231 (Câu 1.5)"
  },
  {
    "id": "h003",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu đúng khi so sánh cảm biến số (digital sensors) và cảm biến tương tự (analog sensors):",
    "options": [
      "Tín hiệu ra của cảm biến tương tự là điện áp và dễ truyền đi hơn so với cảm biến số.",
      "Cảm biến số không cần sử dụng bộ chuyển đổi ADC, và có tín hiệu ra dễ truyền đi hơn so với cảm biến tương tự.",
      "Cảm biến tương tự có tín hiệu ra có thể thay đổi liên tục trong một khoảng giá trị, nên có độ chính xác cao hơn so với cảm biến số.",
      "Tín hiệu ra từ cảm biến số thường có độ chính xác và độ chính xác lặp lại cao hơn so với cảm biến tương tự."
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Cảm biến số xuất trực tiếp dữ liệu số nên không cần ADC ngoài, dễ truyền xa chống nhiễu và thường đạt độ chính xác/lặp lại cao hơn. Tín hiệu liên tục không đồng nghĩa chính xác hơn.",
    "source": "ME4511 – Đề thi HK 20231 (Câu 1.6)"
  },
  {
    "id": "h004",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu đúng về quá trình hiệu chuẩn cảm biến:",
    "options": [
      "Quá trình hiệu chuẩn cảm biến thường sử dụng các chuẩn đo làm tín hiệu vào, để ghi nhận giá trị của tín hiệu ra tương ứng.",
      "Quá trình hiệu chuẩn cảm biến xác định đường chuẩn của cảm biến.",
      "Khi hiệu chuẩn cảm biến, thường sử dụng các tín hiệu vào đã biết với độ chính xác cao hơn ít nhất 10 lần so với độ chính xác của cảm biến được hiệu chuẩn.",
      "Trước khi sử dụng bất cứ loại cảm biến nào, người sử dụng đều phải hiệu chuẩn cảm biến."
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Hiệu chuẩn dùng chuẩn đo chính xác hơn cảm biến ít nhất 10 lần để xác định đường chuẩn. Không phải mọi cảm biến đều bắt buộc người dùng tự hiệu chuẩn trước khi dùng vì đa số đã được hãng hiệu chuẩn sẵn.",
    "source": "ME4511 – Đề thi HK 20231 (Câu 1.7)"
  },
  {
    "id": "h005",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến nào không thuộc loại cảm biến điện trở?",
    "options": [
      "Quang trở",
      "RTD",
      "Thermistor",
      "Cảm biến tiệm cận"
    ],
    "answers": [
      3
    ],
    "explanation": "Quang trở (LDR), RTD và Thermistor đều hoạt động nhờ sự thay đổi điện trở. Cảm biến tiệm cận (inductive/capacitive/optical/ultrasonic) không thuộc nhóm cảm biến điện trở.",
    "source": "ME4511 – Đề thi HK 20231 (Câu 1.8)"
  },
  {
    "id": "h006",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến encoder tương đối tạo ra hai chuỗi xung điện áp A, B lệch pha nhau 90°. Độ phân giải của mỗi chuỗi xung là 200 xung/vòng. Khi áp dụng phương pháp đếm tất cả các sườn lên và sườn xuống của cả hai chuỗi xung A, B thì độ phân giải góc quay bằng bao nhiêu?",
    "options": [
      "3.6°",
      "1.8°",
      "0.9°",
      "0.45°"
    ],
    "answers": [
      3
    ],
    "explanation": "Đếm cả sườn lên và sườn xuống trên cả 2 kênh A, B là chế độ giải mã 4X: tổng số cạnh = 4 × 200 = 800 cạnh/vòng ⇒ độ phân giải góc = 360° / 800 = 0.45°.",
    "source": "ME4511 – Đề thi HK 20231 (Câu 1.9)"
  },
  {
    "id": "h007",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến đo khoảng cách HC-SR04 sử dụng công nghệ nào sau đây?",
    "options": [
      "Sóng hồng ngoại",
      "Sóng siêu âm",
      "Tia laser đo pha",
      "Sóng điện từ radar mmWave"
    ],
    "answers": [
      1
    ],
    "explanation": "HC-SR04 đo khoảng cách bằng sóng siêu âm (~40 kHz) theo nguyên lý Time-of-Flight (ghi chú: đáp án B, C, D bị cắt khỏi ảnh chụp gốc, đã bổ sung phương án chuẩn).",
    "source": "ME4511 – Đề thi HK 20231 (Câu 1.10)"
  },
  {
    "id": "m233",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Theo tiêu chuẩn hiệu chuẩn tĩnh cảm biến trong giáo trình Sensors and Signal Conditioning, yêu cầu về độ chính xác của chuẩn đo (measurement standard) so với cảm biến cần hiệu chuẩn là gì?",
    "options": [
      "Chuẩn đo phải có độ chính xác cao hơn ít nhất 10 lần so với cảm biến được hiệu chuẩn",
      "Chuẩn đo chỉ cần có độ chính xác tương đương cảm biến để tránh lãng phí chi phí",
      "Chuẩn đo phải có độ chính xác thấp hơn 10 lần để bù sai số hệ thống",
      "Chuẩn đo bắt buộc phải sử dụng tín hiệu kích thích dạng xung vuông tần số cao"
    ],
    "answers": [
      0
    ],
    "explanation": "Theo giáo trình Sensors and Signal Conditioning, giá trị chuẩn đo dùng trong hiệu chuẩn tĩnh phải có độ chính xác cao hơn ít nhất 10 lần so với cảm biến cần hiệu chuẩn.",
    "source": "Ngân hàng bổ sung (C233)"
  },
  {
    "id": "m234",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Tình huống nào sau đây đòi hỏi phải tiến hành hiệu chuẩn lại (recalibration) cảm biến trong quá trình sử dụng?",
    "options": [
      "Điểm không bị trôi chậm (zero drift) theo thời gian do lão hóa vật liệu hoặc biến đổi nhiệt độ môi trường",
      "Cảm biến chịu sốc cơ học hoặc sốc nhiệt mạnh làm khởi phát lại hiệu ứng lão hóa và thay đổi độ nhạy",
      "Nguồn cấp kích thích mạch cầu được giữ ổn định tuyệt đối và nhiệt độ phòng không đổi",
      "Cảm biến đã được lắp đặt cố định nhưng chưa từng đo đạt đến giá trị toàn thang đo"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Điểm không trôi theo thời gian do lão hóa/nhiệt độ và sốc cơ học/nhiệt độ (khởi phát lại sự suy giảm độ nhạy) là các nguyên nhân chính cần hiệu chuẩn lại cảm biến.",
    "source": "Ngân hàng bổ sung (C234)"
  },
  {
    "id": "m235",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến nhiệt độ có độ chính xác thiết kế là ± 0.5°C. Theo quy tắc hiệu chuẩn tĩnh, sai số cho phép tối đa của thiết bị chuẩn dùng để hiệu chuẩn cảm biến này là bao nhiêu?",
    "options": [
      "± 0.5°C",
      "± 5.0°C",
      "± 0.05°C",
      "± 0.25°C"
    ],
    "answers": [
      2
    ],
    "explanation": "Áp dụng quy tắc chuẩn đo chính xác gấp ≥ 10 lần: Δ_chuẩn ≤ (± 0.5°C)/(10) = ± 0.05°C.",
    "source": "Ngân hàng bổ sung (C235)"
  },
  {
    "id": "m236",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về Định luật nhiệt độ trung gian (Law of Intermediate Temperatures) của cặp nhiệt điện?",
    "options": [
      "Sức điện động giữa hai mối nối ở T₁ và T₃ bằng tổng sức điện động giữa (T₁, T₂) và (T₂, T₃): V₁/3 = V₁/2 + V₂/3",
      "Mối nối tham chiếu nhất thiết phải đặt trong nước đá tan ở 0°C thì mới đo được nhiệt độ",
      "Cho phép quy đổi điện áp đo với đầu tham chiếu ở nhiệt độ T₂ ≠ 0°C sang bảng tra chuẩn tại 0°C",
      "Sức điện động luôn tỷ lệ nghịch với hiệu nhiệt độ giữa đầu nóng và đầu lạnh"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Định luật nhiệt độ trung gian phát biểu V₁/3 = V₁/2 + V₂/3, nhờ đó có thể dùng bất kỳ nhiệt độ tham chiếu T₂ nào rồi quy đổi sang bảng tra chuẩn 0°C.",
    "source": "Ngân hàng bổ sung (C236)"
  },
  {
    "id": "m237",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cho bảng tra cặp nhiệt điện chuẩn hóa tại đầu tham chiếu 0°C: tại 10°C có V₁0/0 = 0.507 mV, tại 100°C có V₁00/0 = 5.268 mV. Khi giữ đầu tham chiếu ở 10°C và đặt đầu đo tại 100°C, điện áp đầu ra đo được là bao nhiêu?",
    "options": [
      "5.775 mV",
      "4.761 mV",
      "5.268 mV",
      "0.507 mV"
    ],
    "answers": [
      1
    ],
    "explanation": "Theo định luật nhiệt độ trung gian: V₁00/10 = V₁00/0 - V₁0/0 = 5.268 - 0.507 = 4.761 mV.",
    "source": "Ngân hàng bổ sung (C237)"
  },
  {
    "id": "m238",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cặp nhiệt điện có đầu tham chiếu đặt ở nhiệt độ phòng 20°C (tra bảng chuẩn 0°C được V₂0/0 = 1.019 mV). Vôn kế đo được sức điện động thực tế là V_T/20 = 3.167 mV. Giá trị điện áp quy đổi về chuẩn 0°C (V_T/0) để tra bảng tìm nhiệt độ T là bao nhiêu?",
    "options": [
      "2.148 mV",
      "3.167 mV",
      "1.019 mV",
      "4.186 mV"
    ],
    "answers": [
      3
    ],
    "explanation": "Quy đổi về chuẩn 0°C: V_T/0 = V_T/20 + V₂0/0 = 3.167 + 1.019 = 4.186 mV.",
    "source": "Ngân hàng bổ sung (C238)"
  },
  {
    "id": "m239",
    "chapter": "c1",
    "hasCalc": false,
    "trap": true,
    "prompt": "Nhận định nào sau đây đúng về sự khác biệt quy ước phân loại cảm biến tích cực (active) và cảm biến thụ động (passive) giữa các tài liệu giảng dạy trong học phần?",
    "options": [
      "Theo Slide thầy Tuấn, cảm biến cần nguồn cung cấp ngoài (dạng trở kháng R, L, C) được gọi là cảm biến thụ động (passive)",
      "Theo Slide thầy An và giáo trình Pallas-Areny, cảm biến cần nguồn kích thích ngoài được gọi là cảm biến tích cực (active / modulating)",
      "Giáo trình Pallas-Areny khuyến nghị dùng cặp thuật ngữ modulating và self-generating để tránh nhầm lẫn do các tác giả quy ước ngược nhau",
      "Mọi giáo trình trong học phần đều thống nhất gọi cặp nhiệt điện (thermocouple) là cảm biến thụ động"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Slide thầy Tuấn quy ước ngược lại với Slide thầy An và Pallas-Areny (nơi Pallas-Areny đề xuất dùng modulating và self-generating để tránh nhầm lẫn); cặp nhiệt điện được gọi là active trong Slide thầy Tuấn và passive (self-generating) trong Pallas-Areny.",
    "source": "Ngân hàng bổ sung (C239)"
  },
  {
    "id": "m240",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Xét hai cảm biến nhiệt độ là cặp nhiệt điện (Thermocouple) và nhiệt điện trở kim loại (Pt100), phát biểu nào sau đây đúng?",
    "options": [
      "Cặp nhiệt điện tự phát ra sức điện động từ hiệu ứng Seebeck mà không cần nguồn kích thích ngoài",
      "Pt100 biến đổi điện trở theo nhiệt độ nên cần nguồn kích thích ngoài (thường là nguồn dòng) để chuyển thành điện áp đo",
      "Pt100 là cảm biến tự phát áp còn cặp nhiệt điện bắt buộc phải cấp nguồn áp DC mới sinh ra điện áp",
      "Cặp nhiệt điện luôn cần số dây dẫn nhiều hơn Pt100 4 dây để cấp nguồn kích thích"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Cặp nhiệt điện tự phát áp (hiệu ứng Seebeck), còn Pt100 thay đổi điện trở nên cần nguồn kích thích ngoài (thường là nguồn dòng).",
    "source": "Ngân hàng bổ sung (C240)"
  },
  {
    "id": "m241",
    "chapter": "c3",
    "hasCalc": false,
    "trap": true,
    "prompt": "Hiện tượng nào xảy ra khi tăng hệ số khuếch đại (gain) của mạch Op-Amp lên quá lớn hoặc vượt quá dải điện áp đầu vào cho phép của ADC?",
    "options": [
      "Tín hiệu đầu ra Op-Amp bị bão hòa (saturation) ở mức gần điện áp nguồn nuôi ± V_s và bị cắt ngọn (clipping)",
      "Giá trị số đọc về từ ADC bị bão hòa ở mức tối đa (2ⁿ - 1) hoặc tối thiểu (0), làm mất thông tin biến thiên thực của tín hiệu",
      "Tần số lấy mẫu của ADC tự động tăng gấp đôi để bù lại phần biên độ bị mất",
      "Độ phân giải 1 LSB của ADC tự động thu nhỏ lại để chứa vừa tín hiệu đầu ra"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Tăng gain quá mức khiến đầu ra Op-Amp chạm ngưỡng nguồn (bão hòa/cắt ngọn) và đầu vào ADC vượt ngưỡng trên/dưới gây bão hòa mã số đọc về.",
    "source": "Ngân hàng bổ sung (C241)"
  },
  {
    "id": "m242",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Tín hiệu một chiều từ cảm biến có dải biến thiên từ 0 V đến 40 mV được đưa qua mạch khuếch đại không đảo dùng Op-Amp (cấp nguồn đủ rộng) vào ADC có dải đầu vào 0 V đến 3.3 V. Hệ số khuếch đại lớn nhất có thể chọn để tận dụng hết dải ADC mà không bị quá tải là bao nhiêu?",
    "options": [
      "40",
      "82.5",
      "132",
      "100"
    ],
    "answers": [
      1
    ],
    "explanation": "Hệ số khuếch đại tối đa: G_max = (3.3 V)/(0.04 V) = 82.5.",
    "source": "Ngân hàng bổ sung (C242)"
  },
  {
    "id": "m243",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một Op-Amp có tốc độ biến thiên điện áp đầu ra tối đa SR = 0.5 V/μs được dùng để khuếch đại tín hiệu hình sin có biên độ đỉnh đầu ra V_peak = 5 V. Tần số cực đại của tín hiệu để đầu ra không bị méo dạng do giới hạn Slew Rate (SR = 2π f_max V_peak) xấp xỉ bao nhiêu?",
    "options": [
      "31.8 kHz",
      "15.9 kHz",
      "100 kHz",
      "7.96 kHz"
    ],
    "answers": [
      1
    ],
    "explanation": "Tính tần số cực đại: f_max = (SR)/(2π V_peak) = (0.5 × 10⁶)/(2π × 5) ≈ 15 915 Hz ≈ 15.9 kHz.",
    "source": "Ngân hàng bổ sung (C243)"
  },
  {
    "id": "m244",
    "chapter": "c3",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về giới hạn Slew Rate (SR) của Op-Amp trong xử lý tín hiệu?",
    "options": [
      "Khi tốc độ biến thiên của tín hiệu ra vượt quá SR, dạng sóng sin bị biến dạng dần thành dạng sóng tam giác",
      "Với cùng một Op-Amp có SR cố định, biên độ đỉnh đầu ra V_peak càng lớn thì tần số làm việc tối đa không méo dạng càng giảm",
      "Slew Rate chỉ ảnh hưởng đến tín hiệu một chiều (DC) và không liên quan đến tần số tín hiệu",
      "Tăng hệ số khuếch đại vòng kín sẽ làm giá trị SR nội tại của Op-Amp tăng lên tương ứng"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Khi vượt SR, sóng sin bị giới hạn độ dốc thành sóng tam giác; từ f_max = (SR)/(2π V_peak), biên độ V_peak càng lớn thì f_max càng giảm.",
    "source": "Ngân hàng bổ sung (C244)"
  },
  {
    "id": "m245",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một mạch lọc thông thấp RC bậc 1 đặt trước ADC làm bộ lọc chống chồng phổ (anti-aliasing) có R = 1 kΩ và C = 159 nF. Thông số nào sau đây đúng với mạch lọc này?",
    "options": [
      "Tần số cắt f_c = (1)/(2π RC) xấp xỉ 1 kHz",
      "Tại tần số cắt f_c, tỷ số biên độ đầu ra trên đầu vào |V_out/V_in| bằng (1)/(√(2)) ≈ 0.707",
      "Tần số cắt f_c xấp xỉ 10 kHz",
      "Tại tần số f = f_c, mạch lọc triệt tiêu hoàn toàn tín hiệu xuống 0 V"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Tần số cắt f_c = (1)/(2π × 1000 × 159 × 10^-9) ≈ 1001 Hz ≈ 1 kHz; tại f = f_c, độ lợi biên độ |V_out/V_in| = (1)/(√(2)) ≈ 0.707.",
    "source": "Ngân hàng bổ sung (C245)"
  },
  {
    "id": "m246",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về chức năng của bộ lọc thông thấp chống chồng phổ (anti-aliasing filter) đặt trước bộ ADC?",
    "options": [
      "Loại bỏ các thành phần nhiễu và tín hiệu có tần số cao hơn nửa tần số lấy mẫu (f_s / 2) trước khi lấy mẫu",
      "Khuếch đại các hài bậc cao của tín hiệu cảm biến lên trên tần số Nyquist",
      "Chuyển đổi trực tiếp chuỗi bit nhị phân thành điện áp tương tự",
      "Thay thế hoàn toàn mạch trích và giữ mẫu (S/H) ở mọi tần số làm việc"
    ],
    "answers": [
      0
    ],
    "explanation": "Bộ lọc thông thấp anti-aliasing loại bỏ các thành phần tần số cao hơn f_s / 2 để tránh hiện tượng chồng phổ khi lấy mẫu.",
    "source": "Ngân hàng bổ sung (C246)"
  },
  {
    "id": "m247",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi cần đưa tín hiệu cảm biến lưỡng cực (bipolar, có cả giá trị âm và dương ± V) vào bộ ADC của vi điều khiển chỉ hỗ trợ dải điện áp đơn cực (0 … V_REF), giải pháp xử lý tín hiệu nào sau đây phù hợp?",
    "options": [
      "Dùng mạch dịch mức (level shifting) cộng thêm điện áp DC bù để nâng toàn bộ dải tín hiệu lên vùng dương 0 … V_REF",
      "Sử dụng mạch chỉnh lưu chính xác (precision rectifier) nếu bài toán chỉ cần lấy giá trị tuyệt đối hoặc đường bao biên độ dương",
      "Nối trực tiếp tín hiệu âm vào chân ADC và tăng số bit của ADC lên 16-bit",
      "Mắc nối tiếp một tụ điện hóa ở đầu ra để chuyển toàn bộ điện áp âm sang dương"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Dùng mạch dịch mức cộng điện áp DC bù để đưa toàn bộ dải lưỡng cực về 0 … V_REF, hoặc dùng chỉnh lưu chính xác nếu chỉ cần giá trị dương/đường bao biên độ.",
    "source": "Ngân hàng bổ sung (C247)"
  },
  {
    "id": "m248",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Tín hiệu cảm biến biến thiên trong khoảng -2.5 V đến +2.5 V cần được chuẩn hóa để đưa vào ADC có dải đầu vào 0 V đến 5 V. Phép biến đổi nào sau đây của mạch xử lý tín hiệu đáp ứng đúng yêu cầu này?",
    "options": [
      "Khuếch đại với hệ số G = 2 và dịch mức thêm +2.5 V",
      "Giữ hệ số khuếch đại G = 1 và dịch mức thêm +2.5 V",
      "Khuếch đại với hệ số G = 0.5 và dịch mức thêm +5 V",
      "Giữ hệ số khuếch đại G = 1 và dịch mức -2.5 V"
    ],
    "answers": [
      1
    ],
    "explanation": "Dải rộng 5 V (từ -2.5 V đến +2.5 V) khớp với độ rộng 5 V (từ 0 V đến +5 V) nên chỉ cần G = 1 và dịch mức +2.5 V.",
    "source": "Ngân hàng bổ sung (C248)"
  },
  {
    "id": "m249",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đặc điểm nào sau đây đúng khi so sánh ba chế độ hoạt động của cảm biến quang công nghiệp?",
    "options": [
      "Chế độ thu phát độc lập (Through-beam / Opposed) có tầm đo xa nhất (lên tới vài chục mét) vì tia sáng chỉ đi một chiều từ bộ phát sang bộ thu",
      "Chế độ phản xạ gương (Retroreflective) đặt bộ phát và thu chung một vỏ, dùng gương phản xạ chuyên dụng với tầm đo trung bình (khoảng 10 m)",
      "Chế độ khuếch tán (Diffuse / Proximity) không cần gương phản xạ rời mà dựa vào ánh sáng phản xạ trực tiếp từ vật thể, tầm đo ngắn nhất",
      "Chế độ khuếch tán luôn có tầm đo xa hơn chế độ thu phát độc lập"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Through-beam tầm đo xa nhất (tới ~35 m), Retroreflective tầm trung bình (~10 m), Diffuse tầm ngắn nhất (vài mét).",
    "source": "Ngân hàng bổ sung (C249)"
  },
  {
    "id": "m250",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Hạn chế thực tế nào sau đây thường gặp ở cảm biến quang chế độ phản xạ gương (Retroreflective) và chế độ khuếch tán (Diffuse)?",
    "options": [
      "Chế độ phản xạ gương có thể không phát hiện được vật thể nếu bề mặt vật quá bóng (như gương hoặc kim loại đánh bóng) làm phản xạ tia sáng ngược lại bộ thu",
      "Chế độ khuếch tán bị suy giảm mạnh tầm phát hiện đối với vật thể tối màu (hấp thụ ánh sáng mạnh) so với vật thể sáng màu",
      "Chế độ phản xạ gương hoàn toàn không bị ảnh hưởng bởi bụi bẩn bám trên bề mặt gương phản xạ",
      "Chế độ khuếch tán cho khoảng cách phát hiện giống hệt nhau với mọi màu sắc và kích thước vật thể"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Vật quá bóng ở chế độ Retroreflective có thể tự phản xạ tia sáng làm cảm biến tưởng nhầm gương không bị che; vật tối màu hấp thụ ánh sáng mạnh làm giảm mạnh tầm đo ở chế độ Diffuse.",
    "source": "Ngân hàng bổ sung (C250)"
  },
  {
    "id": "m251",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về nguyên lý phát hiện kim loại của cảm biến tiệm cận cảm ứng từ (Inductive / Eddy current proximity sensor)?",
    "options": [
      "Cuộn dây tạo từ trường biến thiên làm xuất hiện dòng điện xoáy (eddy current) trên bề mặt vật dẫn điện tiến lại gần, làm thay đổi tổng trở cuộn dây",
      "Vật liệu sắt từ (như thép) có độ từ thẩm μ_r cao làm tăng độ tự cảm cuộn dây mạnh hơn và cho khoảng cách phát hiện xa hơn so với kim loại không sắt từ (nhôm, đồng)",
      "Cảm biến tiệm cận cảm ứng từ phát hiện tốt các vật liệu cách điện như nhựa, gỗ, thủy tinh ở khoảng cách xa hơn thép",
      "Khi vật thể tiến vào vùng từ trường, cảm biến tạo ra tiếp điểm cơ khí đóng ngắt vật lý"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Cảm biến tiệm cận cảm ứng từ dựa trên dòng điện xoáy (eddy current) và sự thay đổi độ tự cảm; vật liệu sắt từ (μ_r lớn) làm tăng tự cảm mạnh hơn và cho tầm phát hiện xa hơn kim loại không sắt từ.",
    "source": "Ngân hàng bổ sung (C251)"
  },
  {
    "id": "m252",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến tiệm cận cảm ứng từ có tầm đo danh định sₙ = 10 mm khi phát hiện mục tiêu bằng thép tiêu chuẩn. Nếu dùng cảm biến này để phát hiện tấm nhôm có hệ số suy giảm tầm đo (reduction factor) bằng 0.4, khoảng cách phát hiện hiệu dụng thực tế là bao nhiêu?",
    "options": [
      "4 mm",
      "10 mm",
      "25 mm",
      "6 mm"
    ],
    "answers": [
      0
    ],
    "explanation": "Khoảng cách phát hiện hiệu dụng với nhôm: s_eff = sₙ × k = 10 × 0.4 = 4 mm.",
    "source": "Ngân hàng bổ sung (C252)"
  },
  {
    "id": "m253",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Khi cần phát hiện đồng thời cả vật liệu kim loại lẫn vật liệu phi kim (nhựa, giấy, gỗ, chất lỏng) qua thành hộp không tiếp xúc, loại cảm biến tiệm cận nào phù hợp hơn?",
    "options": [
      "Cảm biến tiệm cận cảm ứng từ",
      "Cảm biến tiệm cận điện dung (Capacitive proximity sensor)",
      "Công tắc lưỡi gà (Reed switch)",
      "Máy phát tốc (Tachometer)"
    ],
    "answers": [
      1
    ],
    "explanation": "Cảm biến tiệm cận điện dung phát hiện được cả vật dẫn điện (kim loại) lẫn vật điện môi phi kim (nhựa, giấy, gỗ, thủy tinh) và có thể phát hiện xuyên qua thành hộp.",
    "source": "Ngân hàng bổ sung (C253)"
  },
  {
    "id": "m254",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Nhận định nào sau đây đúng khi so sánh hai phương pháp đo tốc độ quay bằng encoder tương đối?",
    "options": [
      "Phương pháp đếm số xung N_c trong khoảng thời gian cố định T₀ (đo tần số) đạt độ chính xác cao ở tốc độ quay cao, nhưng sai số lượng tử tăng lớn ở tốc độ thấp",
      "Phương pháp đo chu kỳ (đếm xung nhịp đồng hồ chuẩn f_c trong khoảng thời gian giữa các xung encoder) cho độ phân giải cao ở tốc độ quay thấp",
      "Phương pháp đếm xung trong T₀ luôn cho thời gian đáp ứng tức thời và sai số bằng 0 ở tốc độ cực thấp",
      "Phương pháp đo chu kỳ càng lên tốc độ cao thì sai số tương đối càng tiến về 0"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Đếm xung trong T₀ có sai số (1)/(n T₀ m) nhỏ ở tốc độ cao; đo chu kỳ có sai số (n m)/(f_c) nhỏ ở tốc độ thấp.",
    "source": "Ngân hàng bổ sung (C254)"
  },
  {
    "id": "m255",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một encoder tương đối có độ phân giải 500 PPR (xung/vòng) hoạt động ở chế độ 1X. Trong khoảng thời gian lấy mẫu cố định T₀ = 0.2 s, bộ đếm ghi nhận được N_c = 1500 xung. Tốc độ quay của trục là bao nhiêu?",
    "options": [
      "300 rpm",
      "15 rpm",
      "900 rpm",
      "1800 rpm"
    ],
    "answers": [
      2
    ],
    "explanation": "Tốc độ quay: n = (N_c)/(T₀ · PPR) = (1500)/(0.2 × 500) = 15 vòng/giây = 15 × 60 = 900 rpm.",
    "source": "Ngân hàng bổ sung (C255)"
  },
  {
    "id": "m256",
    "chapter": "c5",
    "hasCalc": true,
    "trap": true,
    "prompt": "Một encoder tương đối có 1000 PPR gắn trên trục động cơ quay đều với tốc độ 1200 rpm. Tần số chuỗi xung đưa vào bộ đếm sau mạch giải mã 4X là bao nhiêu?",
    "options": [
      "20 kHz",
      "40 kHz",
      "80 kHz",
      "1.2 MHz"
    ],
    "answers": [
      2
    ],
    "explanation": "Tốc độ 1200 rpm = 20 vòng/giây. Tần số mỗi kênh A/B là f_A = 20 × 1000 = 20 kHz; sau mạch giải mã 4X (đếm cả 4 sườn lên/xuống của 2 kênh), tần số xung đầu ra là 4 × 20 kHz = 80 kHz.",
    "source": "Ngân hàng bổ sung (C256)"
  },
  {
    "id": "m257",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Trong phương pháp đo tốc độ bằng cách đếm số xung encoder N_c trong khoảng thời gian T₀ cố định, sai số tương đối tối đa ≤ft|dn/n| do bất định đếm ± 1 xung (khi T₀ chuẩn xác) được biểu diễn bởi công thức nào?",
    "options": [
      "1/N_c",
      "N_c · T₀",
      "(N_c)/(T₀)",
      "(T₀)/(N_c)"
    ],
    "answers": [
      0
    ],
    "explanation": "Sai số bất định đếm là ± 1 xung trên tổng số N_c xung đếm được, nên sai số tương đối là ≤ft|dn/n| = 1/N_c.",
    "source": "Ngân hàng bổ sung (C257)"
  },
  {
    "id": "m258",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng khi phân biệt giữa độ chính xác (Accuracy) và độ chính xác lặp lại (Repeatability / Precision) của cảm biến?",
    "options": [
      "Cảm biến có độ chính xác lặp lại cao vẫn có thể có độ chính xác thấp nếu tồn tại sai số hệ thống làm kết quả lệch khỏi giá trị thực",
      "Độ chính xác lặp lại cao đồng nghĩa với việc cảm biến không có sai số hệ thống và không cần hiệu chuẩn",
      "Độ chính xác lặp lại được đánh giá qua mức độ phân tán (phương sai) của các lần đo lặp lại trong cùng điều kiện",
      "Sai số ngẫu nhiên luôn có thể triệt tiêu hoàn toàn bằng cách cộng thêm một hằng số bù cố định"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Độ chính xác lặp lại phản ánh mức độ phân tán (phương sai) giữa các lần đo; một cảm biến có độ lặp lại cao vẫn có thể thiếu chính xác nếu tồn tại sai số hệ thống làm giá trị trung bình lệch khỏi giá trị thực.",
    "source": "Ngân hàng bổ sung (C258)"
  },
  {
    "id": "m259",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến bậc 1 có hằng số thời gian τ = 4 s và độ nhạy tĩnh k = 1. Khi đưa tín hiệu kích thích dạng bước nhảy đơn vị u(t) vào đầu vào, sau thời gian t = 4 s đáp ứng đầu ra y(t) = k(1 - e^-t/τ) đạt xấp xỉ bao nhiêu phần trăm giá trị xác lập?",
    "options": [
      "50.0%",
      "63.2%",
      "86.5%",
      "95.0%"
    ],
    "answers": [
      1
    ],
    "explanation": "Với hàm truyền bậc 1 đáp ứng bước nhảy y(t) = k(1 - e^-t/τ), tại t = τ = 4 s ta có 1 - e⁻¹ ≈ 0.6321 = 63.2%.",
    "source": "Ngân hàng bổ sung (C259)"
  },
  {
    "id": "m260",
    "chapter": "c2",
    "hasCalc": false,
    "trap": true,
    "prompt": "Nhận định nào sau đây đúng về đáp ứng tần số của hệ thống đo bậc 2 (như gia tốc kế cơ học) theo giáo trình Introduction to Mechatronics and Measurement Systems?",
    "options": [
      "Hiện tượng cộng hưởng xảy ra khi tần số tín hiệu vào bằng tần số tự nhiên (ω / ωₙ = 1)",
      "Hệ số tắt dần ζ = 0.01 giúp biên độ đầu ra phẳng nhất và không bị cộng hưởng trên toàn dải tần",
      "Tại ω = ωₙ, tín hiệu đầu ra luôn đồng pha (0°) với tín hiệu kích thích đầu vào",
      "Hệ số tắt dần ζ = 0.707 cho độ tuyến tính biên độ và độ tuyến tính pha tốt nhất trên dải tần rộng"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Cộng hưởng xảy ra tại ω / ωₙ = 1; hệ số tắt dần ζ = 0.707 cho độ tuyến tính biên độ và pha tốt nhất trên dải tần rộng (tại ω = ωₙ, pha trễ -90°).",
    "source": "Ngân hàng bổ sung (C260)"
  },
  {
    "id": "m261",
    "chapter": "c2",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến áp suất có dải đo 0 - 200 kPa đo tại áp suất thực 100 kPa và cho kết quả 103 kPa. Sai số toàn thang đo (FS%) của phép đo này là bao nhiêu?",
    "options": [
      "+3.0% FS",
      "-1.5% FS",
      "+1.5% FS",
      "+0.5% FS"
    ],
    "answers": [
      2
    ],
    "explanation": "Sai số tuyệt đối Δ = 103 - 100 = +3 kPa; sai số toàn thang đo FS% = 3/200 × 100% = +1.5% FS.",
    "source": "Ngân hàng bổ sung (C261)"
  },
  {
    "id": "m262",
    "chapter": "c2",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đặc điểm nào sau đây đúng về phối hợp trở kháng giữa cảm biến và mạch xử lý tín hiệu phía sau nhằm hạn chế hiệu ứng tải (loading effect)?",
    "options": [
      "Khi cảm biến xuất tín hiệu điện áp, mạch xử lý phía sau cần có trở kháng vào Z_i rất lớn so với trở kháng ra Z_o của cảm biến",
      "Khi cảm biến xuất tín hiệu dòng điện, mạch xử lý phía sau cần có trở kháng vào Z_i rất nhỏ so với trở kháng ra Z_o của cảm biến",
      "Trở kháng vào Z_i của mạch đo càng nhỏ thì sụt áp trên trở kháng nội của cảm biến áp càng nhỏ",
      "Hiệu ứng tải làm suy giảm biên độ hoặc gây phi tuyến cho đặc tuyến truyền đạt thực tế của hệ thống đo"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Cảm biến áp cần mạch sau có Z_i ≫ Z_o, cảm biến dòng cần Z_i ≪ Z_o; hiệu ứng tải làm sụt áp hoặc gây phi tuyến cho đặc tuyến đầu ra.",
    "source": "Ngân hàng bổ sung (C262)"
  },
  {
    "id": "m263",
    "chapter": "c3",
    "hasCalc": false,
    "trap": true,
    "prompt": "Phát biểu nào sau đây đúng về tỷ số khử tín hiệu đồng pha (CMRR) của mạch khuếch đại vi sai dùng Op-Amp?",
    "options": [
      "CMRR càng nhỏ thì khả năng loại bỏ nhiễu chung trên hai dây tín hiệu càng tốt",
      "Được tính theo đơn vị decibel bằng công thức CMRR = 20log₁₀(A_d/A_c)",
      "Sự sai lệch (dung sai) giữa các cặp điện trở phân áp và khuếch đại là nguyên nhân chính làm giảm CMRR hữu hạn của mạch",
      "Khi hai đầu vào có tín hiệu bằng nhau (v₁ = v₂ ≠ 0), mạch khuếch đại vi sai lý tưởng luôn cho đầu ra V_out = v₁ + v₂"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "CMRR = 20log₁₀(A_d / A_c); dung sai giữa các điện trở ngoài làm mạch mất cân đối, dẫn đến A_c ≠ 0 và giảm CMRR.",
    "source": "Ngân hàng bổ sung (C263)"
  },
  {
    "id": "m264",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một mạch khuếch đại đo lường có hệ số khuếch đại tín hiệu vi sai A_d = 1000 và hệ số khuếch đại tín hiệu đồng pha A_c = 0.01. Giá trị CMRR của mạch là bao nhiêu?",
    "options": [
      "100 dB",
      "80 dB",
      "60 dB",
      "120 dB"
    ],
    "answers": [
      0
    ],
    "explanation": "CMRR = 20log₁₀((1000)/(0.01)) = 20log₁₀(10⁵) = 100 dB.",
    "source": "Ngân hàng bổ sung (C264)"
  },
  {
    "id": "m265",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đặc điểm nào sau đây đúng với cấu trúc bộ khuếch đại đo lường 3 Op-Amp (Instrumentation Amplifier — IA)?",
    "options": [
      "Tầng đầu vào gồm hai Op-Amp mắc cấu hình không đảo giúp đạt trở kháng vào rất cao, phù hợp với cảm biến có trở kháng ra lớn",
      "Không thể điều chỉnh hệ số khuếch đại bằng một điện trở ngoài mà phải thay đồng thời 4 điện trở",
      "Luôn có trở kháng vào rất thấp (bằng R₁) tương tự mạch khuếch đại đảo thông thường",
      "Cho phép điều chỉnh hệ số khuếch đại ổn định chỉ qua một điện trở duy nhất (R_g) mà không làm mất cân bằng cặp điện trở của tầng vi sai"
    ],
    "answers": [
      0,
      3
    ],
    "explanation": "Bộ IA 3 Op-Amp có tầng vào không đảo đạt Z_i rất cao và chỉnh độ lợi bằng duy nhất điện trở R_g mà không ảnh hưởng đến sự cân bằng của 4 điện trở tầng vi sai.",
    "source": "Ngân hàng bổ sung (C265)"
  },
  {
    "id": "m266",
    "chapter": "c3",
    "hasCalc": true,
    "trap": false,
    "prompt": "Cho mạch khuếch đại đảo dùng Op-Amp lý tưởng (cấp nguồn ± 15 V) với R₁ = 2 kΩ, điện trở hồi tiếp R₂ = 20 kΩ. Khi đặt điện áp vào V_in = +0.25 V, điện áp đầu ra V_out bằng bao nhiêu?",
    "options": [
      "+2.5 V",
      "+2.75 V",
      "-0.25 V",
      "-2.5 V"
    ],
    "answers": [
      3
    ],
    "explanation": "Mạch khuếch đại đảo: V_out = -(R₂)/(R₁)V_in = -20/2 × 0.25 = -2.5 V.",
    "source": "Ngân hàng bổ sung (C266)"
  },
  {
    "id": "m267",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Lợi ích cốt lõi của kỹ thuật điều chế biên độ (AM) trong hệ thống xử lý tín hiệu cảm biến là gì?",
    "options": [
      "Giữ nguyên phổ tần số của tín hiệu đo ở vùng tần số thấp gần DC để khuếch đại trực tiếp",
      "Dịch chuyển toàn bộ phổ tần số của tín hiệu đo lên xung quanh tần số sóng mang ω_c, cho phép dùng lọc thông cao loại bỏ offset và trôi DC của bộ khuếch đại",
      "Tăng trực tiếp số bit lượng tử hóa của bộ biến đổi ADC lên gấp đôi",
      "Loại bỏ hoàn toàn nhu cầu dùng bộ lọc thông thấp ở khâu giải điều chế"
    ],
    "answers": [
      1
    ],
    "explanation": "Điều chế biên độ dịch phổ tín hiệu đo lên quanh tần số sóng mang ω_c, giúp dùng lọc thông cao triệt bỏ hoàn toàn điện áp offset và trôi DC ở tần số thấp của bộ khuếch đại.",
    "source": "Ngân hàng bổ sung (C267)"
  },
  {
    "id": "m268",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Nhận định nào sau đây đúng về khâu xử lý tín hiệu cho cảm biến LVDT?",
    "options": [
      "Nếu chỉ dùng mạch chỉnh lưu thông thường và lọc thông thấp sẽ chỉ thu được độ lớn dịch chuyển mà mất thông tin về chiều dịch chuyển của lõi sắt từ",
      "Điện áp đầu ra hai cuộn thứ cấp khi lõi ở vị trí cân bằng giữa đạt giá trị cực đại",
      "Cần dùng mạch giải điều chế đồng bộ nhạy pha (phase-sensitive demodulator) hoặc IC chuyên dụng như AD598, AD698 để xác định đúng chiều dịch chuyển âm/dương",
      "Tần số kích thích cuộn sơ cấp cần nhỏ hơn ít nhất 10 lần so với tần số dao động của lõi sắt từ"
    ],
    "answers": [
      0,
      2
    ],
    "explanation": "Chỉnh lưu đơn giản chỉ cho biết biên độ (mất dấu của dịch chuyển); để xác định chiều dịch chuyển lõi sắt từ cần giải điều chế đồng bộ nhạy pha (như IC AD598, AD698).",
    "source": "Ngân hàng bổ sung (C268)"
  },
  {
    "id": "m269",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến dịch chuyển LVDT có độ nhạy 2.5 mV/mm/V và dải đo tuyến tính ± 20 mm. Khi cuộn sơ cấp được kích thích bởi nguồn xoay chiều 4 V (rms) và lõi dịch chuyển đến vị trí +20 mm, biên độ điện áp đầu ra của LVDT là bao nhiêu?",
    "options": [
      "50 mV (rms)",
      "200 mV (rms)",
      "100 mV (rms)",
      "800 mV (rms)"
    ],
    "answers": [
      1
    ],
    "explanation": "Biên độ điện áp ra: V_out = 2.5 mV/mm/V × 20 mm × 4 V = 200 mV (rms).",
    "source": "Ngân hàng bổ sung (C269)"
  },
  {
    "id": "m270",
    "chapter": "c5",
    "hasCalc": false,
    "trap": true,
    "prompt": "Nhận định nào sau đây đúng khi so sánh cảm biến từ trở (AMR / GMR) và cảm biến hiệu ứng Hall?",
    "options": [
      "Cảm biến hiệu ứng Hall luôn có dải tần số làm việc và nhiệt độ tối đa cao hơn cảm biến AMR và GMR",
      "Cảm biến AMR và GMR có nhiệt độ làm việc tối đa (tới 200°C) và dải tần số cao hơn cảm biến Hall (tối đa 150°C)",
      "Cảm biến hiệu ứng Hall đòi hỏi tiếp xúc cơ khí trực tiếp với trục quay để tạo điện áp",
      "Cảm biến Hall có dải đo từ trường đầu vào lớn hơn (60 mT) so với cảm biến AMR (25 mT) và GMR (2 mT)"
    ],
    "answers": [
      1,
      3
    ],
    "explanation": "Theo bảng so sánh AMR/GMR/Hall trong giáo trình Pallas-Areny, AMR và GMR chịu nhiệt tối đa 200°C và dải tần tới 50 - 100 MHz, cao hơn Hall (150°C), còn Hall có dải từ trường vào lớn hơn (60 mT).",
    "source": "Ngân hàng bổ sung (C270)"
  },
  {
    "id": "m271",
    "chapter": "c5",
    "hasCalc": true,
    "trap": false,
    "prompt": "Để đo tốc độ quay ở dải thấp bằng encoder 500 PPR (chế độ 1X), bộ điều khiển dùng phương pháp đo chu kỳ bằng cách đếm số xung nhịp đồng hồ chuẩn f_c = 1 MHz giữa hai sườn lên liên tiếp của kênh A. Nếu bộ đếm ghi nhận được N_c = 2000 xung nhịp đồng hồ cho một chu kỳ xung encoder, tốc độ quay của trục là bao nhiêu?",
    "options": [
      "30 rpm",
      "120 rpm",
      "60 rpm",
      "500 rpm"
    ],
    "answers": [
      2
    ],
    "explanation": "Chu kỳ 1 xung encoder: T_p = (2000)/(10⁶ Hz) = 2 ms ⇒ f_x = 500 Hz. Tốc độ quay: n = (500 Hz)/(500 PPR) = 1 vòng/s = 60 rpm.",
    "source": "Ngân hàng bổ sung (C271)"
  },
  {
    "id": "m272",
    "chapter": "c5",
    "hasCalc": false,
    "trap": false,
    "prompt": "Đặc điểm nào sau đây mô tả đúng nguyên lý của Resolver và bộ chuyển đổi Resolver-to-Digital (RDC)?",
    "options": [
      "Hai cuộn thứ cấp đặt vuông góc 90° trên stator tạo ra hai tín hiệu tỷ lệ với sinα và cosα của góc quay rotor α",
      "RDC dạng tracking dùng 1 bộ so sánh duy nhất và không có mạch đếm phản hồi bên trong",
      "Resolver chỉ đo được dịch chuyển thẳng giống LVDT và không đo được góc quay 360°",
      "Đầu ra của Resolver là chuỗi xung vuông số trực tiếp giống encoder tương đối"
    ],
    "answers": [
      0
    ],
    "explanation": "Hai cuộn thứ cấp trên stator của Resolver đặt vuông góc 90° cho điện áp ra tỷ lệ với sinα và cosα; RDC dạng tracking dùng bộ đếm lên/xuống bám theo góc α.",
    "source": "Ngân hàng bổ sung (C272)"
  },
  {
    "id": "m273",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong cấu hình cầu 1/2 vi sai (Half-bridge) dùng hai strain gauge giống nhau dán đối xứng ở mặt trên (chịu kéo +Δ R) và mặt dưới (chịu nén -Δ R) của một dầm chịu uốn, tính chất nào sau đây đạt được?",
    "options": [
      "Điện áp ra V_o = V_B/2(Δ R)/(R) có quan hệ tuyến tính hoàn toàn với biến dạng",
      "Khi hai strain gauge ở cùng nhiệt độ và có cùng hệ số nhiệt, sai số trôi do nhiệt độ được triệt tiêu trên cả hai nhánh",
      "Độ nhạy giảm còn một nửa so với cấu hình cầu 1/4",
      "Sai số phi tuyến bằng 0.5%/% tương tự cầu 1/4"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Cấu hình cầu 1/2 vi sai (1 kéo +Δ R, 1 nén -Δ R trên cùng một vế) cho đầu ra tuyến tính hoàn toàn V_o = V_B/2(Δ R)/(R) và triệt tiêu biến thiên nhiệt độ giống nhau trên hai gauge.",
    "source": "Ngân hàng bổ sung (C273)"
  },
  {
    "id": "m274",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một strain gauge kim loại có điện trở danh định R = 120 Ω và hệ số độ nhạy K = 2.1. Khi chi tiết chịu biến dạng kéo ε = 500 με, giá trị điện trở của strain gauge tại trạng thái này bằng bao nhiêu?",
    "options": [
      "120.063 Ω",
      "119.874 Ω",
      "121.260 Ω",
      "120.126 Ω"
    ],
    "answers": [
      3
    ],
    "explanation": "Biến thiên điện trở Δ R = R · K · ε = 120 × 2.1 × 500 × 10⁻⁶ = 0.126 Ω ⇒ R_mới = 120 + 0.126 = 120.126 Ω.",
    "source": "Ngân hàng bổ sung (C274)"
  },
  {
    "id": "m275",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Nhận định nào sau đây đúng về bù sai số nhiệt độ cho cảm biến đo biến dạng (strain gauge)?",
    "options": [
      "Strain gauge tự bù nhiệt do nhà sản xuất chế tạo luôn triệt tiêu 100% sai số nhiệt độ về 0 με/°C",
      "Dùng mạch cầu 1/4 với 1 strain gauge duy nhất là giải pháp tự bù nhiệt hiệu quả nhất",
      "Ngay cả khi dùng gauge tự bù nhiệt, vẫn có thể còn sai số dư cỡ 10 με/°C",
      "Có thể giảm sai số nhiệt xuống mức rất nhỏ (cỡ 1 με/°C) bằng cách đo thêm nhiệt độ và hiệu chỉnh bằng đa thức bậc 4 trong phần mềm"
    ],
    "answers": [
      2,
      3
    ],
    "explanation": "Strain gauge tự bù nhiệt vẫn còn sai số dư cỡ 10 με/°C; để giảm xuống cỡ 1 με/°C cần đo nhiệt độ và hiệu chỉnh bằng đường cong đa thức bậc 4 trong phần mềm.",
    "source": "Ngân hàng bổ sung (C275)"
  },
  {
    "id": "m276",
    "chapter": "c6",
    "hasCalc": true,
    "trap": true,
    "prompt": "Một load cell cầu đầy đủ gồm 4 strain gauge có điện trở danh định R = 250 Ω, nhưng dung sai chế tạo của mỗi điện trở là ± 0.3%. Khi cấp nguồn kích thích V_B = 10 V và chưa có mạch chỉnh điểm không (zero balance), độ lớn điện áp lệch không cực đại có thể xuất hiện ở đầu ra cầu khi tải trọng bằng 0 là bao nhiêu?",
    "options": [
      "3 mV",
      "30 mV",
      "15 mV",
      "60 mV"
    ],
    "answers": [
      1
    ],
    "explanation": "Trong trường hợp xấu nhất (hai nhánh đối diện +0.3% và hai nhánh còn lại -0.3%), độ lệch không cực đại của cầu đầy đủ là V_o,max = V_B · t_R = 10 × 0.003 = 0.03 V = 30 mV.",
    "source": "Ngân hàng bổ sung (C276)"
  },
  {
    "id": "m277",
    "chapter": "c4",
    "hasCalc": false,
    "trap": true,
    "prompt": "Điều kiện nào sau đây đảm bảo công thức tính điện áp ra lý tưởng của mạch cầu Wheatstone (V_out = V_in((R₂)/(R₁+R₂) - (R₃)/(R₃+R₄))) đúng với thực tế?",
    "options": [
      "Thiết bị đo gắn vào hai đầu ra V_out phải có trở kháng vào rất nhỏ gần 0 Ω",
      "Điện trở của tất cả các dây dẫn cấp nguồn luôn phải lớn hơn 100 Ω",
      "Mạch đo nối vào đường chéo đầu ra cầu phải có trở kháng vào rất lớn (Hi-Z) để dòng rẽ nhánh qua vôn kế xấp xỉ bằng 0",
      "Nguồn kích thích V_in phải luôn bằng 0 V khi có tải trọng đặt lên load cell"
    ],
    "answers": [
      2
    ],
    "explanation": "Công thức phân áp hai nhánh cầu chỉ đúng khi không có dòng điện rẽ nhánh qua đường chéo đo V_out, tức thiết bị đo phải có trở kháng vào rất lớn (Hi-Z).",
    "source": "Ngân hàng bổ sung (C277)"
  },
  {
    "id": "m278",
    "chapter": "c6",
    "hasCalc": false,
    "trap": true,
    "prompt": "Đặc điểm nào sau đây đúng khi so sánh các cấu hình nối dây 2 dây, 3 dây và 4 dây cho nhiệt điện trở kim loại (RTD)?",
    "options": [
      "Cấu hình 2 dây cộng trực tiếp điện trở của hai dây dẫn vào giá trị điện trở đo được nên gây sai số dương cho nhiệt độ",
      "Cấu hình 3 dây triệt tiêu hoàn toàn sai số dây dẫn ngay cả khi ba dây có tiết diện và chiều dài khác hẳn nhau",
      "Cấu hình 3 dây được dùng phổ biến nhất trong công nghiệp nhờ ghép với mạch cầu hoặc hai nguồn dòng để khử điện trở dây dẫn cân bằng",
      "Cấu hình 4 dây dùng một cặp dây cấp dòng kích thích và một cặp dây riêng nối vào vôn kế trở kháng cao để đo áp, giúp loại bỏ hoàn toàn ảnh hưởng của điện trở dây dẫn"
    ],
    "answers": [
      0,
      2,
      3
    ],
    "explanation": "Cấu hình 2 dây cộng thẳng điện trở dây vào phép đo; 3 dây phổ biến công nghiệp nhưng cần các dây dẫn cân bằng; 4 dây tách riêng 2 dây cấp dòng và 2 dây đo áp Hi-Z nên loại bỏ hoàn toàn điện trở dây dẫn.",
    "source": "Ngân hàng bổ sung (C278)"
  },
  {
    "id": "m279",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một cảm biến Pt100 (R₀ = 100 Ω tại 0°C, α = 0.00385 K⁻¹) làm việc tại nhiệt độ 100°C trong môi trường có hệ số tản nhiệt δ = 40 mW/K. Để sai số do hiệu ứng tự tỏa nhiệt không vượt quá Δ T = 0.1°C, dòng điện kích thích tối đa cho phép qua Pt100 tại 100°C xấp xỉ bằng bao nhiêu?",
    "options": [
      "5.37 mA",
      "6.32 mA",
      "2.00 mA",
      "10.0 mA"
    ],
    "answers": [
      0
    ],
    "explanation": "Tại 100°C: R₁00 = 100[1 + 0.00385(100 - 0)] = 138.5 Ω. Dòng tối đa: I_max = sqrt(Δ T · δ)/(R₁00) = sqrt(0.1 × 40 × 10⁻³)/(138.5) ≈ 5.37 mA.",
    "source": "Ngân hàng bổ sung (C279)"
  },
  {
    "id": "m280",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về nhóm cảm biến nhiệt độ vi mạch bán dẫn (IC Sensor) như AD590 và LM35?",
    "options": [
      "AD590 xuất ra điện áp cố định 10 mV/°C tại chân nguồn",
      "AD590 hoạt động như một nguồn dòng hai cực cho dòng điện tính bằng μA bằng đúng nhiệt độ tuyệt đối tính theo Kelvin",
      "LM35 xuất ra điện áp tuyến tính theo độ Celsius với hệ số tỷ lệ 10 mV/°C",
      "Cả AD590 và LM35 đều đo được nhiệt độ lên tới +1200°C trong lò nung công nghiệp"
    ],
    "answers": [
      1,
      2
    ],
    "explanation": "AD590 là cảm biến chuyển đổi nhiệt độ sang dòng điện (1 μA/K), còn LM35 xuất ra điện áp tuyến tính 10 mV/°C.",
    "source": "Ngân hàng bổ sung (C280)"
  },
  {
    "id": "m281",
    "chapter": "c6",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một nhiệt điện trở bán dẫn Thermistor NTC có điện trở R₀ = 10 kΩ tại T₀ = 25°C (298.15 K) và hằng số vật liệu β = 3950 K. Theo công thức R_T = R₀ e^β(1/T - (1)/(T₀)), điện trở của thermistor tại 50°C (323.15 K) xấp xỉ bằng bao nhiêu?",
    "options": [
      "27.87 kΩ",
      "5.00 kΩ",
      "1.98 kΩ",
      "3.59 kΩ"
    ],
    "answers": [
      3
    ],
    "explanation": "Tính hàm mũ: R_T = 10 × e³950((1)/(323.15) - (1)/(298.15)) = 10 × e^-1.0249 ≈ 3.59 kΩ.",
    "source": "Ngân hàng bổ sung (C281)"
  },
  {
    "id": "m282",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Giải pháp nào sau đây được dùng để thực hiện bù đầu lạnh điện tử (Cold Junction Compensation) cho cặp nhiệt điện khi đầu tham chiếu ở nhiệt độ môi trường T_a thay đổi?",
    "options": [
      "Dùng một cảm biến phụ (như Thermistor NTC hoặc RTD) đo nhiệt độ tại khối đầu nối tham chiếu để tạo điện áp bù cộng/trừ vào mạch đo",
      "Sử dụng các IC tích hợp sẵn mạch khuếch đại và bù đầu lạnh chuyên dụng như AD594 (loại J), AD595 (loại K) hoặc LT1025",
      "Nối tắt hai đầu dây cặp nhiệt điện lại với nhau ngay tại đầu nóng",
      "Thay dây cặp nhiệt điện bằng dây đồng nguyên chất suốt toàn bộ chiều dài từ đầu nóng đến vôn kế"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Bù đầu lạnh điện tử thực hiện bằng cách dùng cảm biến phụ (thermistor/RTD) đo nhiệt độ đầu lạnh để bù điện áp, hoặc dùng IC tích hợp sẵn như AD594, AD595, LT1025.",
    "source": "Ngân hàng bổ sung (C282)"
  },
  {
    "id": "m283",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến load-cell được sử dụng để đo đại lượng nào?",
    "options": [
      "Đo lực",
      "Đo khoảng cách",
      "Đo áp suất",
      "Đo nhiệt độ"
    ],
    "answers": [
      0
    ],
    "explanation": "Load-cell (cảm biến tải trọng) biến đổi lực hoặc trọng lượng tác động lên phần tử đàn hồi thành biến dạng (đo bằng strain gauge) để đo lực.",
    "source": "Đề ôn tập ME4511 (cam_bien_38_anh tr.4 — Câu 1.1)"
  },
  {
    "id": "m284",
    "chapter": "c6",
    "hasCalc": false,
    "trap": false,
    "prompt": "Cảm biến Pt100 được sử dụng để đo đại lượng nào?",
    "options": [
      "Đo lực",
      "Đo khoảng cách",
      "Đo áp suất",
      "Đo nhiệt độ"
    ],
    "answers": [
      3
    ],
    "explanation": "Pt100 là nhiệt điện trở kim loại Platin (RTD) có điện trở danh định 100 Ω tại 0°C, chuyên dùng để đo nhiệt độ.",
    "source": "Đề ôn tập ME4511 (cam_bien_38_anh tr.4 — Câu 1.2)"
  },
  {
    "id": "m285",
    "chapter": "c4",
    "hasCalc": true,
    "trap": false,
    "prompt": "Một bộ chuyển đổi ADC 8-bit có dải điện áp tham chiếu 0–5 V. Độ phân giải của bộ ADC gần nhất với giá trị nào sau đây?",
    "options": [
      "5 mV",
      "19 mV",
      "40 mV",
      "78 mV"
    ],
    "answers": [
      1
    ],
    "explanation": "Độ phân giải ΔV = V_ref / 2^N = 5 / 2⁸ = 5 / 256 ≈ 0,01953 V ≈ 19,5 mV (hoặc 5 / 255 ≈ 19,6 mV), gần nhất với 19 mV.",
    "source": "Đề ôn tập ME4511 (cam_bien_38_anh tr.4 — Câu 1.3)"
  },
  {
    "id": "m286",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Yếu tố nào ảnh hưởng ít nhất khi lựa chọn cảm biến?",
    "options": [
      "Kích thước cảm biến",
      "Màu sắc cảm biến",
      "Độ chính xác của cảm biến",
      "Dạng tín hiệu đầu ra của cảm biến"
    ],
    "answers": [
      1
    ],
    "explanation": "Khi lựa chọn cảm biến cần xét độ chính xác, dải đo, dạng tín hiệu đầu ra, kích thước lắp đặt và môi trường; màu sắc vỏ cảm biến ảnh hưởng ít nhất.",
    "source": "Đề ôn tập ME4511 (cam_bien_38_anh tr.5 — Câu 1.10)"
  },
  {
    "id": "m287",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Hệ thống đo gồm những thành phần bắt buộc nào?",
    "options": [
      "Cảm biến",
      "Thiết bị hiển thị",
      "Nguồn",
      "Bộ xử lý tín hiệu và lưu trữ dữ liệu"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "explanation": "Theo sơ đồ khối chức năng hệ thống đo lường (Slide thầy An tr.26), 3 khối bắt buộc là: Cảm biến, Bộ xử lý tín hiệu & lưu trữ dữ liệu, và Thiết bị hiển thị/ghi giá trị (không phải mọi cảm biến đều cần nguồn nuôi ngoài).",
    "source": "Đề thi ME4511 — PGS.TS. Phạm Đức An (cam_bien_38_anh tr.8 — Câu 1.1)"
  },
  {
    "id": "m288",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào sau đây đúng về dải đo của cảm biến?",
    "options": [
      "Dải đo là mức tối đa cảm biến có thể đo",
      "Dải đo là giới hạn vật lý của cảm biến",
      "Dải đo là mức tối đa và tối thiểu cảm biến có thể đo",
      "Dải đo là điều kiện để cảm biến có thể đo chính xác tham số cần đo"
    ],
    "answers": [
      2
    ],
    "explanation": "Dải đo (Range) của cảm biến được xác định bởi giới hạn giá trị tối thiểu và tối đa của đại lượng cần đo mà cảm biến có thể đo được.",
    "source": "Đề thi ME4511 — PGS.TS. Phạm Đức An (cam_bien_38_anh tr.8 — Câu 1.2)"
  },
  {
    "id": "m289",
    "chapter": "c1",
    "hasCalc": false,
    "trap": false,
    "prompt": "Độ phân giải của cảm biến là gì?",
    "options": [
      "Là khoảng thời gian hệ thống đo phản ứng với thay đổi của giá trị đo",
      "Là khả năng xác định biến thiên đầu vào nhỏ nhất mà cảm biến có thể nhận ra và có thay đổi tín hiệu ở đầu ra",
      "Là thời gian hoạt động trong điều kiện xác định mà không phát sinh lỗi",
      "Là độ dốc của đường cong đặc tính đầu ra-đầu vào của cảm biến"
    ],
    "answers": [
      1
    ],
    "explanation": "Độ phân giải là biến thiên đầu vào nhỏ nhất tạo ra sự thay đổi phát hiện được ở đầu ra. (A là thời gian đáp ứng, C là độ tin cậy, D là độ nhạy).",
    "source": "Đề thi ME4511 — PGS.TS. Phạm Đức An (cam_bien_38_anh tr.8 — Câu 1.3)"
  },
  {
    "id": "m290",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Trong phạm vi môn học, khuếch đại thuật toán thường được sử dụng ở vùng làm việc nào?",
    "options": [
      "Vùng bão hòa",
      "Cả vùng khuếch đại và vùng bão hòa",
      "Vùng khuếch đại",
      "Vùng đệm"
    ],
    "answers": [
      1
    ],
    "explanation": "Trong ME4511, Op-Amp được dùng ở cả vùng khuếch đại tuyến tính (có phản hồi âm: KĐ đảo, không đảo, đệm, vi sai, IA) và vùng bão hòa (mạch so sánh comparator tạo tín hiệu số DO / phát hiện ngưỡng như LM358).",
    "source": "Đề thi ME4511 — PGS.TS. Phạm Đức An (cam_bien_38_anh tr.8 — Câu 1.4)"
  },
  {
    "id": "m291",
    "chapter": "c3",
    "hasCalc": false,
    "trap": false,
    "prompt": "Phát biểu nào đúng về khái niệm khuếch đại thuật toán lý tưởng?",
    "options": [
      "Khuếch đại thuật toán lý tưởng có hệ số khuếch đại vòng hở vô cùng lớn",
      "Khuếch đại thuật toán lý tưởng có trở kháng ra bằng 0",
      "Khuếch đại thuật toán lý tưởng là các loại khuếch đại thuật toán được chế tạo với tiêu chuẩn cao và có các đặc tính kỹ thuật tốt nhất",
      "Khuếch đại thuật toán lý tưởng được ghép bởi các transistor lý tưởng"
    ],
    "answers": [
      0,
      1
    ],
    "explanation": "Op-Amp lý tưởng là mô hình toán học xấp xỉ có Avo → ∞, trở kháng vào Rin → ∞ và trở kháng ra Rout = 0 (không phải linh kiện thực tế chế tạo tiêu chuẩn cao).",
    "source": "Đề thi ME4511 — PGS.TS. Phạm Đức An (cam_bien_38_anh tr.8 — Câu 1.5)"
  },
  {
    "id": "m292",
    "chapter": "c4",
    "hasCalc": false,
    "trap": false,
    "prompt": "Thành phần nào giữ vai trò quyết định đến độ phân giải của ADC?",
    "options": [
      "Khâu rời rạc hóa",
      "Khâu lưu trữ dữ liệu",
      "Khâu lấy mẫu",
      "Khâu lượng tử hóa"
    ],
    "answers": [
      3
    ],
    "explanation": "Khâu lượng tử hóa (Quantization) chia dải điện áp tham chiếu thành 2^N mức rời rạc, quyết định trực tiếp độ phân giải ΔV = V_ref / 2^N của ADC.",
    "source": "Đề thi ME4511 — PGS.TS. Phạm Đức An (cam_bien_38_anh tr.8 — Câu 1.6)"
  }
];
})();
