import { useState } from 'react';
import {
  Building2,
  FileText,
  Copy,
  Check,
  Bot,
  AlertTriangle,
  Sparkles,
  CheckCircle,
} from 'lucide-react';
import {
  calculateRCColumnBiaxial,
  exportHandoffJSON,
  COMMERCIAL_COLUMN_REBAR_DIAMETERS,
} from '../../services/calculatorEngines';
import HandoffModal from './HandoffModal';
import PhuLucCalculationModal from './PhuLucCalculationModal';
import { generatePhuLucData } from '../../services/phuLucGenerator';

export default function CalcRCColumn() {
  const [b, setB] = useState(400);
  const [h, setH] = useState(400);
  const [a, setA] = useState(40);
  const [L, setL] = useState(3.6);
  const [concrete, setConcrete] = useState('B25');
  const [rebar, setRebar] = useState('CB400V');
  const [Ned, setNed] = useState(1200);
  const [Medx, setMedx] = useState(80);
  const [Medy, setMedy] = useState(60);
  const [rebarDia, setRebarDia] = useState(20);
  const [rebarCount, setRebarCount] = useState(8);

  const [copied, setCopied] = useState(false);
  const [isHandoffOpen, setIsHandoffOpen] = useState(false);
  const [isPhuLucOpen, setIsPhuLucOpen] = useState(false);

  const result = calculateRCColumnBiaxial({
    b,
    h,
    a,
    L,
    concrete,
    rebar,
    Ned,
    Medx,
    Medy,
    rebarDia,
    rebarCount,
  });

  const handleCopy = () => {
    if (!result.valid) return;
    const text = [
      `=== CỘT BTCT NÉN LỆCH TÂM XIÊN BRESLER (${result.standardRef}) ===`,
      `- Tiết diện: ${b}x${h} mm, H_tầng = ${L} m, Bê tông: ${concrete}, Thép: ${rebar}`,
      `- Bố trí thép: ${rebarCount}Ø${rebarDia} (As = ${result.AsTot} mm², μ = ${result.mu}%)`,
      result.columnClearance
        ? `- Khoảng hở tịnh: s_b = ${result.columnClearance.sB} mm, s_h = ${result.columnClearance.sH} mm (s_min = ${result.columnClearance.sMinLimit} mm) -> ${result.columnClearance.clearOk ? 'ĐẠT ĐIỀU 10.3.1' : 'QUÁ CHẬT'}`
        : '',
      `- Nội lực: N = ${Ned} kN, Mx = ${Medx} kNm, My = ${Medy} kNm`,
      `=> Sức kháng: N_Rd,0 = ${result.NRd0} kN, N_Rd,x = ${result.NRdx} kN, N_Rd,y = ${result.NRdy} kN`,
      `=> N_Rd,Bresler = ${result.NRdBresler} kN (η = ${result.utilization.eta} -> ${result.utilization.icon} ${result.utilization.label})`,
      ...(result.remarks || []).map((r) => `* ${r}`),
      ...result.steps,
    ].filter(Boolean).join('\n');
    try {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const phuLucData = result.valid
    ? generatePhuLucData(
        'rccolumn',
        {
          b,
          h,
          a,
          L,
          concrete,
          rebar,
          Ned,
          Medx,
          Medy,
          rebarDia,
          rebarCount,
          selected_rebar: `${rebarCount}Ø${rebarDia}`,
        },
        result
      )
    : null;

  const handoffData = result.valid
    ? exportHandoffJSON({
        moduleName: 'Mô-đun 11: Cột BTCT Nén lệch tâm xiên Bresler',
        standard: result.standardRef,
        inputs: {
          b,
          h,
          a,
          L,
          concrete,
          rebar,
          Ned,
          Medx,
          Medy,
          rebarDia,
          rebarCount,
          selected_rebar: `${rebarCount}Ø${rebarDia}`,
        },
        outputs: {
          AsTot_mm2: result.AsTot,
          mu_percent: result.mu,
          NRd0_kN: result.NRd0,
          NRdx_kN: result.NRdx,
          NRdy_kN: result.NRdy,
          NRdBresler_kN: result.NRdBresler,
          minClear_mm: result.columnClearance ? result.columnClearance.minClear : null,
          utilization_eta: result.utilization.eta,
        },
        utilization: result.utilization,
        steps: result.steps,
      })
    : null;

  return (
    <div className="calc-module-card card">
      <div className="calc-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Building2 size={22} color="var(--accent-primary)" />
          <div>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-primary)' }}>
              Mô-đun 2.3: Thiết kế Cột BTCT Nén Lệch tâm xiên (Công thức Bresler &amp; TCVN 5574:2018)
            </h3>
            <span style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>
              Trích dẫn pháp lý: <strong>TCVN 5574:2018 — Mục 8.1.4, Phụ lục E, Điều 10.3.1 (khoảng hở &ge; 50mm) &amp; Xấp xỉ Bresler</strong>
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            type="button"
            className="calc-action-btn phuluc-btn"
            onClick={() => setIsPhuLucOpen(true)}
            disabled={!result.valid}
            title="Xem Thuyết minh & Phụ lục A4"
          >
            <FileText size={16} />
            <span>Xem Phụ lục A4</span>
          </button>
          <button
            type="button"
            className="calc-action-btn handoff-btn"
            onClick={() => setIsHandoffOpen(true)}
            disabled={!result.valid}
            title="Xuất dữ liệu kiểm tra (.json) chuẩn SKILL_BRIDGE"
          >
            <Bot size={16} />
            <span>Handoff JSON</span>
          </button>
          <button
            type="button"
            className="calc-action-btn copy-btn"
            onClick={handleCopy}
            disabled={!result.valid}
            title="Sao chép kết quả"
          >
            {copied ? <Check size={16} color="var(--accent-green)" /> : <Copy size={16} />}
            <span>{copied ? 'Đã sao chép' : 'Sao chép'}</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '16px', margin: '14px 0' }}>
        {/* Tier 1: Tiết diện & Chiều dài */}
        <div className="calc-subcard" style={{ padding: '14px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.92rem', color: 'var(--accent-primary)' }}>1. Kích thước Cột &amp; Chiều dài tính toán</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: 'var(--font-detail)' }}>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcRCColumn-b">Bề rộng b (mm):</label>
              <input id="CalcRCColumn-b" name="b" type="number" step="50" value={b} onChange={(e) => setB(Number(e.target.value))} style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcRCColumn-h">Chiều cao h (mm):</label>
              <input id="CalcRCColumn-h" name="h" type="number" step="50" value={h} onChange={(e) => setH(Number(e.target.value))} style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcRCColumn-L">Chiều cao tầng L (m):</label>
              <input id="CalcRCColumn-L" name="L" type="number" step="0.1" value={L} onChange={(e) => setL(Number(e.target.value))} style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcRCColumn-a">Lớp bảo vệ a (mm):</label>
              <input id="CalcRCColumn-a" name="a" type="number" step="5" value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
          </div>
        </div>

        {/* Tier 2: Vật liệu & Bố trí cốt thép */}
        <div className="calc-subcard" style={{ padding: '14px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.92rem', color: 'var(--accent-primary)' }}>2. Cấp bền Bê tông &amp; Thép bố trí</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: 'var(--font-detail)' }}>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcRCColumn-concrete">Bê tông:</label>
              <select id="CalcRCColumn-concrete" name="concrete" value={concrete} onChange={(e) => setConcrete(e.target.value)} style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                <option value="B15">B15 (Rb=8.5)</option>
                <option value="B20">B20 (Rb=11.5)</option>
                <option value="B25">B25 (Rb=14.5)</option>
                <option value="B30">B30 (Rb=17.0)</option>
                <option value="B35">B35 (Rb=19.5)</option>
                <option value="B40">B40 (Rb=22.0)</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcRCColumn-rebar">Nhóm thép:</label>
              <select id="CalcRCColumn-rebar" name="rebar" value={rebar} onChange={(e) => setRebar(e.target.value)} style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                <option value="CB240T">CB240-T</option>
                <option value="CB300V">CB300-V</option>
                <option value="CB400V">CB400-V</option>
                <option value="CB500V">CB500-V</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcRCColumn-rebarDia">Đường kính Ø (mm):</label>
              <select id="CalcRCColumn-rebarDia" name="rebarDia" value={rebarDia} onChange={(e) => setRebarDia(Number(e.target.value))} style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                {COMMERCIAL_COLUMN_REBAR_DIAMETERS.map((d) => (
                  <option key={d} value={d}>Ø{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcRCColumn-rebarCount">Số thanh n (chẵn &ge; 4):</label>
              <select id="CalcRCColumn-rebarCount" name="rebarCount" value={rebarCount} onChange={(e) => setRebarCount(Number(e.target.value))} style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                {[4, 6, 8, 10, 12, 14, 16].map((n) => (
                  <option key={n} value={n}>{n} thanh</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tier 3: Nội lực ULS */}
        <div className="calc-subcard" style={{ padding: '14px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.92rem', color: 'var(--accent-primary)' }}>3. Nội lực tính toán ULS</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px', fontSize: 'var(--font-detail)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label htmlFor="CalcRCColumn-Ned" style={{ color: 'var(--text-muted)' }}>Lực nén N (kN):</label>
              <input id="CalcRCColumn-Ned" name="Ned" type="number" step="50" value={Ned} onChange={(e) => setNed(Number(e.target.value))} style={{ width: '110px', padding: '4px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label htmlFor="CalcRCColumn-Medx" style={{ color: 'var(--text-muted)' }}>Mômen M_x (kN·m):</label>
              <input id="CalcRCColumn-Medx" name="Medx" type="number" step="5" value={Medx} onChange={(e) => setMedx(Number(e.target.value))} style={{ width: '110px', padding: '4px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label htmlFor="CalcRCColumn-Medy" style={{ color: 'var(--text-muted)' }}>Mômen M_y (kN·m):</label>
              <input id="CalcRCColumn-Medy" name="Medy" type="number" step="5" value={Medy} onChange={(e) => setMedy(Number(e.target.value))} style={{ width: '110px', padding: '4px 8px', background: 'var(--bg-input, #1e293b)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
          </div>
        </div>
      </div>

      {result.valid ? (
        <div style={{ padding: '16px', background: 'var(--bg-card-secondary, rgba(255,255,255,0.02))', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          {/* STATS TILES */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '12px', marginBottom: '14px' }}>
            <div style={{ padding: '12px', background: 'var(--bg-primary)', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>Sức kháng Bresler N_Rd</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-primary)', marginTop: '4px' }}>
                {result.NRdBresler} <span style={{ fontSize: 'var(--font-detail)', fontWeight: 400 }}>kN</span>
              </div>
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-secondary)', marginTop: '4px' }}>
                N_Ed = {result.Ned} kN
              </div>
            </div>

            <div style={{ padding: '12px', background: 'var(--bg-primary)', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>Hệ số sử dụng η</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: result.utilization.badgeColor || 'var(--text-primary)', marginTop: '4px' }}>
                η = {result.utilization.eta}
              </div>
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {result.utilization.icon} {result.utilization.label}
              </div>
            </div>

            <div style={{ padding: '12px', background: 'var(--bg-primary)', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>Hàm lượng thép μ</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: result.mu >= 0.8 && result.mu <= 2.5 ? 'var(--accent-green)' : 'var(--text-warning, #f97316)', marginTop: '4px' }}>
                {result.mu}%
              </div>
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {result.rebarCount}Ø{result.rebarDia} (As = {result.AsTot} mm²)
              </div>
            </div>

            <div style={{ padding: '12px', background: 'var(--bg-primary)', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>Khoảng hở cốt thép Điều 10.3.1</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: result.columnClearance?.clearOk ? 'var(--accent-green)' : 'var(--text-danger)', marginTop: '4px' }}>
                s<sub>min</sub> = {result.columnClearance?.minClear} mm
              </div>
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {result.columnClearance?.clearOk ? 'ĐẠT (≥ 50mm đổ đứng)' : 'QUÁ CHẬT (< 50mm)'}
              </div>
            </div>
          </div>

          {/* GỢI Ý CHỌN THÉP CỘT THÔNG MINH */}
          <div style={{ marginBottom: '14px', padding: '12px 14px', background: 'rgba(59, 130, 246, 0.04)', borderRadius: '8px', border: '1px solid var(--accent-primary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '8px' }}>
              <Sparkles size={16} />
              <span>Gợi ý phương án thép cột tối ưu (bấm để áp dụng):</span>
            </div>
            {result.columnSuggestions && result.columnSuggestions.length > 0 ? (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {result.columnSuggestions.map((sug, i) => {
                  const isActive = rebarCount === sug.count && rebarDia === sug.dia;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => { setRebarCount(sug.count); setRebarDia(sug.dia); }}
                      className="spec-badge"
                      style={{
                        cursor: 'pointer',
                        padding: '6px 12px',
                        fontSize: 'var(--font-detail)',
                        background: isActive ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.06)',
                        color: isActive ? '#fff' : 'var(--text-primary)',
                        borderColor: 'var(--accent-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <strong>{sug.label}</strong>
                      <span>(μ = {sug.mu}%, η = {sug.eta})</span>
                      <span style={{ fontSize: 'var(--font-detail)', opacity: 0.85 }}>[{sug.tag}]</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>
                Chưa tìm thấy phương án tối ưu chuẩn trong dải đường kính thông thường. Hãy tăng kích thước tiết diện b x h.
              </div>
            )}
          </div>

          {/* NHẬN XÉT KỸ THUẬT & KHẢ NĂNG THI CÔNG CỘT */}
          {result.remarks && result.remarks.length > 0 && (
            <div style={{ marginBottom: '14px', padding: '12px 14px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid #10b981' }}>
              <div style={{ fontWeight: 700, fontSize: 'var(--font-detail)', color: 'var(--text-success)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <CheckCircle size={16} />
                <span>Nhận xét Kỹ thuật &amp; Cấu tạo Cốt thép Cột (TCVN 5574:2018):</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: 'var(--font-detail)', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                {result.remarks.map((rem, idx) => (
                  <li key={idx}>{rem}</li>
                ))}
                {result.columnClearance && (
                  <li>
                    Phân bố thép: 4 thanh góc Ø{rebarDia} + cạnh b ({result.columnClearance.nb} thanh, s<sub>b</sub> = {result.columnClearance.sB} mm) + cạnh h ({result.columnClearance.nh} thanh, s<sub>h</sub> = {result.columnClearance.sH} mm). Khoảng cách lớn nhất giữa các thanh cốt thép dọc ≤ 400 mm theo Điều 10.3.1.
                  </li>
                )}
              </ul>
            </div>
          )}

          <div style={{ fontSize: 'var(--font-detail)', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
            <div style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Trình tự tính toán &amp; kiểm chứng kỹ thuật:
            </div>
            <ol style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-primary)', lineHeight: '1.6' }}>
              {result.steps.map((step, idx) => (
                <li key={idx} style={{ marginBottom: '4px' }}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--accent-red)', borderRadius: '6px', color: 'var(--accent-red)', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <AlertTriangle size={18} />
          <span>{result.errors.join('; ')}</span>
        </div>
      )}

      {phuLucData && <PhuLucCalculationModal isOpen={isPhuLucOpen} onClose={() => setIsPhuLucOpen(false)} phuLucData={phuLucData} />}
      {handoffData && <HandoffModal isOpen={isHandoffOpen} onClose={() => setIsHandoffOpen(false)} data={handoffData} />}
    </div>
  );
}
