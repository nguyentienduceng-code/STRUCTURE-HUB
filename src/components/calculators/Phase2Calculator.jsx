import { formatRatio } from '../../utils/resultDisplay';
import CalculatorReferenceFigures from './CalculatorReferenceFigures';
import { fieldsToValues } from './phase2Fields';
import { useId, useState } from 'react';
import { buildPhase2Handoff } from '../../services/phase2Engines';

const fmt2 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });
const fmt3 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 3 });
const fmt4 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 4 });
function formatNumber(value) {
  const abs = Math.abs(value);
  if (abs === 0) return '0';
  if (abs >= 10) return fmt2.format(value);
  if (abs >= 0.1) return fmt3.format(value);
  return fmt4.format(value);
}
const statusLabels = { PASS: 'Đạt', FAIL: 'Không đạt', FAIL_PHYSICAL: 'Loại do sai điều kiện vật lý',
  OUTLIER_STAT: 'Ngoại lai theo chỉ tiêu', UNVERIFIED: '[UNVERIFIED] Cần kiểm chứng', CHECK_COMPONENTS: 'Kiểm tra từng thành phần' };
const resultLabels = {
  superstructureCombosULS: 'ULS phần thân', foundationCombosRawULS: 'ULS truyền móng chưa nhân γn',
  serviceabilityCombosSLS: 'Tổ hợp sử dụng (SLS)', concurrentEnvelopeGroups: 'Nhóm nội lực đồng thời',
  concurrentEnvelopeMembers: 'Mã tổ hợp trong từng nhóm', aiscDamCombos: 'Tổ hợp đối chiếu AISC DAM',
  sanityAudit: 'Kiểm tra mẫu đất', tcvn9153Stats: 'Chỉnh lý thống kê', plaxisHSSParams: 'Tham số Plaxis HS-Small',
  safeWinklerKs_kNm3: 'Hệ số nền SAFE (kN/m³)', seismicGroundClass: 'Sàng lọc nhóm nền kháng chấn',
  tankCrackCheck: 'Kiểm tra nứt thành bể', slabDeflection: 'Võng tổng và võng gia tăng',
  durabilitySpec: 'Lớp bê tông bảo vệ', cfrpResult: 'Kiểm tra gia cường CFRP',
  basePlateResult: 'Bản đế & khóa chống trượt', purlinResult: 'Xà gồ chịu gió hút', excavationResult: 'Đẩy trồi & thanh chống',
  ptResult: 'Cân bằng tải sàn PT', fireResult: 'Nhiệt độ thép', shoringResult: 'Phân tải lên các sàn đỡ',
  windW3s10_kPa: 'Áp lực gió 3 giây, 10 năm (kPa)', windMainFactor: 'Hệ số độ tin cậy gió chính',
  theta_cr_C: 'Nhiệt độ tới hạn (°C)', T_steel_targetMin_C: 'Nhiệt độ lõi thép (°C)',
  f_pc_MPa: 'Ứng suất nén trước (MPa)', f_total_mm: 'Võng toàn phần (mm)', f_inc_mm: 'Võng gia tăng (mm)',
  id: 'Mã mẫu', n: 'Số mẫu dùng', gamma_d: 'γd (kN/m³)', e0: 'Hệ số rỗng e₀',
  Sr_pct: 'Độ bão hòa Sr (%)', Ip: 'Chỉ số dẻo Ip (%)', IL: 'Độ sệt IL',
  outlierFields: 'Chỉ tiêu ngoại lai', flags: 'Điểm cần đối chiếu',
  Am_V_invM: 'Hệ số tiết diện (m⁻¹)', T_gas_targetMin_C: 'Nhiệt độ khí cháy (°C)',
  eps_bi: 'Biến dạng khi dán εbi', eps_fd: 'Giới hạn bong tách εfd',
  phiMn_kNm: 'Sức kháng uốn φMn (kN·m)', sectionEquilibrium: 'Cân bằng tiết diện',
  verificationOfEnteredMoments_kNm: 'Đối chiếu φMn bằng mô men đã nhập (kN·m)',
  balancedDL_pct: 'Tỷ lệ cân bằng tĩnh tải (%)', w_b_kPa: 'Tải cân bằng wb (kPa)',
  eta_ULS: 'η uốn ULS', eta_punching: 'η chọc thủng', studsRequired: 'Cần gia cường chọc thủng',
  floor: 'Sàn đỡ', age_days: 'Tuổi bê tông (ngày)', loadShare_pct: 'Phần tải truyền (%)',
  q_tot_kPa: 'Tổng tải (kPa)', cap_t_kPa: 'Khả năng chịu tải theo tuổi (kPa)',
  FS_heave_BE: 'Hệ số an toàn đẩy trồi', strut_Pk_kN: 'Lực tiêu chuẩn thanh chống (kN)',
  T_perBolt_kN: 'Lực kéo mỗi bu lông (kN)', shearLugRequired: 'Cần khóa chống trượt',
  gamma_n_applied: 'γn đã áp dụng', pileGammaN_target: 'γn cọc tham chiếu',
  soilGammaN_target: 'γn nền tham chiếu',
  status: 'Kết luận phép kiểm tra', eta: 'Hệ số sử dụng η', code: 'Mã', formula: 'Biểu thức',
  sd: 'Độ lệch chuẩn (S)', rejected: 'Mẫu loại bỏ', avg: 'Trung bình',
  Xn: 'Giá trị tiêu chuẩn Xn', X_I: 'Giá trị tính toán ULS (X_I)', X_II: 'Giá trị tính toán SLS (X_II)',
  X_I_range: 'Khoảng X_I (0,95)', X_II_range: 'Khoảng X_II (0,85)',
  c: 'Lực dính c (kPa)', phi: 'Góc ma sát trong φ (°)', gamma: 'Dung trọng tự nhiên γ (kN/m³)',
  layer: 'Lớp đất', drainageType: 'Chế độ thoát nước',
  E50_candidate_kPa: 'E50 tham chiếu (kPa)', E50_ref: 'E50ref (kPa)', Eoed_ref: 'Eoedref (kPa)', Eur_ref: 'Eurref (kPa)',
  m: 'Số mũ m', G0_MPa: 'Mô đun cắt G₀ (MPa)', gamma07: 'Ngưỡng biến dạng γ₀,₇',
  K0_NC: 'Hệ số áp lực tĩnh K₀,NC', R_inter: 'Hệ số tiếp xúc R_inter',
  qt_kPa: 'Sức kháng côn hiệu chỉnh qt (kPa)', cptSu_kPa: 'su từ CPTu (kPa)',
  vaneSuCorrected_kPa: 'su cắt cánh hiệu chỉnh (kPa)',
  centerZone: 'Vùng tâm móng (kN/m³)', edgeZone: 'Vùng biên móng (kN/m³)',
  vs30_ms: 'Vận tốc sóng cắt Vs,30 (m/s)', groundType: 'Loại nền kháng chấn', screeningType: 'Phân loại sơ bộ',
  f_top_service_MPa: 'Ứng suất kéo thớ trên (MPa)', serviceTensionLimit_MPa: 'Giới hạn ứng suất kéo Class U (MPa)',
  consumption_kgm2: 'Suất tiêu hao cáp (kg/m²)', Mns_kNm: 'Mô men thép thường Mns (kN·m)',
  Mcrc_kNm: 'Mô men gây nứt Mcrc (kN·m)', c_min_mm: 'Lớp bê tông bảo vệ c_min (mm)',
  extraMeasures100Yr: 'Biện pháp bổ sung tuổi thọ 100 năm',
  eta_total: 'η võng toàn phần', eta_inc_brittle: 'η võng gia tăng (vách giòn)',
  eta_bolt: 'η bu lông neo', eta_bearing: 'η ép mặt bê tông', eta_shear_lug: 'η khóa chống trượt',
  t_unstiffened_mm: 'Chiều dày bản đế không sườn (mm)', eta_LT: 'η ổn định uốn xoắn',
  N_stability: 'Hệ số ổn định N', strut_eta: 'η thanh chống',
  preloadRange_kN: 'Khoảng kích ứng suất trước (kN)', fireSurvivalCheckRequired: 'Cần kiểm tra chịu lửa',
  notionalLoad_kN: 'Tải trọng danh định AISC (kN)',
  name: 'Tên', case: 'Trường hợp tải', factor: 'Hệ số', qk: 'Hoạt tải tiêu chuẩn qk',
  psiL: 'Hệ số dài hạn ψL', psiE: 'Hệ số tổ hợp động đất ψE',
};

function Fields({ fields, values, onChange }) {
  const uid = useId();
  const update = (key, value) => onChange({ ...values, [key]: value });
  return (
    <div className="phase2-fields">
      {fields.map(field => {
        if (!Array.isArray(field)) {
          const { key, label, fields: nested, examples } = field;
          const value = values[key];
          return (
            <fieldset className="phase2-group" key={key}>
              <legend>{label}</legend>
              {examples ? (
                value.length > 4 ? (
                  <details className="phase2-collapsible-rows">
                    <summary>{label} ({value.length} dòng — bấm để mở/chỉnh sửa)</summary>
                    {value.map((row, index) => (
                      <div className="phase2-row" key={index}>
                        <div className="phase2-row-heading">
                          <strong>Dòng {index + 1}</strong>
                          <button type="button" onClick={() => update(key, value.filter((_, i) => i !== index))}>Xóa dòng {index + 1}</button>
                        </div>
                        <Fields fields={nested} values={row} onChange={next =>
                          update(key, value.map((item, i) => i === index ? next : item))} />
                      </div>
                    ))}
                    <button type="button" onClick={() => update(key, [...value, fieldsToValues(nested)])}>Thêm dòng</button>
                  </details>
                ) : (
                  <>
                    {value.map((row, index) => (
                      <div className="phase2-row" key={index}>
                        <div className="phase2-row-heading">
                          <strong>Dòng {index + 1}</strong>
                          <button type="button" onClick={() => update(key, value.filter((_, i) => i !== index))}>Xóa dòng {index + 1}</button>
                        </div>
                        <Fields fields={nested} values={row} onChange={next =>
                          update(key, value.map((item, i) => i === index ? next : item))} />
                      </div>
                    ))}
                    <button type="button" onClick={() => update(key, [...value, fieldsToValues(nested)])}>Thêm dòng</button>
                  </>
                )
              ) : <Fields fields={nested} values={value} onChange={next => update(key, next)} />}
            </fieldset>
          );
        }
        const [key, label, initial, options] = field;
        const id = `${uid}-${key}`;
        const value = values[key];
        const boolean = typeof initial === 'boolean';
        const numeric = typeof initial === 'number' || initial === null;
        return (
          <label className={`phase2-field${boolean ? ' phase2-check' : ''}`} key={key} htmlFor={id}>
            <span>{label}</span>
            {options ? (
              <select id={id} name={key} value={value} onChange={event => update(key, numeric ? Number(event.target.value) : event.target.value)}>
                {options.map(option => {
                  const [code, description] = Array.isArray(option) ? option : [option, option];
                  return <option key={code} value={code}>{description}</option>;
                })}
              </select>
            ) : boolean ? (
              <input id={id} name={key} type="checkbox" checked={value} onChange={event => update(key, event.target.checked)} />
            ) : (
              <input id={id} name={key} type={numeric ? 'number' : 'text'} step={numeric ? 'any' : undefined} value={value ?? ''}
                onChange={event => update(key, numeric ? (event.target.value === '' ? null : event.target.valueAsNumber) : event.target.value)} />
            )}
          </label>
        );
      })}
    </div>
  );
}

function outputLabel(key, group) {
  if (key === 'eta_LT' && group === 'tankCrackCheck') return 'η nứt dài hạn thành bể';
  if (key === 'eta_short' && group === 'tankCrackCheck') return 'η nứt ngắn hạn thành bể';
  if (key === 'eta_ULS' && group === 'tankCrackCheck') return 'η uốn ULS thành bể';
  return resultLabels[key] || key;
}

function ResultValue({ value, group }) {
  if (value == null) return <span className="phase2-note">Chưa nhập (Thiếu dữ liệu)</span>;
  if (typeof value === 'number') return formatNumber(value);
  if (typeof value === 'boolean') return value ? 'Có' : 'Không';
  if (typeof value === 'string') return statusLabels[value] || value;
  if (Array.isArray(value)) {
    if (!value.length) return '—';
    if (value.every(item => item == null || typeof item !== 'object')) {
      return value.map(item => typeof item === 'number' ? formatNumber(item) : item).join(' · ');
    }
    const keys = [...new Set(value.flatMap(row => Object.keys(row)))].filter(key => key !== 'factors');
    return (
      <div className="spec-table-container" tabIndex={0} role="region" aria-label="Bảng kết quả">
        <table className="spec-table">
          <thead><tr>{keys.map(key => <th scope="col" key={key}>{resultLabels[key] || key}</th>)}</tr></thead>
          <tbody>{value.map((row, index) => (
            <tr key={index}>{keys.map(key => <td key={key} className={typeof row[key] === 'number' ? 'numeric' : undefined}><ResultValue value={row[key]} group={group} /></td>)}</tr>
          ))}</tbody>
        </table>
      </div>
    );
  }
  return (
    <dl className="phase2-result-list">
      {Object.entries(value).map(([key, entry]) => (
        <div key={key}><dt>{outputLabel(key, group)}</dt><dd><ResultValue value={entry} group={group} /></dd></div>
      ))}
    </dl>
  );
}

function ResultSummary({ outputs, title }) {
  const ratios = [];
  const statuses = new Set();
  function visit(key, value, group) {
    if (Number.isFinite(value) && /^(eta($|_)|strut_eta$)/.test(key)) ratios.push({ key, value, group });
    if (key === 'status' && typeof value === 'string') {
      const label = resultLabels[group];
      statuses.add([label, statusLabels[value] || value].filter(Boolean).join(' · '));
    }
    if (value && typeof value === 'object') Object.entries(value).forEach(([name, entry]) => visit(name, entry, group));
  }
  outputs.forEach(([key, value]) => visit(key, value, key));
  const governing = ratios.reduce((max, item) => !max || item.value > max.value ? item : max, null);
  const eta = governing?.value;
  const band = eta <= .70 ? '🟢' : eta <= .90 ? '🟡' : eta <= 1 ? '🟠' : '🔴';
  return <div className="phase2-summary" role="status">
    <strong>{title}</strong>
    {governing && <p>{band} {outputLabel(governing.key, governing.group)} = {formatRatio(eta)}
      {' · '}{resultLabels[governing.group] || 'Phép kiểm chi phối'} · {eta > 1 ? 'Vượt giới hạn' : 'Trong giới hạn'} η ≤ 1.</p>}
    {[...statuses].map(status => <span key={status}>{status}</span>)}
    {!governing && !statuses.size && <span>{outputs.length} nhóm kết quả</span>}
  </div>;
}

function download(filename, contents, type) {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const anchor = document.createElement('a');
  anchor.download = filename;
  anchor.href = url;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Phase2Calculator({ moduleId, title, tabs }) {
  const [active, setActive] = useState(0);
  const [states, setStates] = useState(() => tabs.map(tab => fieldsToValues(tab.fields)));
  const [outcomes, setOutcomes] = useState({});
  const [notice, setNotice] = useState('');
  const tab = tabs[active];
  const Diagram = tab.Diagram;
  const uid = useId();
  const current = outcomes[active];
  const stats = current?.result;
  const outputs = stats && Object.entries(stats).filter(([key, value]) =>
    value != null && !['Calculation_Logs', 'Standard_Method', 'warnings', 'exportPayloads'].includes(key));

  function calculate(event) {
    event.preventDefault();
    setNotice('');
    try {
      const input = tab.mapInput ? tab.mapInput(states[active]) : states[active];
      const result = tab.calculate(input);
      setOutcomes({ ...outcomes, [active]: { result, input } });
    } catch (error) {
      setOutcomes({ ...outcomes, [active]: { error: error.message } });
    }
  }

  function edit(next) {
    setStates(states.map((item, i) => i === active ? next : item));
    if (current) setOutcomes({ ...outcomes, [active]: { stale: true } });
    setNotice('');
  }

  async function copyCsv() {
    try {
      await navigator.clipboard.writeText(stats.exportPayloads.csv);
      setNotice('Đã sao chép bảng CSV.');
    } catch {
      setNotice('Trình duyệt chưa cho phép sao chép. Có thể tải bảng CSV.');
    }
  }

  return (
    <section className="card phase2-calculator" aria-labelledby={uid}>
      <h3 id={uid}>{title}</h3>
      <p className="phase2-note">Dữ liệu điền sẵn lấy từ ví dụ nghiên cứu Phase 2. Đối chiếu giả thiết và nguồn trước khi dùng cho hồ sơ.</p>
      {tabs.length > 1 && (
        <div className="phase2-tablist" role="group" aria-label="Nội dung tính toán">
          {tabs.map((view, i) => (
            <button key={view.label} type="button" aria-pressed={active === i}
              onClick={() => { setActive(i); setNotice(''); }}>{view.label}</button>
          ))}
        </div>
      )}
      <CalculatorReferenceFigures key={active} codes={tab.figureCodes} research={tab.researchFigures}>
        {Diagram && <Diagram />}
      </CalculatorReferenceFigures>
      <form onSubmit={calculate}>
        <Fields fields={tab.fields} values={states[active]} onChange={edit} />
        <button type="submit" className="btn-primary phase2-submit">Tính và kiểm tra</button>
      </form>
      {current?.stale && <p className="calc-result-status pending" role="status">Cần tính lại. Dữ liệu đã thay đổi.</p>}
      {current?.error && <p role="alert" className="phase2-error">{current.error}</p>}
      {stats && (
        <section className="phase2-results" aria-label="Kết quả tính">
          <h4>Kết quả</h4>
          <ResultSummary outputs={outputs} title={tab.label} />
          <details className="phase2-workings">
            <summary>Các bước tính</summary>
            <ol className="calc-steps-list">{stats.Calculation_Logs.map((log, index) => <li key={index}>{log.equation}</li>)}</ol>
          </details>
          {outputs.map(([key, value]) => (
            <details open key={key}>
              <summary>{resultLabels[key] || key}</summary>
              <ResultValue value={value} group={key} />
            </details>
          ))}
          <p className="phase2-note">{stats.Standard_Method}</p>
          {stats.warnings.length > 0 && <ul>{stats.warnings.map(note => <li key={note}>{note}</li>)}</ul>}
          <div className="phase2-actions">
            {stats.exportPayloads && <>
              <button type="button" onClick={copyCsv}>Sao chép CSV</button>
              <button type="button" onClick={() => download('phase2-combos.csv', '\uFEFF' + stats.exportPayloads.csv, 'text/csv;charset=utf-8')}>Tải CSV</button>
              <button type="button" onClick={() => download('phase2-load-combinations.e2k', stats.exportPayloads.etabsE2kTable, 'text/plain;charset=utf-8')}>Tải bảng .e2k</button>
            </>}
            <button type="button" onClick={() => download(`${moduleId}.json`,
              JSON.stringify(buildPhase2Handoff(moduleId, title, current.input, stats), null, 2),
              'application/json;charset=utf-8')}>Tải dữ liệu kiểm tra JSON</button>
          </div>
          {notice && <p role="status">{notice}</p>}
        </section>
      )}
    </section>
  );
}
