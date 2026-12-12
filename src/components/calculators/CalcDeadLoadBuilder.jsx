import { checkLabel, formatRatio } from '../../utils/resultDisplay';
import { useState } from 'react';
import {
  Layers,
  FileText,
  Copy,
  Check,
  Bot,
  Plus,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import {
  calculateDeadLoad,
  BRICK_TYPES_TCVN2737,
  exportHandoffJSON,
} from '../../services/calculatorEngines';
import HandoffModal from './HandoffModal';
import PhuLucCalculationModal from './PhuLucCalculationModal';
import { generatePhuLucData } from '../../services/phuLucGenerator';

const PRESETS = {
  residential: {
    name: 'Sàn Căn hộ / Phòng ở',
    layers: [
      { id: 1, name: 'Gạch ceramic lát nền', thickness: 10, density: 20, gammaF: 1.1 },
      { id: 2, name: 'Vữa lót xi măng cát M75', thickness: 30, density: 18, gammaF: 1.2 },
      { id: 3, name: 'Bản sàn BTCT chịu lực', thickness: 120, density: 25, gammaF: 1.15 },
      { id: 4, name: 'Trần thạch cao khung chìm & MEP', thickness: 0, density: 0, loadK: 0.35, gammaF: 1.2 },
    ],
  },
  office: {
    name: 'Sàn Văn phòng / Thương mại',
    layers: [
      { id: 1, name: 'Gạch granite / đá ốp lát', thickness: 15, density: 24, gammaF: 1.1 },
      { id: 2, name: 'Vữa đệm lót xi măng cát M100', thickness: 40, density: 18, gammaF: 1.2 },
      { id: 3, name: 'Bản sàn BTCT chịu lực', thickness: 150, density: 25, gammaF: 1.15 },
      { id: 4, name: 'Trần sợi khoáng & cơ điện MEP', thickness: 0, density: 0, loadK: 0.45, gammaF: 1.2 },
    ],
  },
  roof: {
    name: 'Sàn Mái bằng chống thấm & tạo dốc',
    layers: [
      { id: 1, name: 'Lớp gạch lá nem / chống nóng', thickness: 20, density: 18, gammaF: 1.2 },
      { id: 2, name: 'Bê tông bọt / vữa tạo dốc', thickness: 50, density: 14, gammaF: 1.2 },
      { id: 3, name: 'Màng chống thấm + vữa bảo vệ', thickness: 20, density: 18, gammaF: 1.2 },
      { id: 4, name: 'Bản sàn BTCT chịu lực', thickness: 120, density: 25, gammaF: 1.15 },
      { id: 5, name: 'Vữa trát trần nhà M75', thickness: 15, density: 18, gammaF: 1.2 },
    ],
  },
};

export default function CalcDeadLoadBuilder() {
  const [layers, setLayers] = useState(PRESETS.residential.layers);
  const [storyHeight, setStoryHeight] = useState(3.6);
  const [beamHeight, setBeamHeight] = useState(0.6);
  const [wallThickness, setWallThickness] = useState(200);
  const [brickType, setBrickType] = useState('hollow_clay');
  const [plasterThickness, setPlasterThickness] = useState(15);
  const [openingPercent, setOpeningPercent] = useState(15);
  const [allowableFloorGd, setAllowableFloorGd] = useState(6.0);

  const [copied, setCopied] = useState(false);
  const [isHandoffOpen, setIsHandoffOpen] = useState(false);
  const [isPhuLucOpen, setIsPhuLucOpen] = useState(false);

  const result = calculateDeadLoad({
    floorLayers: layers,
    storyHeight,
    beamHeight,
    wallThickness,
    brickType,
    plasterThickness,
    openingPercent,
    allowableFloorGd,
  });

  const { floor, wall } = result;
  const floorIssues = floor.issues ?? [];
  const wallIssues = wall.issues ?? [];
  const layerInputId = (layer, key) => `CalcDeadLoadBuilder-l-${key}-${layer.id}`;
  const firstIssue = floorIssues[0] ?? wallIssues[0];
  const issueTarget = firstIssue && (firstIssue.row == null
    ? `CalcDeadLoadBuilder-${firstIssue.key}`
    : layerInputId(layers[firstIssue.row], firstIssue.key));

  const handleAddLayer = () => {
    const newId = layers.length > 0 ? Math.max(...layers.map((l) => l.id)) + 1 : 1;
    setLayers([
      ...layers,
      { id: newId, name: 'Lớp hoàn thiện mới', thickness: 20, density: 18, gammaF: 1.2 },
    ]);
  };

  const handleRemoveLayer = (id) => {
    if (layers.length <= 1) return;
    setLayers(layers.filter((l) => l.id !== id));
  };

  const handleLayerChange = (id, field, value) => {
    setLayers(
      layers.map((l) => (l.id === id ? { ...l, [field]: value } : l))
    );
  };

  const applyPreset = (key) => {
    if (PRESETS[key]) {
      setLayers(PRESETS[key].layers);
    }
  };

  const handleCopy = async () => {
    if (!result.valid) return;
    const text = [
      `=== TÍCH LŨY TĨNH TẢI SÀN & TƯỜNG TRÊN DẦM (${result.standardRef}) ===`,
      `- Tĩnh tải sàn: G_k = ${result.floorGk} kN/m², G_d = ${result.floorGd} kN/m² (Giới hạn: [G_d] = ${result.allowableFloorGd} kN/m², η = ${formatRatio(result.utilization.eta)})`,
      `- Tải tường xây: Loại gạch ${result.brickTypeName}, dày ${wallThickness} mm, H_w = ${result.netWallHeight} m (trừ ${openingPercent}% mở cửa)`,
      `=> q_w,k = ${result.wallQk} kN/m, q_w,d = ${result.wallQd} kN/m`,
      `=> Kiểm tra điều kiện: ${checkLabel(result.utilization)} tải sàn`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const phuLucData = result.valid
    ? generatePhuLucData(
        'deadload',
        { storyHeight, beamHeight, wallThickness, brickType, plasterThickness, openingPercent, allowableFloorGd },
        result
      )
    : null;

  const handoffData = result.valid
    ? exportHandoffJSON({
        moduleName: 'Mô-đun 10: Tích lũy Tĩnh tải Sàn & Tường trên Dầm (A1)',
        standard: result.standardRef,
        inputs: { floorLayers: layers, storyHeight, beamHeight, wallThickness, brickType, plasterThickness, openingPercent, allowableFloorGd },
        outputs: {
          floorGk_kNm2: result.floorGk,
          floorGd_kNm2: result.floorGd,
          wallQk_kNm: result.wallQk,
          wallQd_kNm: result.wallQd,
          netWallHeight_m: result.netWallHeight,
          utilization_eta: result.utilization.eta,
        },
        utilization: { ...result.utilization, label: checkLabel(result.utilization), policyAdvice: 'Kết luận chỉ áp dụng cho giới hạn tải sàn đã nhập.' },
        steps: result.steps,
      })
    : null;

  return (
    <div className="calc-module-card card">
      <div className="calc-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Layers size={22} color="var(--accent-primary)" />
          <div>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-primary)' }}>
              Mô-đun 10: Tích lũy Tĩnh tải Sàn Hoàn thiện &amp; Tường xây trên Dầm
            </h3>
            <span style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>
              Trích dẫn pháp lý: <strong>TCVN 2737:2023 — Bảng 3 &amp; Mục 5 (Hệ số tin cậy γ<sub>f</sub> tra cứu chuẩn hóa)</strong>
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

      {/* Preset selector bar */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', margin: '14px 0 16px 0', padding: '10px 14px', background: 'var(--bg-card-secondary, rgba(255,255,255,0.03))', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
        <span style={{ fontSize: 'var(--font-detail)', fontWeight: 600, color: 'var(--text-secondary)' }}>Mẫu sàn cấu tạo sẵn:</span>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {Object.entries(PRESETS).map(([key, p]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              style={{
                fontSize: 'var(--font-detail)',
                padding: '4px 10px',
                borderRadius: '6px',
                border: '1px solid var(--border-glass)',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              {p.name}
            </button>
          ))}
          <button
            key="reset"
            type="button"
            onClick={() => applyPreset('residential')}
            style={{
              fontSize: 'var(--font-detail)',
              padding: '4px 8px',
              borderRadius: '6px',
              border: '1px solid var(--border-glass)',
              background: 'transparent',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
            title="Khôi phục mặc định"
          >
            <RotateCcw size={13} />
            <span>Mặc định</span>
          </button>
        </div>
      </div>

      {!result.valid && (
        <div className="calc-input-summary" role="status">
          <strong>{floor.valid || wall.valid ? 'Chỉ tính được một phần' : 'Cần sửa dữ liệu đầu vào'}</strong>
          <p>{!floor.valid && 'Tải sàn chưa có kết quả. '}{!wall.valid && 'Tải tường chưa có kết quả. ' }Sửa dữ liệu để xuất kết quả tổng hợp.</p>
          {issueTarget && <button type="button" className="calc-action-btn"
            onClick={() => document.getElementById(issueTarget)?.focus()}>Đến ô cần sửa</button>}
        </div>
      )}
      {/* 2-Column Split: Floor Finish vs Masonry Wall */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: '18px' }}>
        {/* Left Column: Floor Layers */}
        <div className="calc-subcard" style={{ minWidth: 0, padding: '14px', border: '1px solid var(--border-glass)', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
            <h4 style={{ margin: 0, fontSize: '0.98rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Layers size={17} />
              <span>Phần A: Các lớp Hoàn thiện Sàn (G<sub>k</sub>, G<sub>d</sub>)</span>
            </h4>
            <button
              type="button"
              id="CalcDeadLoadBuilder-addLayer"
              onClick={handleAddLayer}
              style={{
                fontSize: 'var(--font-detail)',
                padding: '3px 8px',
                borderRadius: '5px',
                border: '1px solid var(--accent-primary)',
                background: 'rgba(59, 130, 246, 0.1)',
                color: 'var(--accent-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Plus size={13} />
              <span>Thêm lớp</span>
            </button>
          </div>

          <div className="spec-table-container" tabIndex={0} role="region" aria-label="Bảng lớp hoàn thiện sàn">
            <table className="dead-load-table" style={{ width: '100%', minWidth: '30rem', fontSize: 'var(--font-detail)', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '6px 4px' }}>Tên lớp cấu tạo</th>
                  <th style={{ padding: '6px 4px', width: '65px' }}>Dày (mm)</th>
                  <th style={{ padding: '6px 4px', width: '65px' }}>γ (kN/m³)</th>
                  <th style={{ padding: '6px 4px', width: '55px' }}>γ<sub>f</sub></th>
                  <th style={{ padding: '6px 4px', width: '30px' }}></th>
                </tr>
              </thead>
              <tbody>
                {layers.map((layer, index) => {
                  const direct = layer.loadK != null;
                  const fields = direct ? ['loadK', 'gammaF'] : ['thickness', 'density', 'gammaF'];
                  const labels = { thickness: 'Chiều dày lớp (mm)', density: 'Trọng lượng riêng (kN/m³)', gammaF: 'Hệ số tải trọng', loadK: 'Tải trực tiếp (kN/m²)' };
                  return (
                    <tr key={layer.id}>
                      <td><input id={layerInputId(layer, 'name')} name="layerName" type="text" className="calc-input"
                        aria-label={`Tên lớp ${index + 1}`} value={layer.name}
                        onChange={event => handleLayerChange(layer.id, 'name', event.target.value)} /></td>
                      {fields.map(key => {
                        const id = layerInputId(layer, key);
                        const issue = floorIssues.find(item => item.row === index && item.key === key);
                        return <td key={key} colSpan={key === 'loadK' ? 2 : undefined}>
                          {key === 'loadK' && <small>Tải trực tiếp (kN/m²)</small>}
                          <input id={id} name={key} className="calc-input" type="number" step="any" value={layer[key]}
                            aria-label={`Lớp ${index + 1} · ${labels[key]}`} aria-invalid={!!issue}
                            aria-describedby={issue ? `${id}-error` : undefined}
                            onChange={event => handleLayerChange(layer.id, key, event.target.value)} />
                          {issue && <small id={`${id}-error`} className="calc-input-error">{issue.message}</small>}
                        </td>;
                      })}
                      <td><button type="button" className="calc-action-btn" onClick={() => handleRemoveLayer(layer.id)}
                        disabled={layers.length <= 1} aria-label={`Bỏ lớp ${index + 1}`} title={`Bỏ lớp ${index + 1}`}>
                        <Trash2 size={14} />
                      </button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <label style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }} htmlFor="CalcDeadLoadBuilder-allowableFloorGd">
              Giới hạn tĩnh tải cho phép [G<sub>d</sub>] (kN/m²):
            </label>
            <input id="CalcDeadLoadBuilder-allowableFloorGd" name="allowableFloorGd" aria-invalid={floorIssues.some(issue => issue.key === 'allowableFloorGd')} aria-describedby={'allowableFloorGd-errors'}
              type="number"
              step="0.5"
              value={allowableFloorGd}
              onChange={(e) => setAllowableFloorGd(e.target.value)}
              style={{ width: '85px', padding: '4px 8px', fontSize: 'var(--font-detail)', background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-glass)', borderRadius: '4px' }}
            />
              <small id="allowableFloorGd-errors" className="calc-input-error">{floorIssues.find(issue => issue.key === 'allowableFloorGd')?.message}</small>
          </div>
        </div>

        {/* Right Column: Wall on Beam */}
        <div className="calc-subcard" style={{ minWidth: 0, padding: '14px', border: '1px solid var(--border-glass)', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '0.98rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>🧱 Phần B: Tải trọng Tường xây trên Dầm (q<sub>w,k</sub>, q<sub>w,d</sub>)</span>
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: 'var(--font-detail)' }}>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcDeadLoadBuilder-storyHeight">Chiều cao tầng H<sub>t</sub> (m):</label>
              <input id="CalcDeadLoadBuilder-storyHeight" name="storyHeight" aria-invalid={wallIssues.some(issue => issue.key === 'storyHeight')} aria-describedby={'storyHeight-errors'}
                type="number"
                step="0.1"
                value={storyHeight}
                onChange={(e) => setStoryHeight(e.target.value)}
                style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-glass)', borderRadius: '4px' }}
              />
              <small id="storyHeight-errors" className="calc-input-error">{wallIssues.find(issue => issue.key === 'storyHeight')?.message}</small>
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcDeadLoadBuilder-beamHeight">Chiều cao dầm h<sub>d</sub> (m):</label>
              <input id="CalcDeadLoadBuilder-beamHeight" name="beamHeight" aria-invalid={wallIssues.some(issue => issue.key === 'beamHeight')} aria-describedby={'beamHeight-errors'}
                type="number"
                step="0.05"
                value={beamHeight}
                onChange={(e) => setBeamHeight(e.target.value)}
                style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-glass)', borderRadius: '4px' }}
              />
              <small id="beamHeight-errors" className="calc-input-error">{wallIssues.find(issue => issue.key === 'beamHeight')?.message}</small>
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcDeadLoadBuilder-wallThickness">Bề dày tường t<sub>w</sub> (mm):</label>
              <input id="CalcDeadLoadBuilder-wallThickness" name="wallThickness" aria-invalid={wallIssues.some(issue => issue.key === 'wallThickness')} aria-describedby={'wallThickness-errors'}
                type="number"
                step="10"
                value={wallThickness}
                onChange={(e) => setWallThickness(e.target.value)}
                style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-glass)', borderRadius: '4px' }}
              />
              <small id="wallThickness-errors" className="calc-input-error">{wallIssues.find(issue => issue.key === 'wallThickness')?.message}</small>
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcDeadLoadBuilder-plasterThickness">Trát vữa 2 mặt t (mm):</label>
              <input id="CalcDeadLoadBuilder-plasterThickness" name="plasterThickness" aria-invalid={wallIssues.some(issue => issue.key === 'plasterThickness')} aria-describedby={'plasterThickness-errors'}
                type="number"
                step="5"
                value={plasterThickness}
                onChange={(e) => setPlasterThickness(e.target.value)}
                style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-glass)', borderRadius: '4px' }}
              />
              <small id="plasterThickness-errors" className="calc-input-error">{wallIssues.find(issue => issue.key === 'plasterThickness')?.message}</small>
            </div>
          </div>

          <div style={{ marginTop: '10px', fontSize: 'var(--font-detail)' }}>
            <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcDeadLoadBuilder-brickType">Chủng loại gạch xây (TCVN 2737):</label>
            <select id="CalcDeadLoadBuilder-brickType" name="brickType" aria-invalid={wallIssues.some(issue => issue.key === 'brickType')} aria-describedby={'brickType-errors'}
              value={brickType}
              onChange={(e) => setBrickType(e.target.value)}
              style={{ width: '100%', padding: '5px 8px', background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-glass)', borderRadius: '4px' }}
            >
              {Object.entries(BRICK_TYPES_TCVN2737).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.name} (γ = {v.density} kN/m³)
                </option>
              ))}
            </select>
              <small id="brickType-errors" className="calc-input-error">{wallIssues.find(issue => issue.key === 'brickType')?.message}</small>
          </div>

          <div style={{ marginTop: '10px', fontSize: 'var(--font-detail)' }}>
            <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '3px' }} htmlFor="CalcDeadLoadBuilder-openingPercent">
              Tỷ lệ mở cửa sổ/cửa đi (% diện tích tường):
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input id="CalcDeadLoadBuilder-openingPercent" name="openingPercent" aria-invalid={wallIssues.some(issue => issue.key === 'openingPercent')} aria-describedby={'openingPercent-errors'}
                type="range"
                min="0"
                max="80"
                step="5"
                value={openingPercent}
                onChange={(e) => setOpeningPercent(Number(e.target.value))}
                style={{ flex: 1 }}
              />
              <small id="openingPercent-errors" className="calc-input-error">{wallIssues.find(issue => issue.key === 'openingPercent')?.message}</small>
              <span style={{ minWidth: '40px', fontWeight: 600, color: 'var(--text-primary)' }}>{openingPercent}%</span>
            </div>
          </div>
        </div>
      </div>

      <section className="calc-tier" aria-label="Kết quả tĩnh tải">
        <h4>Kết quả</h4>
        <div className="calc-results-grid">
          <div className="calc-metric-box">
            <span className="calc-metric-label">Tĩnh tải sàn G<sub>k</sub> / G<sub>d</sub></span>
            <strong className="calc-metric-value">{floor.valid ? `${floor.floorGk} / ${floor.floorGd} kN/m²` : '—'}</strong>
            <span>{floor.valid ? `${checkLabel(floor.utilization)} tải sàn · η = ${formatRatio(floor.utilization.eta)}` : 'Chưa tính tải sàn.'}</span>
          </div>
          <div className="calc-metric-box">
            <span className="calc-metric-label">Tải tường trên dầm q<sub>w,k</sub> / q<sub>w,d</sub></span>
            <strong className="calc-metric-value">{wall.valid ? `${wall.wallQk} / ${wall.wallQd} kN/m` : '—'}</strong>
            <span>{wall.valid ? `Chiều cao tường ${wall.netWallHeight} m · Đã trừ ${openingPercent}% lỗ mở.` : 'Chưa tính tải tường.'}</span>
          </div>
        </div>
        {(floor.valid || wall.valid) && <details className="calc-detail">
          <summary>Các bước tính</summary>
          <ul className="calc-steps-list">
            {(result.valid ? result.steps : floor.steps ?? wall.steps).map(step => <li key={step}>{step}</li>)}
          </ul>
        </details>}
      </section>

      {/* Modals */}
      {phuLucData && (
        <PhuLucCalculationModal
          isOpen={isPhuLucOpen}
          onClose={() => setIsPhuLucOpen(false)}
          phuLucData={phuLucData}
        />
      )}
      {handoffData && (
        <HandoffModal
          isOpen={isHandoffOpen}
          onClose={() => setIsHandoffOpen(false)}
          data={handoffData}
        />
      )}
    </div>
  );
}
