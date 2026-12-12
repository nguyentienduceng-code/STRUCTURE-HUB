import Phase2Calculator from './Phase2Calculator';
import { group, rows } from './phase2Fields';
import { calculateGeoSanityAndFem } from '../../services/phase2Engines';

const samples = [
  ['M1', 34.2, 46, 23, 18.4, 2.71, 24.5, 16.2],
  ['M2', 35.1, 47.2, 23.5, 18.2, 2.70, 26, 15.8],
  ['M3', 33.8, 45.5, 22.8, 18.5, 2.71, 23.2, 16.9],
  ['M4', 38, 46.5, 23.1, 20.2, 2.72, 25, 16],
  ['M5', 34.8, 46.8, 23.2, 18.3, 2.70, 27.4, 15.4],
  ['M6', 35.6, 47.5, 23.6, 18.2, 2.71, 22.8, 16.5],
  ['M7', 34, 46, 23, 18.4, 2.71, 68, 16.1],
  ['M8', 34.5, 46.2, 23.1, 18.3, 2.70, 25.1, 16.3],
].map(([id, W_pct, WL_pct, WP_pct, gamma_kNm3, Gs, c_kPa, phi_deg]) =>
  ({ id, W_pct, WL_pct, WP_pct, gamma_kNm3, Gs, c_kPa, phi_deg }));

const layers = [
  ['Bùn sét mềm', 12, 'SOFT_CLAY', 1, 14, 5, 20, 15.8, 85, 4200, 3000, 16800, 1, 0.55],
  ['Sét pha cứng', 10, 'STIFF_CLAY', 14, 90, 22, 25, 19.4, 220, 22000, 18000, 66000, 0.8, 0.65],
  ['Cát chặt', 18, 'SAND', 32, null, 1, 35, 20.2, 310, 48000, 48000, 144000, 0.5, 0.75],
].map(([name, thickness_m, soilType, N60, su_kPa, c_eff_kPa, phi_eff_deg, gamma_kNm3, vs_ms, E50_ref, Eoed_ref, Eur_ref, m, R_inter]) =>
  ({ name, thickness_m, soilType, N60, su_kPa, c_eff_kPa, phi_eff_deg, gamma_kNm3, vs_ms, E50_ref, Eoed_ref, Eur_ref, m, R_inter }));

const tabs = [{
  label: 'Mẫu đất và thống kê',
  researchFigures: ['geo_sanity_and_tcvn9153'],
  calculate: calculateGeoSanityAndFem,
  mapInput: ({ rawLabSamples, statisticalRows }) => ({
    rawLabSamples,
    statistics: {
      criticalByN: Object.fromEntries(statisticalRows.map(({ n, vcrit }) => [n, vcrit])),
      studentByN: Object.fromEntries(statisticalRows.map(({ n, t85, t95 }) => [n, { t85, t95 }])),
    },
  }),
  fields: [
    rows('statisticalRows', 'Ngưỡng theo cỡ mẫu. Số điền sẵn là dữ liệu minh họa cần đối chiếu.', [
      ['n', 'Số mẫu n', null], ['vcrit', 'Ngưỡng ngoại lai vcrit', null],
      ['t85', 'Student t (0,85)', null], ['t95', 'Student t (0,95)', null],
    ], [{ n: 6, t85: 1.156, t95: 2.015 }, { n: 7, vcrit: 2.02 }]),
    rows('rawLabSamples', 'Mẫu đất', [
      ['id', 'Mã mẫu', ''], ['W_pct', 'W (%)', null], ['WL_pct', 'WL (%)', null], ['WP_pct', 'WP (%)', null],
      ['gamma_kNm3', 'γ (kN/m³)', null], ['Gs', 'Gs', null], ['c_kPa', 'c (kPa)', null],
      ['phi_deg', 'φ (°)', null], ['N_SPT', 'N SPT nếu có', null],
      ['belowWaterTable', 'Dưới mực nước ngầm', false], ['uuSaturated', 'Mẫu UU bão hòa', false],
      ['cu_kPa', 'cu thí nghiệm (kPa)', null], ['vs_ms', 'Vs (m/s)', null],
    ], samples),
  ],
}, {
  label: 'Plaxis, SAFE và Vs30',
  figureCodes: ['2-04'],
  calculate: calculateGeoSanityAndFem,
  fields: [
    rows('boreholeLayers', 'Các lớp đất, tính từ mặt địa hình', [
      ['name', 'Tên lớp', ''], ['thickness_m', 'Chiều dày (m)', null],
      ['soilType', 'Nhóm đất', 'SOFT_CLAY', [['SOFT_CLAY', 'Sét mềm'], ['STIFF_CLAY', 'Sét cứng'], ['SAND', 'Cát']]],
      ['N60', 'N60', null], ['su_kPa', 'su (kPa)', null], ['c_eff_kPa', 'c′ (kPa)', null],
      ['phi_eff_deg', 'φ′ (°)', null], ['vs_ms', 'Vs (m/s)', null], ['gamma_kNm3', 'γ (kN/m³)', null],
      ['wallType', 'Loại tường', 'DWALL', [['DWALL', 'Tường vây'], ['SECANT', 'Cọc giao nhau'], ['SHEET_PILE', 'Cừ thép']]],
      ['E50_ref', 'E50ref đã hiệu chỉnh (kPa)', null], ['Eoed_ref', 'Eoedref (kPa)', null],
      ['Eur_ref', 'Eurref (kPa)', null], ['m', 'Số mũ m', null], ['R_inter', 'Rinter đã hiệu chỉnh', null],
      ['gamma07', 'Ngưỡng biến dạng γ₀,₇', null],
      ['qc_kPa', 'qc xuyên tĩnh (kPa)', null], ['u2_kPa', 'Áp lực lỗ rỗng u₂ (kPa)', null],
      ['coneAreaRatio', 'Tỷ lệ diện tích mũi côn a', null], ['sigmaV0_kPa', 'Ứng suất tổng thẳng đứng σv₀ (kPa)', null],
      ['Nkt', 'Hệ số côn đã hiệu chỉnh', null], ['vaneSu_kPa', 'Sức kháng cắt cánh (kPa)', null],
      ['vaneFactor', 'Hệ số hiệu chỉnh cắt cánh', null],
    ], layers),
    ['specialGroundType', 'Nhóm nền đặc biệt do kỹ sư xác nhận', '', [['', 'Chưa xác nhận'], 'E', 'S1', 'S2']],
    ['raftWidth_m', 'Bề rộng móng bè (m)', 24],
    group('winkler', 'Hệ số nền SAFE', [
      ['E0_kPa', 'E₀ (kPa)', 22000], ['nu', 'Hệ số Poisson', 0.30], ['Is', 'Hệ số hình dạng Is', 0.88],
      ['centerFactor', 'Hệ số vùng tâm', 0.8], ['edgeFactor', 'Hệ số vùng biên', 1.6],
    ]),
  ],
}];

export default function CalcGeoSanityAndFem() {
  return <Phase2Calculator moduleId="GEO_SANITY_STATS_AND_FEM" title="Kiểm tra mẫu đất, thống kê và tham số mô hình" tabs={tabs} />;
}
