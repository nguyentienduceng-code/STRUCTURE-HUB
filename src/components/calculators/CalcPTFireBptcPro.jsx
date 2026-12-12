import { FireCurveDiagram } from '../TechnicalDiagrams';
import Phase2Calculator from './Phase2Calculator';
import { group, rows } from './phase2Fields';
import { calculatePTFireBptcPro } from '../../services/phase2Engines';

const tabs = [{
  label: 'Sàn dự ứng lực',
  figureCodes: ['8-03'],
  calculate: calculatePTFireBptcPro,
  fields: [group('ptSlab', 'Ô sàn PT hai phương. Nhập sức kháng từ phân tích tiết diện.', [
    ['L_m', 'Nhịp ô vuông (m)', 10.5], ['h_mm', 'Chiều dày sàn (mm)', 250], ['colSize_mm', 'Bề rộng cột (mm)', 700],
    ['fc_MPa', 'f′c (MPa)', 35], ['fci_MPa', 'f′ci khi căng (MPa)', 25], ['w_DL_kPa', 'Tĩnh tải (kPa)', 8.25],
    ['w_LL_kPa', 'Hoạt tải (kPa)', 2.5], ['strandsPerBay', 'Số sợi mỗi nhịp', 36], ['drape_mm', 'Độ võng quỹ đạo cáp (mm)', 170],
    ['As_top_mm2m', 'Thép gối (mm²/m)', 1026], ['strandArea_mm2', 'Diện tích một sợi (mm²)', 140], ['fpe_MPa', 'fpe (MPa)', 1118],
    ['f_top_service_MPa', 'Ứng suất thớ trên sử dụng theo mô hình (MPa)', 2.77],
    ['Mu_kNm_m', 'Mu (kN·m/m)', 172.4], ['phiMn_kNm_m', 'φMn (kN·m/m)', 212.7],
    ['Vu_kN', 'Vu (kN)', 1521], ['phiVn_kN', 'φVn sau gia cường (kN)', 1716],
    ['phiVcNoStud_kN', 'φVc trước khi gia cường (kN)', null],
    ['directionCount', 'Số phương cáp tương đương', 2, [1, 2]], ['tendonLength_m', 'Chiều dài cáp triển khai mỗi nhịp (m)', null],
  ])],
}, {
  label: 'Cột thép chịu lửa',
  Diagram: FireCurveDiagram,
  researchFigures: ['fire_and_transfer_shoring'],
  calculate: calculatePTFireBptcPro,
  fields: [group('steelFire', 'Tiết diện chữ H, lớp bảo vệ và cháy tiêu chuẩn ISO 834', [
    ['H_mm', 'H (mm)', 400], ['B_mm', 'B (mm)', 400], ['tw_mm', 'Bụng (mm)', 13], ['tf_mm', 'Cánh (mm)', 21],
    ['areaActual_mm2', 'Diện tích tiết diện thực (mm²)', 21454],
    ['exposure', 'Bề mặt chịu lửa', '4_SIDED_CONTOUR', [['3_SIDED', '3 mặt theo biên dạng'], ['4_SIDED_CONTOUR', '4 mặt theo biên dạng'], ['4_SIDED_BOX', '4 mặt dạng hộp']]],
    ['mu0', 'Mức sử dụng khi cháy μ₀', 0.45], ['targetMinutes', 'Thời gian kiểm tra (phút)', 120, [60, 90, 120]],
    ['lambda_p_WmK', 'λp (W/m·K)', 0.12], ['dp_mm', 'Chiều dày bảo vệ (mm)', 20],
    ['rho_p_kgm3', 'Khối lượng riêng lớp bảo vệ (kg/m³)', 550], ['cp_JkgK', 'Nhiệt dung lớp bảo vệ (J/kg·K)', 1100],
  ])],
}, {
  label: 'Chống đỡ tầng chuyển',
  figureCodes: ['8-05'],
  researchFigures: ['fire_and_transfer_shoring'],
  calculate: calculatePTFireBptcPro,
  mapInput: ({ transferShoring, floors }) => ({
    transferShoring: {
      ...transferShoring, supportingFloorAges_days: floors.map(row => row.age),
      relativeStiffness_I: floors.map(row => row.I),
    },
  }),
  fields: [
    group('transferShoring', 'Tải của một đợt đổ. Ví dụ đợt 1 trong phương án hai đợt dùng 29 kPa và bốn sàn đỡ.', [
      ['transferThick_m', 'Chiều dày tầng chuyển (m)', 2], ['q_tc_kPa', 'Tải thi công của đợt (kPa)', 55],
      ['floorSW_kPa', 'Tự trọng sàn đỡ (kPa)', 5.5], ['floorCap28d_kPa', 'Sức kháng ở 28 ngày (kPa)', 15],
      ['cementAgeFactor', 'Hệ số phát triển cường độ s', 0.25],
    ]),
    rows('floors', 'Sàn đỡ, theo thứ tự từ trên xuống', [
      ['age', 'Tuổi bê tông (ngày)', null], ['I', 'Mô men quán tính tương đối', 1],
    ], [{ age: 14 }, { age: 21 }, { age: 28 }]),
  ],
}];

export default function CalcPTFireBptcPro() {
  return <Phase2Calculator moduleId="PT_FIRE_AND_BPTC_PRO" title="Sàn PT, chịu lửa và chống đỡ tầng chuyển" tabs={tabs} />;
}
