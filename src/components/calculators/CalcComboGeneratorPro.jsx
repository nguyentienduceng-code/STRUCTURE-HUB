import Phase2Calculator from './Phase2Calculator';
import { group, rows } from './phase2Fields';
import { calculateComboGeneratorPro } from '../../services/phase2Engines';

const tabs = [{
  label: 'Tổ hợp tải trọng',
  figureCodes: ['3-03'],
  researchFigures: ['gamma_n_divergence', 'wind_uplift_and_concurrent_nm'],
  calculate: calculateComboGeneratorPro,
  mapInput: values => ({
    ...values, standardsLock: ['TCVN_2737_2023', 'TCVN_9386_2025', 'TCVN_10304_2025', 'TCVN_9362_2026'],
  }),
  fields: [
    ['projectType', 'Loại công trình', 'RC_HIGHRISE', [['RC_HIGHRISE', 'Nhà cao tầng BTCT'], ['PEB_CRANE', 'Khung PEB cầu trục'], ['BASEMENT_ONLY', 'Phần ngầm độc lập']]],
    ['consequenceClass', 'Cấp hậu quả', 'C2', ['C1', 'C2', 'C3']],
    ['includeNotionalLoadAISC', 'Xuất tổ hợp đối chiếu AISC DAM', false],
    group('loadPatterns', 'Các trường hợp tải', [
      ['DL_RC', 'Tĩnh tải BTCT · DL_RC', true], ['DL_STEEL', 'Tĩnh tải thép · DL_STEEL', false],
      ['SDL_FINISH', 'Tĩnh tải hoàn thiện · SDL_FINISH', true], ['DL_SOIL', 'Đất · DL_SOIL', false],
      ['DL_LIQUID', 'Chất lỏng · DL_LIQUID', false], ['uplift', 'Đẩy nổi UPLIFT', false],
      ['fireTruck', 'Xe chữa cháy', false], ['fireTruckFactor', 'γf xe chữa cháy theo hồ sơ', null],
      ['notionalVertical_kN', 'Tải đứng DAM Yi (kN)', null],
      group('permanentFactors', 'Hệ số tĩnh tải theo hồ sơ', [
        ['DL_RC', 'γf bê tông', 1.1], ['DL_STEEL', 'γf thép', 1.05],
        ['SDL_FINISH', 'γf hoàn thiện', 1.2], ['DL_SOIL', 'γf đất', 1.15], ['DL_LIQUID', 'γf chất lỏng', 1],
      ]),
      rows('liveLoads', 'Hoạt tải. Đặt tải chủ đạo thường dùng ở dòng đầu.', [
        ['name', 'Tên load case', ''], ['qk_kPa', 'qk (kPa)', null],
        ['isLongTerm', 'Thành phần dài hạn', false], ['psi_L', 'ψL theo hồ sơ', null],
        ['psi_Ei', 'ψEi theo hồ sơ', null], ['gamma_f', 'γf hoạt tải theo hồ sơ', null],
      ], [{ name: 'Q_OFFICE', qk_kPa: 2, psi_L: 0.35, psi_Ei: 0.3, gamma_f: 1.2 }]),
      group('wind', 'Gió', [
        ['W0_kPa', 'W₀ chu kỳ 20 năm (kPa)', 0.95], ['includeTorsion', 'Có trường hợp xoắn Mz', false],
        ['includeInternalCi', 'Tách hai dấu hệ số áp lực trong', false],
      ]),
      group('seismic', 'Động đất', [
        ['enabled', 'Có động đất', true], ['spectrumType', 'Loại phổ đã khai báo', 'TYPE_1_NORTH', [['TYPE_1_NORTH', 'Loại 1'], ['TYPE_2_SOUTH', 'Loại 2']]],
        ['gamma_I', 'γI đã tính trong load case', 1],
      ]),
      group('crane', 'Cầu trục', [
        ['count', 'Số cầu trục', 0, [0, 1, 2]], ['dutyClass', 'Chế độ làm việc', '5K', ['1K', '2K', '3K', '4K', '5K', '6K', '7K', '8K']],
        ['hasBrakeT', 'Có lực hãm ngang', false], ['psi_t', 'ψt hai cầu trục theo hồ sơ', null],
      ]),
    ]),
  ],
}];

export default function CalcComboGeneratorPro() {
  return <Phase2Calculator moduleId="A4_PRO_COMBO_GENERATOR" title="Tạo tổ hợp tải trọng nâng cao" tabs={tabs} />;
}
