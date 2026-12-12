export const chapterGroups = [
  {
    name: "Cơ sở thiết kế",
    chapters: [
      { code: "0", label: "Pháp lý & Quy chuẩn", path: "/legal-standards", description: "Luật XD 135/2025, NĐ 217/2026, TT 34/2026 & Bảng chốt tiêu chuẩn." },
      { code: "1", label: "Nền tảng Kỹ thuật", path: "/engineering-foundations", description: "Cơ sở sức bền và đặc trưng vật liệu." },
      { code: "2", label: "Thông số Vật liệu", path: "/parameters", description: "Bê tông, cốt thép, thép hình, liên kết và đất nền." },
      { code: "3", label: "Tải trọng & Tổ hợp", path: "/loads-combinations", description: "TCVN 2737:2023, ASCE 7-22." },
    ],
  },
  {
    name: "Thiết kế cấu kiện",
    chapters: [
      { code: "4", label: "BTCT Cấu kiện", path: "/rc-components", description: "Thiết kế Dầm, Cột, Sàn, Vách (TCVN 5574:2018)." },
      { code: "5", label: "Cấu kiện Thép", path: "/steel-components", description: "TCVN 5575:2024, Bi-mô men, LTB & AISC 360-22." },
      { code: "5B", label: "Kết cấu Khối xây", path: "/masonry-components", description: "TCVN 5573:2025, gạch AAC, tường chịu gió & độ bền lâu." },
    ],
  },
  {
    name: "Phân tích công trình",
    chapters: [
      { code: "6", label: "Ổn định Tổng thể", path: "/global-stability", description: "TCVN 9386:2025, P-Delta, Chống lật, Chuyển vị." },
      { code: "7", label: "Nền móng & Hố đào", path: "/geotechnical-foundations", description: "TCVN 9362:2026, TCVN 10304:2025 & Plaxis HS-Small." },
      { code: "8", label: "Lý thuyết Nâng cao", path: "/advanced-theories", description: "FEM, PBD, STM, Sàn PT, CFT, Chịu lửa & BPTC." },
    ],
  },
];
