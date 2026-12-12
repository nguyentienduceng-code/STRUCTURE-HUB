import { punchingStirrupFields, punchingStirrupIssues } from '../../config/calculatorInputs';
import { checkLabel, formatRatio } from '../../utils/resultDisplay';
import { useState } from 'react';
import {
  Shield,
  FileText,
  Copy,
  Check,
  AlertTriangle,
  Bot,
} from 'lucide-react';
import {
  CONCRETE_GRADES_TCVN5574,
  REBAR_GRADES_TCVN5574,
  calculatePunchingShear,
  exportHandoffJSON,
} from '../../services/calculatorEngines';
import HandoffModal from './HandoffModal';
import PhuLucCalculationModal from './PhuLucCalculationModal';
import { generatePhuLucData } from '../../services/phuLucGenerator';

export default function CalcPunchingShear() {
  const [h, setH] = useState(200);
  const [a, setA] = useState(30);
  const [columnB, setColumnB] = useState(300);
  const [columnH, setColumnH] = useState(300);
  const [columnPosition, setColumnPosition] = useState('interior');
  const [F, setF] = useState(600);
  const [Mbx, setMbx] = useState(30);
  const [Mby, setMby] = useState(20);
  const [concrete, setConcrete] = useState('B25');
  const [checkStirrups, setCheckStirrups] = useState(false);
  const [stirrups, setStirrups] = useState(() => Object.fromEntries(punchingStirrupFields.map(({ key }) => [key, ''])));
  const [stirrupRebar, setStirrupRebar] = useState('CB240T');
  const [copied, setCopied] = useState(false);
  const [isHandoffOpen, setIsHandoffOpen] = useState(false);
  const [isPhuLucOpen, setIsPhuLucOpen] = useState(false);

  const inputs = { h, a, columnB, columnH, columnPosition, F, Mbx, Mby, concrete, ...stirrups, stirrupRebar };
  const issues = checkStirrups ? punchingStirrupIssues(stirrups) : [];
  const pending = issues.length > 0;
  const result = calculatePunchingShear({ ...inputs, checkStirrups: checkStirrups && !pending });
  const canExport = result.valid && !pending;
  const verdict = result.valid ? checkLabel(result.utilization) : '';
  const ratio = result.valid ? formatRatio(result.utilization.eta) : '—';

  const handleCopy = async () => {
    if (!canExport) return;
    const text = [
      `=== KIỂM TOÁN CHỌC THỦNG SÀN NẤM/ĐÀI CỌC (${result.standardRef}) ===`,
      `- Cột ${columnB}×${columnH} mm, vị trí ${columnPosition}, sàn h=${h} mm (h₀=${result.d} mm)`,
      `- Lực tập trung F=${F} kN, M_bx=${Mbx} kN·m, M_by=${Mby} kN·m`,
      `- Chu vi đường bao u_b = ${result.uB} mm; F_b,ult = ${result.Fult} kN`,
      `- η_chọc thủng = ${result.etaPunch}${result.hasStirrup ? ` (có cốt đai: F_ult,sw = ${result.FUltStirrup} kN, η = ${result.etaPunchStirrup})` : ''}`,
      `- Kết luận: ${verdict} · η = ${ratio}`,
      ...result.steps,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const phuLucData = canExport
    ? generatePhuLucData(
        'punching',
        inputs,
        result
      )
    : null;

  const handoffData = canExport
    ? exportHandoffJSON({
        moduleName: 'Mô-đun 9: Chọc thủng Sàn nấm & Đài cọc (B4)',
        standard: result.standardRef,
        inputs: { h_mm: Number(h), a_mm: Number(a), columnB_mm: Number(columnB), columnH_mm: Number(columnH), column_position: columnPosition, F_kN: Number(F), M_bx_kNm: Number(Mbx), M_by_kNm: Number(Mby), concrete, check_stirrups: checkStirrups, ...(checkStirrups ? { stirrup_dia_mm: Number(stirrups.stirrupDia), stirrup_legs: Number(stirrups.stirrupLegs), stirrup_spacing_mm: Number(stirrups.stirrupSpacing), stirrup_rebar: stirrupRebar, outer_extent_mm: Number(stirrups.outerExtent), outer_F_kN: Number(stirrups.outerF), outer_Mx_kNm: Number(stirrups.outerMx), outer_My_kNm: Number(stirrups.outerMy) } : {}) },
        outputs: {
          uB_mm: result.uB,
          Fult_kN: result.Fult,
          eta_punch: result.etaPunch,
          has_stirrups: result.hasStirrup,
          eta_punch_stirrup: result.etaPunchStirrup,
          eta_outer: result.etaOuter,
          F_ult_stirrup_kN: result.FUltStirrup,
        },
        utilization: { ...result.utilization, label: verdict, policyAdvice: 'So sánh η với giới hạn 1 cho nhánh đang xét.' },
        steps: result.steps,
      })
    : null;

  const positionLabel = { interior: 'Cột giữa (chôn trong sàn)', edge: 'Cột biên (1 mặt sát mép)', corner: 'Cột góc (2 mặt sát mép)' };

  return (
    <div className="calc-module-card card">
      <div className="calc-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Shield size={22} color="var(--accent-primary)" />
          <div>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-primary)' }}>
              Mô-đun 9: Kiểm toán Chọc thủng Sàn nấm &amp; Đài cọc theo đường bao
            </h3>
            <span style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>
              Trích dẫn pháp lý: <strong>TCVN 5574:2018 · 8.1.6.2–3 · trang 86–92 · lực tập trung và mô men</strong>
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            type="button"
            className="calc-action-btn phuluc-btn"
            disabled={!canExport}
            onClick={() => setIsPhuLucOpen(true)}
            style={{ padding: '4px 10px', fontSize: 'var(--font-detail)' }}
          >
            <FileText size={14} /> <span>Xem Phụ lục A4</span>
          </button>
        </div>
      </div>

      {/* TẦNG 1: NHẬP LIỆU */}
      <div className="calc-tier">
        <div className="calc-tier-title">1. Tầng Nhập liệu &amp; Kiểm soát Tham số</div>
        <div className="calc-input-grid">
          <div className="calc-field">
            <label htmlFor="CalcPunchingShear-h">Chiều dày h / khoảng cách đến trọng tâm thép kéo a (mm)</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <input id="CalcPunchingShear-h" name="h" type="number" min="100" max="1500" value={h} onChange={(e) => setH(e.target.value)} className="calc-input" />
              <input id="CalcPunchingShear-a" name="a" aria-label="Khoảng cách đến trọng tâm thép kéo a" type="number" min="10" value={a} onChange={(e) => setA(e.target.value)} className="calc-input" />
            </div>
          </div>
          <div className="calc-field">
            <label htmlFor="CalcPunchingShear-columnB">Kích thước cột b<sub>c</sub> × h<sub>c</sub> (mm)</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <input id="CalcPunchingShear-columnB" name="columnB" type="number" min="100" max="3000" value={columnB} onChange={(e) => setColumnB(e.target.value)} className="calc-input" />
              <input id="CalcPunchingShear-columnH" name="columnH" aria-label="Chiều dài cột" type="number" min="100" max="3000" value={columnH} onChange={(e) => setColumnH(e.target.value)} className="calc-input" />
            </div>
          </div>
          <div className="calc-field">
            <label htmlFor="CalcPunchingShear-columnPosition">Vị trí cột</label>
            <select id="CalcPunchingShear-columnPosition" name="columnPosition" value={columnPosition} onChange={(e) => setColumnPosition(e.target.value)} className="calc-select">
              {Object.entries(positionLabel).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}
            </select>
          </div>
          <div className="calc-field">
            <label htmlFor="CalcPunchingShear-concrete">Bê tông</label>
            <select id="CalcPunchingShear-concrete" name="concrete" value={concrete} onChange={(e) => setConcrete(e.target.value)} className="calc-select">
              {Object.values(CONCRETE_GRADES_TCVN5574).map((c) => (
                <option key={c.code} value={c.code}>{c.code} (R_bt = {c.Rbt} MPa)</option>
              ))}
            </select>
          </div>
          <div className="calc-field">
            <label htmlFor="CalcPunchingShear-F">Lực thuần F (kN), mô men kiểm tra Mₓ, Mᵧ (kN·m)</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
              <input id="CalcPunchingShear-F" name="F" type="number" min="0" value={F} onChange={(e) => setF(e.target.value)} className="calc-input" />
              <input id="CalcPunchingShear-Mbx" name="Mbx" aria-label="Mô men theo phương x" type="number" value={Mbx} onChange={(e) => setMbx(e.target.value)} className="calc-input" />
              <input id="CalcPunchingShear-Mby" name="Mby" aria-label="Mô men theo phương y" type="number" value={Mby} onChange={(e) => setMby(e.target.value)} className="calc-input" />
            </div>
          </div>
        </div>
        <p>Áp dụng cho cột chữ nhật, đường bao không có lỗ mở. Cột biên và góc nằm sát mép tự do. Với cột biên, cạnh song song trục y nằm trên mép sàn. Nhập mô men đã phân bổ cho chọc thủng, quy về trọng tâm từng đường bao và kể lệch tâm của lực.</p>
        <fieldset className="calc-input-group">
          <legend>Phạm vi kiểm tra cốt đai</legend>
          <label htmlFor="punching-stirrup-mode">Chọn nhánh tính</label>
          <select id="punching-stirrup-mode" className="calc-select" value={checkStirrups ? 'with' : 'without'}
            onChange={event => { setCheckStirrups(event.target.value === 'with'); setCopied(false); }}>
            <option value="without">Không xét cốt đai (chỉ kiểm tra bê tông)</option>
            <option value="with">Có xét cốt đai</option>
          </select>
          {checkStirrups && <>
            <p>Nhánh này xét đai đã neo và phân bố đều quanh toàn đường bao, phạm vi gia cường mở rộng đều từ các mặt cột vào sàn. Nhập nội lực ngoài tại đường cách hàng đai cuối h₀/2. Bố trí đai chữ thập cần tính theo chiều dài đoạn có đai thực tế.</p>
            {pending && <div className="calc-input-summary" role="status">
              <strong>Chưa đủ dữ liệu cho nhánh có cốt đai. Có {issues.length} ô cần sửa.</strong>
              <button type="button" className="calc-action-btn"
                onClick={() => document.getElementById(`CalcPunchingShear-${issues[0].key}`)?.focus()}>Đến ô cần sửa</button>
            </div>}
            <div className="calc-input-grid">
              <div className="calc-field">
                <label htmlFor="CalcPunchingShear-stirrupRebar">Nhóm thép đai</label>
                <select id="CalcPunchingShear-stirrupRebar" name="stirrupRebar" className="calc-select"
                  value={stirrupRebar} onChange={event => { setStirrupRebar(event.target.value); setCopied(false); }}>
                  {Object.values(REBAR_GRADES_TCVN5574).map(rebar => <option key={rebar.code}>{rebar.code}</option>)}
                </select>
              </div>
              {punchingStirrupFields.map(({ key, label, min, max, integer }) => {
                const id = `CalcPunchingShear-${key}`;
                const issue = issues.find(item => item.key === key);
                return <div className="calc-field" key={key}>
                  <label htmlFor={id}>{label}</label>
                  <input id={id} name={key} className="calc-input" type="number" min={min} max={max}
                    step={integer ? 1 : 'any'} value={stirrups[key]} aria-invalid={!!issue}
                    aria-describedby={issue ? `${id}-error` : undefined}
                    onChange={event => {
                      setStirrups({ ...stirrups, [key]: event.target.value });
                      setCopied(false);
                    }} />
                  {issue && <small id={`${id}-error`} className="calc-input-error">{issue.message}</small>}
                </div>;
              })}
            </div>
          </>}
        </fieldset>
      </div>

      {!result.valid ? (
        <div className="alert-box" style={{ borderColor: 'var(--red)', background: 'rgba(239,68,68,0.1)' }}>
          <div className="alert-box-title" style={{ color: 'var(--red)' }}>
            <AlertTriangle size={18} /> Lỗi dữ liệu đầu vào:
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-danger)' }}>
            {result.errors.map((err, i) => (<li key={i}>{err}</li>))}
          </ul>
        </div>
      ) : (
        <>
          {(!pending ? result.warnings : []).map((w, i) => (
            <div key={i} className="alert-box" style={{ borderColor: 'var(--orange, #f97316)', background: 'rgba(249,115,22,0.08)' }}>
              <div className="alert-box-title" style={{ color: 'var(--text-warning, #f97316)', fontWeight: 600 }}>{w}</div>
            </div>
          ))}

          {/* TẦNG 2: KẾT QUẢ */}
          <div className="calc-tier">
            <div className="calc-tier-title">2. Kết quả tính</div>
            <div className="calc-results-grid">
              <div className="calc-metric-box">
                <span className="calc-metric-label">Chu vi đường bao u<sub>b</sub></span>
                <strong className="calc-metric-value" style={{ color: '#60a5fa' }}>{result.uB} <small>mm</small></strong>
                <small style={{ color: 'var(--text-muted)', fontSize: 'var(--font-detail)' }}>{positionLabel[columnPosition]} (h₀ = {result.d} mm)</small>
              </div>
              <div className="calc-metric-box">
                <span className="calc-metric-label">F<sub>b,ult</sub> (bê tông)</span>
                <strong className="calc-metric-value">{result.Fult} <small>kN</small></strong>
                <small style={{ color: 'var(--text-muted)', fontSize: 'var(--font-detail)' }}>R_bt·u_b·h₀</small>
              </div>
              <div className="calc-metric-box highlight">
                <span className="calc-metric-label">η bê tông (chưa xét đai)</span>
                <strong className="calc-metric-value" style={{ color: 'var(--text-primary)' }}>{result.etaPunch}</strong>
                <small style={{ color: 'var(--text-muted)', fontSize: 'var(--font-detail)' }}>η_F = {result.etaF} (phần mô men ≤ 0,5η_F)</small>
              </div>
              <div className="calc-metric-box">
                <span className="calc-metric-label">Khi có cốt đai</span>
                <strong className="calc-metric-value" style={{ color: 'var(--text-primary)' }}>
                  {result.hasStirrup ? `η = ${ratio}` : '—'}
                </strong>
                <small style={{ color: 'var(--text-muted)', fontSize: 'var(--font-detail)' }}>
                  {result.hasStirrup ? `η trong = ${result.etaPunchStirrup} · η ngoài = ${result.etaOuter} · sức kháng lực trong = ${result.FUltStirrup} kN` : pending ? 'Kiểm tra thông số đai và nội lực đường bao ngoài.' : 'Không xét cốt đai.'}
                </small>
              </div>
            </div>
          </div>

          <div className={`calc-result-status ${pending ? 'pending' : result.utilization.passed ? 'passed' : 'failed'}`} role="status">
            {pending ? (
              <><strong>Chưa có kết luận tổng hợp</strong><p>Chỉ hiển thị phần bê tông. Hoàn tất dữ liệu cốt đai để kiểm tra nhánh đã chọn.</p></>
            ) : (
              <><strong>{result.utilization.icon} {verdict}</strong><p>Chọc thủng {result.hasStirrup ? 'có cốt đai, lấy η lớn nhất trong hai đường bao' : 'chỉ xét bê tông'} · η = {ratio} · Giới hạn η ≤ 1.</p></>
            )}
          </div>

          {/* TẦNG 4: BƯỚC TÍNH & XUẤT */}
          <div className="calc-tier">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
              <div className="calc-tier-title" style={{ margin: 0 }}>4. Các bước tính và xuất kết quả</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button type="button" className="calc-action-btn" disabled={!canExport} onClick={() => setIsHandoffOpen(true)}>
                  <Bot size={15} /> <span>Xuất dữ liệu kiểm tra (.json)</span>
                </button>
                <button type="button" className="calc-action-btn copy-btn" disabled={!canExport} onClick={handleCopy}>
                  {copied ? <Check size={15} /> : <Copy size={15} />} <span>{copied ? 'Đã sao chép!' : 'Sao chép kết quả'}</span>
                </button>
              </div>
            </div>
            <ol className="calc-steps-list">
              {(pending ? result.steps.slice(0, -1) : result.steps).map((step, idx) => (<li key={idx}>{step}</li>))}
            </ol>
          </div>
        </>
      )}

      <HandoffModal isOpen={canExport && isHandoffOpen} onClose={() => setIsHandoffOpen(false)} data={handoffData} />

      <PhuLucCalculationModal
        isOpen={canExport && isPhuLucOpen}
        onClose={() => setIsPhuLucOpen(false)}
        phuLucData={phuLucData}
      />
    </div>
  );
}
