export const moduleSearch = [
  { id: "deadload", code: "1.1", standard: "TCVN 2737:2023 (Mục 5)", title: "Tích lũy Tĩnh tải Sàn Hoàn thiện & Tường trên Dầm" },
  { id: "liveload", code: "1.2", standard: "TCVN 2737:2023 (Điều 8.3)", title: "Chiết giảm Hoạt tải Sử dụng Sàn & Cột/Tường" },
  { id: "wind", code: "1.3", standard: "TCVN 2737:2023 (Điều 10.2)", title: "Tải trọng Gió Động Tác dụng lên Công trình" },
  { id: "combos", code: "1.4", standard: "TCVN 2737:2023 (Điều 5, 8 & 10)", title: "Trình tạo Tổ hợp ULS/SLS & Bao Nội lực Envelope" },
  { id: "combo-pro", code: "1.5", standard: "TCVN 2737:2023", title: "Tạo tổ hợp tải trọng nâng cao" },
  { id: "beam", code: "2.1", standard: "TCVN 5574:2018 (Điều 8.1.2)", title: "Cốt thép Dầm BTCT chịu Uốn (Cốt đơn)" },
  { id: "beamadvanced", code: "2.2", standard: "TCVN 5574:2018 (Điều 8.1.2 & 8.1.3)", title: "Dầm BTCT Cốt kép & Cốt đai Cắt Toàn diện" },
  { id: "rccolumn", code: "2.3", standard: "TCVN 5574:2018 (Mục 8.1.4)", title: "Cột BTCT Nén Lệch tâm xiên (Công thức Bresler)" },
  { id: "twowayslab", code: "2.4", standard: "TCVN 5574:2018 (Mục 8.1.2)", title: "Ô bản Sàn BTCT 2 phương kê 4 cạnh (Marcus)" },
  { id: "punching", alias: "B4", code: "2.5", standard: "TCVN 5574:2018 (Mục 8.1.6)", title: "Kiểm toán Chọc thủng Sàn nấm & Đài cọc" },
  { id: "anchorage", code: "2.6", standard: "TCVN 5574:2018 (Điều 10.3.5)", title: "Chiều dài Neo & Nối chồng Cốt thép" },
  { id: "rc-special", code: "2.7", standard: "TCVN 5574:2018 / TCVN 12041:2017", title: "Thành bể, võng SAFE, độ bền lâu và CFRP" },
  { id: "steelbeam", code: "3.1", standard: "TCVN 5575:2024 (Mục 8.1, 8.2)", title: "Kiểm toán Dầm Thép hình chữ I (Bền Uốn, Cắt & LTB)" },
  { id: "bolt", code: "3.2", standard: "TCVN 5575:2024 (Điều 14.2)", title: "Khả năng Chịu lực Bu lông Cường độ cao" },
  { id: "steel-base-geo", code: "3.3", standard: "TCVN 14594:2026 / DR-04–05", title: "Bản đế thép, xà gồ và thanh chống" },
  { id: "globalstability", code: "4.1", standard: "TCVN 2737:2023 & TCVN 5574:2018", title: "Kiểm toán Ổn định Tổng thể Công trình (Lật, Trượt, P-Delta & Chuyển vị)" },
  { id: "pt-fire", code: "5.2", standard: "ACI 318-25 / ISO 834", title: "Sàn PT, chịu lửa và chống đỡ" },
  { id: "pile", code: "5.1", standard: "TCVN 10304:2025 (Phụ lục D) / 2014 (Phụ lục G)", title: "Sức chịu tải Cọc đơn theo Chỉ số SPT" },
  { id: "geo-sanity", code: "4.2", standard: "TCVN 9153:2012 / DR-02", title: "Mẫu đất, thống kê, Plaxis HS-Small và SAFE" },
];

export const calculatorGroupIds = ['loads', 'concrete', 'steel', 'stability', 'geotech'];
