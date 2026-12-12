import { TankWallDiagram, CfrpBeamDiagram, SlabDeflectionDiagram } from '../TechnicalDiagrams';
import Phase2Calculator from './Phase2Calculator';
import { group } from './phase2Fields';
import { calculateRCSpecialDurability } from '../../services/phase2Engines';

const tabs = [{
  label: 'Nứt thành bể',
  Diagram: TankWallDiagram,
  calculate: calculateRCSpecialDurability,
  fields: [group('tankWall', 'Tiết diện thành bể và mô men trên dải 1 m', [
    ['H_m', 'Chiều cao (m)', 3.5], ['h_mm', 'Chiều dày (mm)', 300], ['cover_mm', 'Lớp bảo vệ (mm)', 40],
    ['concreteGrade', 'Cấp bê tông', 'B30', ['B25', 'B30', 'B35', 'B40', 'B45']],
    ['rebarGrade', 'Mác thép', 'CB400V', ['CB400V', 'CB500V']],
    ['barDia_mm', 'Đường kính thanh (mm)', 16], ['spacing_mm', 'Bước thanh (mm)', 100],
    ['Rbt_ser_MPa', 'Rbt,ser theo cấp bê tông (MPa)', 1.75], ['Es_MPa', 'Es (MPa)', 200000],
    ['plasticFactor', 'Wpl / Wel đã xác định', null], ['Abt_mm2', 'Diện tích vùng kéo Abt (mm²)', null],
    ['leverArm_mm', 'Cánh tay đòn từ mô hình (mm)', null],
    ['M_dh_kNm', 'M dài hạn (kN·m/m)', 101.55], ['M_tot_kNm', 'M tổng (kN·m/m)', 121.46],
    ['M_uls_kNm', 'M ULS (kN·m/m)', 134.46], ['M_Rd_kNm', 'Sức kháng uốn (kN·m/m)', null],
    ['shortCrackLimit_mm', 'Giới hạn nứt ngắn hạn (mm)', 0.30],
  ])],
}, {
  label: 'Võng SAFE và độ bền lâu',
  Diagram: SlabDeflectionDiagram,
  calculate: calculateRCSpecialDurability,
  fields: [
    group('safeDeflectionCases_mm', 'Chuyển vị tại cùng vị trí và cùng quy ước dấu', [
      ['span_mm', 'Nhịp (mm)', 8400], ['f_base_inst', 'Võng trước khi lắp vách (mm)', 9.5],
      ['f_inst_all', 'Võng tức thời toàn tải (mm)', 16.8], ['f_inst_sus', 'Võng tức thời tải duy trì (mm)', 13.2],
      ['f_LT_sus', 'Võng dài hạn tải duy trì (mm)', 28.4], ['totalLimitRatio', 'Giới hạn võng tổng L/n', 250],
      ['incLimitRatio', 'Giới hạn võng gia tăng L/n', 500],
    ]),
    group('durability', 'TCVN 12041:2017. Nhập cmin từ bảng đã đối chiếu.', [
      ['exposureClass', 'Môi trường', 'XS1', ['X0', 'XC1', 'XC2', 'XC3', 'XC4', 'XD1', 'XD2', 'XD3', 'XS1', 'XS2', 'XS3', 'XA1', 'XA2', 'XA3']],
      ['serviceLifeYears', 'Tuổi thiết kế (năm)', 100, [50, 100]], ['isPrestressed', 'Cấu kiện dự ứng lực', false],
      ['c_min_mm', 'Lớp bảo vệ tối thiểu (mm)', null], ['tolerance_mm', 'Dung sai lớp bảo vệ (mm)', 10],
    ]),
  ],
}, {
  label: 'Gia cường CFRP',
  Diagram: CfrpBeamDiagram,
  calculate: calculateRCSpecialDurability,
  fields: [group('cfrpFlexure', 'Dầm hiện hữu và lớp gia cường', [
    ['b_mm', 'Bề rộng (mm)', 300], ['h_mm', 'Chiều cao (mm)', 600], ['d_mm', 'Chiều cao làm việc (mm)', 550],
    ['fc_MPa', 'f′c (MPa)', 25], ['Ec_MPa', 'Ec (MPa)', 23500], ['Es_MPa', 'Es (MPa)', 200000],
    ['fy_MPa', 'Giới hạn chảy thép hiện hữu (MPa)', 400], ['As_mm2', 'Cốt thép hiện hữu (mm²)', 942.5], ['M_DL_kNm', 'M khi dán (kN·m)', 85],
    ['Mu_target_kNm', 'Mục tiêu Mu (kN·m)', 229.6], ['n_plies', 'Số lớp CFRP', 2],
    ['bf_mm', 'Bề rộng CFRP (mm)', 250], ['tf_mm', 'Chiều dày một lớp (mm)', 0.167],
    ['Ef_MPa', 'Ef (MPa)', 230000], ['CE', 'Hệ số môi trường CE', 0.85],
    ['eps_fu_star', 'Biến dạng đứt εfu*', 0.015],
    ['Mns_kNm', 'Mns theo phân tích tiết diện (kN·m)', 192.6],
    ['Mnf_kNm', 'Mnf theo phân tích tiết diện (kN·m)', 79.7], ['phi', 'Hệ số sức kháng φ', 0.9],
  ])],
}];

export default function CalcRCSpecialDurability() {
  return <Phase2Calculator moduleId="RC_SPECIAL_AND_DURABILITY" title="Bê tông cốt thép đặc thù và độ bền lâu" tabs={tabs} />;
}
