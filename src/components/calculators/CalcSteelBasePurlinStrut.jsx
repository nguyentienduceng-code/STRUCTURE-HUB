import { BasePlateDiagram, ExcavationDiagram, PurlinUpliftDiagram } from '../TechnicalDiagrams';
import Phase2Calculator from './Phase2Calculator';
import { group, rows } from './phase2Fields';
import { calculateSteelBasePurlinStrut } from '../../services/phase2Engines';

const tabs = [{
  label: 'Bản đế và khóa chống trượt',
  Diagram: BasePlateDiagram,
  calculate: calculateSteelBasePurlinStrut,
  fields: [group('basePlate', 'Bản đế chịu uốn một phương', [
    ['colProfile', 'Tiết diện cột', 'H400×300×12×18'], ['L_mm', 'L theo phương uốn (mm)', 600],
    ['B_mm', 'Bề rộng (mm)', 460], ['fyd_MPa', 'fyd (MPa)', 325], ['Rb_loc_MPa', 'Rb,loc (MPa)', 16.6],
    ['boltDia_mm', 'Đường kính bu lông (mm)', 27], ['boltGrade', 'Cấp bu lông', '5.6', ['5.6', '8.8', 'F1554_55']],
    ['nBoltsPerSide', 'Số bu lông mỗi phía', 4], ['boltOffsetFromCenter_mm', 'Khoảng cách hàng bu lông đến tâm (mm)', 250],
    ['boltTensionRd_kN', 'Sức kháng kéo mỗi bu lông theo hồ sơ (kN)', 96.4],
    ['overhang_mm', 'Cánh hẫng bản đế (mm)', 110], ['mu_c', 'Hệ số ma sát thiết kế', 0.4],
    ['lugBearingRd_kN', 'Sức kháng ép khóa theo hồ sơ (kN)', 154.7],
    rows('concurrentCases', 'Nội lực đồng thời. N dương khi nén.', [
      ['name', 'Tên tổ hợp', ''], ['N_kN', 'N (kN)', null], ['M_kNm', 'M (kN·m)', null], ['V_kN', 'V (kN)', null],
    ], [{ name: 'Tổ hợp chính', N_kN: 950, M_kNm: 280, V_kN: 110 }, { name: 'Gió nhổ', N_kN: 180, M_kNm: 260, V_kN: 110 }]),
  ])],
}, {
  label: 'Xà gồ Z',
  Diagram: PurlinUpliftDiagram,
  calculate: calculateSteelBasePurlinStrut,
  fields: [group('zPurlin', 'Xà gồ chịu gió hút. Nhập sức kháng theo điều kiện giằng thực tế.', [
    ['profile', 'Tiết diện', 'Z200×75×20×2,0'], ['fy_MPa', 'fy (MPa)', 450],
    ['span_m', 'Nhịp (m)', 7.5], ['spacing_m', 'Bước xà gồ (m)', 1.5],
    ['q_uls_uplift_kNm', 'Tải đường ròng ULS (kN/m)', -3.26], ['isLappedContinuous', 'Lồng chồng liên tục', false],
    ['sagRodRows', 'Số hàng ti', 1, [0, 1, 2]], ['momentCoefficient', 'kM từ mô hình liên tục', null],
    ['phiMn_restraint_kNm', 'Sức kháng trước giảm do gió hút (kN·m)', 17.36],
    ['R_factor', 'R theo phương pháp đã đối chiếu', 0.7],
  ])],
}, {
  label: 'Đẩy trồi và thanh chống',
  Diagram: ExcavationDiagram,
  researchFigures: ['excavation_drift_hcm'],
  calculate: calculateSteelBasePurlinStrut,
  fields: [group('excavationHeave', 'Hố đào và thanh chống', [
    ['H_m', 'Chiều sâu đào (m)', 12], ['B_m', 'Bề rộng (m)', 24], ['L_m', 'Chiều dài (m)', 48],
    ['cu_kPa', 'cu (kPa)', 28], ['gamma_kNm3', 'γ đất (kN/m³)', 17.5], ['qs_kPa', 'Hoạt tải mặt đất (kPa)', 20],
    ['Nc_BE', 'Nc từ biểu đồ Bjerrum–Eide', 6.26],
    ['strutUnbracedL0_m', 'Chiều dài tính toán (m)', 12], ['strutProfile', 'Tiết diện thanh chống', 'H350×350×12×19'],
    ['apparentPressure_kPa', 'Áp lực đất biểu kiến (kPa)', 134.4], ['tributaryHeight_m', 'Chiều cao truyền tải (m)', 3.8],
    ['strutSpacing_m', 'Bước thanh chống (m)', 6], ['strutNRd_kN', 'Sức kháng ổn định (kN)', 1425],
    ['strutLoadFactor', 'Hệ số tải thiết kế', 1.35], ['preloadMin', 'Tỷ lệ kích nhỏ nhất', 0.5], ['preloadMax', 'Tỷ lệ kích lớn nhất', 0.7],
  ])],
}];

export default function CalcSteelBasePurlinStrut() {
  return <Phase2Calculator moduleId="STEEL_BASEPLATE_PURLIN_STRUT" title="Bản đế, xà gồ và thanh chống" tabs={tabs} />;
}
