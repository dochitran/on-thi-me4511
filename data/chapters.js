(function () {
  window.CBApp = window.CBApp || {};

  CBApp.chapters = [
    {
      id: "c1",
      short: "Chương 1",
      title: "Khái niệm, Phân loại & Hệ thống đo",
      sources: "Slide thầy An (tr.24–43, 57), Slide thầy Tuấn (tr.1–5, 22–23), Pallás-Areny Ch.1",
      focus: "Định nghĩa sensor/transducer, hệ đo & điều khiển mở/đóng, phân loại Active vs Passive (có bẫy!), cảm biến số & STIM/TEDS."
    },
    {
      id: "c2",
      short: "Chương 2",
      title: "Đặc trưng cảm biến & Sai số",
      sources: "Slide thầy An (tr.44–56, 60–62), Slide thầy Tuấn (tr.6–10), Regtien Ch.3",
      focus: "Đường chuẩn, độ nhạy, độ phân giải, accuracy vs precision, độ tuyến tính, hysteresis, bậc cảm biến 0/1/2, hiệu ứng tải, các loại sai số."
    },
    {
      id: "c3",
      short: "Chương 3",
      title: "Giảm sai số & Mạch Op-Amp xử lý tín hiệu",
      sources: "Slide thầy An (tr.63–112), Slide thầy Tuấn (tr.11–17), Alciatore Ch.5",
      focus: "5 kỹ thuật giảm sai số (Bù, Phản hồi, Lọc, Điều chế, Chỉnh sửa), Op-Amp lý tưởng & phản hồi âm, mạch đảo/không đảo/đệm/cộng/vi sai/IA, CMRR & offset."
    },
    {
      id: "c4",
      short: "Chương 4",
      title: "Mạch cầu Wheatstone, ADC & Truyền tín hiệu",
      sources: "Slide thầy An (tr.113–129), Slide thầy Tuấn (tr.17–23), Alciatore Ch.8",
      focus: "Cầu Wheatstone cân bằng/không cân bằng, tỏa nhiệt khi tăng Vref, 4 bước ADC, định lý Nyquist, LSB & sai số lượng tử hóa, 3 kiến trúc ADC, chuẩn 4–20 mA."
    },
    {
      id: "c5",
      short: "Chương 5",
      title: "Cảm biến vị trí, Tiệm cận & Encoder",
      sources: "Slide thầy An (tr.132–156), Alciatore Ch.9.2",
      focus: "Tiệm cận cảm ứng/điện dung/quang/siêu âm, chiết áp, LVDT & giải điều chế, Resolver, Encoder tuyệt đối (Gray vs Nhị phân) & tương đối (pha A/B, 1X/2X/4X, jitter)."
    },
    {
      id: "c6",
      short: "Chương 6",
      title: "Strain Gauge & Cảm biến nhiệt độ",
      sources: "Slide thầy An (tr.157–200), Alciatore Ch.9.3–9.4, Pallás-Areny Ch.2",
      focus: "Strain gauge & hệ số đo F, dán lên loadcell, cấu hình cầu 1/4–1/2–toàn cầu & dây 2/3/4, RTD (Pt100), Thermistor (NTC/PTC), Thermocouple (Seebeck) & IC LM35."
    }
  ];
})();
