import { clearNumericPasteError, handleNumericPaste } from '../utils/numericPaste';
import { matchesSearch } from '../utils/searchText';
import { moduleSearch } from '../config/moduleSearch';
import CalculatorReferenceFigures from '../components/calculators/CalculatorReferenceFigures';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import CalcComboGeneratorPro from '../components/calculators/CalcComboGeneratorPro';
import CalcRCSpecialDurability from '../components/calculators/CalcRCSpecialDurability';
import CalcSteelBasePurlinStrut from '../components/calculators/CalcSteelBasePurlinStrut';
import CalcPTFireBptcPro from '../components/calculators/CalcPTFireBptcPro';
import CalcGeoSanityAndFem from '../components/calculators/CalcGeoSanityAndFem';
import { useState } from 'react';
import {
  Calculator,
  Wind,
  Layers,
  Building2,
  Hammer,
  CheckCircle,
  Compass,
  Building,
  TrendingUp,
  Shield,
  Boxes,
  Search,
  ArrowRight,
  FileCheck2,
  RotateCw,
  Grid,
  ChevronDown,
  X,
} from 'lucide-react';
import IllustrationSet from '../components/IllustrationSet';
import { calculatorIllustrations } from '../components/rev02Illustrations';
import PageHeader from '../components/PageHeader';
import CalcWindTCVN2737 from '../components/calculators/CalcWindTCVN2737';
import CalcLiveLoadReduction from '../components/calculators/CalcLiveLoadReduction';
import CalcBeamRebar from '../components/calculators/CalcBeamRebar';
import CalcBoltCapacity from '../components/calculators/CalcBoltCapacity';
import CalcPileCapacity from '../components/calculators/CalcPileCapacity';
import CalcAnchorageLap from '../components/calculators/CalcAnchorageLap';
import CalcRCBeamAdvanced from '../components/calculators/CalcRCBeamAdvanced';
import CalcLoadCombination from '../components/calculators/CalcLoadCombination';
import CalcPunchingShear from '../components/calculators/CalcPunchingShear';
import CalcDeadLoadBuilder from '../components/calculators/CalcDeadLoadBuilder';
import CalcRCColumn from '../components/calculators/CalcRCColumn';
import CalcTwoWaySlab from '../components/calculators/CalcTwoWaySlab';
import CalcSteelBeam from '../components/calculators/CalcSteelBeam';
import CalcGlobalStabilityCheck from '../components/calculators/CalcGlobalStabilityCheck';

const disciplines = [
  {
    id: 'loads',
    label: 'Tải trọng & Tổ hợp',
    shortLabel: 'Tải trọng',
    standard: 'TCVN 2737:2023',
    icon: <Calculator size={18} />,
    description: 'Xác định tĩnh tải đa lớp sàn/tường, chiết giảm hoạt tải, áp lực gió động và tổ hợp tải trọng ULS/SLS Envelope.',
    modules: [
      {
        id: 'deadload',
        shortTitle: 'Tĩnh tải Sàn & Tường (A1)',
        badge: 'Mô-đun A1',
        icon: <Boxes size={18} />,
        desc: 'Tính toán tải trọng đa lớp sàn (Gk, Gd) & tải phân bố đều của tường gạch xây trên dầm có trừ diện tích cửa mở.',
        component: <CalcDeadLoadBuilder />,
        highlights: ['Đa lớp sàn tùy biến', 'Gạch 4 lỗ/tuynel/AAC', 'Trừ cửa sổ & cửa đi', 'Cầu nối Handoff JSON'],
      },
      {
        id: 'liveload',
        shortTitle: 'Chiết giảm Hoạt tải',
        badge: 'Hoạt tải Q',
        icon: <Layers size={18} />,
        desc: 'Tự động tính hệ số giảm tải theo diện tích truyền tải A (≥ 36m²) và theo số tầng truyền tải n (≥ 2 tầng).',
        component: <CalcLiveLoadReduction />,
        highlights: ['Hệ số diện tích α_A', 'Hệ số số tầng α_n', 'Khóa chặn biên an toàn', 'Policy Engine η'],
      },
      {
        id: 'wind',
        shortTitle: 'Gió TCVN 2737:2023',
        badge: 'Tải trọng Gió',
        icon: <Wind size={18} />,
        desc: 'Tra cứu áp lực gió cơ sở W₀ (20 năm), quy đổi W₃ₛ,₁₀ = 0,852·W₀ (10 năm), hệ số k(z) địa hình A/B/C/D, cắt chặn z_min và tính Wk, Wd (γ_f = 2,1).',
        component: <CalcWindTCVN2737 />,
        highlights: ['Địa hình A/B/C/D', 'Cắt chặn z_min = 9m', 'Hệ số giật Gf', 'Phụ lục A4 đầy đủ'],
      },
      {
        id: 'combos',
        shortTitle: 'Tổ hợp Envelope (A4)',
        badge: 'Mô-đun A4',
        icon: <TrendingUp size={18} />,
        desc: 'Lập 4 tổ hợp tải trọng cơ bản (Tĩnh tải, Hoạt tải, Gió) + Tổ hợp đặc biệt Động đất, xuất Envelope Max/Min.',
        component: <CalcLoadCombination />,
        highlights: ['ULS_Q, ULS_W, ULS_QW, ULS_E', 'Bao cực đại Envelope', 'Hệ số ψ chuẩn hóa', 'Tìm Combo nguy hiểm nhất'],
      },
      {
        id: 'combo-pro',
        shortTitle: 'Tạo tổ hợp tải trọng nâng cao',
        badge: 'Phase 2',
        icon: <Calculator size={18} />,
        desc: 'Tách hệ số phần thân, truyền móng, SLS và xuất CSV / .e2k.',
        component: <CalcComboGeneratorPro />,
        highlights: ['Tổ hợp ULS/SLS', 'Nội lực đồng thời'],
      },
    ],
  },
  {
    id: 'concrete',
    label: 'Bê tông Cốt thép',
    shortLabel: 'BTCT',
    standard: 'TCVN 5574:2018',
    icon: <Building2 size={18} />,
    description: 'Thiết kế Dầm (cốt đơn, cốt kép & cắt), Cột (lệch tâm xiên Bresler), Bản sàn 2 phương, Chọc thủng sàn nấm và Neo nối thép.',
    modules: [
      {
        id: 'beam',
        shortTitle: 'Dầm Cốt đơn Cơ bản',
        badge: 'Cốt đơn ULS',
        icon: <Building size={18} />,
        desc: 'Kiểm toán khả năng chịu uốn tiết diện chữ nhật, kiểm tra giới hạn α_m ≤ α_R, ξ ≤ ξ_R, tính diện tích As và hàm lượng μ%.',
        component: <CalcBeamRebar />,
        highlights: ['Bê tông B15-B60', 'Thép CB240T-CB600V', 'Khống chế μ_min - μ_max', 'Khóa phá hoại giòn'],
      },
      {
        id: 'beamadvanced',
        shortTitle: 'Dầm Cốt kép & Cắt (B1)',
        badge: 'Mô-đun B1',
        icon: <Building2 size={18} />,
        desc: "Tự động tính cốt kép (As, As') khi mômen vượt α_R, kiểm tra dải nén nghiêng bê tông V_strut và tính cốt đai V_Rd.",
        component: <CalcRCBeamAdvanced />,
        highlights: ["Cốt kép As, As'", 'Dải nén nghiêng V_strut', 'Cốt đai V_Rd,c + V_Rd,s', 'Oracle sai số 0.000%'],
      },
      {
        id: 'rccolumn',
        shortTitle: 'Cột Lệch tâm xiên Bresler',
        badge: 'Cột Biaxial',
        icon: <Building2 size={18} />,
        desc: 'Kiểm toán uốn dọc ηx, ηy, sức kháng đơn phương NRdx, NRdy và giải bài toán lệch tâm xiên qua công thức tương tác Bresler.',
        component: <CalcRCColumn />,
        highlights: ['Uốn dọc ηx, ηy', 'Nén đúng tâm NRd0', 'Tương tác Bresler', 'Khống chế hàm lượng μ%'],
      },
      {
        id: 'twowayslab',
        shortTitle: 'Bản sàn 2 phương Marcus',
        badge: 'Bản 2 phương',
        icon: <Grid size={18} />,
        desc: 'Xác định mômen uốn Marcus dải bản 1m theo tỷ số nhịp và điều kiện biên, tính cốt thép nhịp/gối và kiểm tra võng SLS.',
        component: <CalcTwoWaySlab />,
        highlights: ['Hệ số mômen Marcus', 'Dải bản 1m', 'Thép nhịp & gối 2 phương', 'Độ võng SLS L/250'],
      },
      {
        id: 'punching',
        shortTitle: 'Chọc thủng Sàn nấm (B4)',
        badge: 'Mô-đun B4',
        icon: <Shield size={18} />,
        desc: 'Xác định chu vi tới hạn ub góc 45°, xét điều kiện cột giữa/biên/góc, tương tác mômen uốn 2 phương và cốt đai gia cường.',
        component: <CalcPunchingShear />,
        highlights: ['Chu vi 45° u_b', 'Tương tác uốn 2 phương', 'Cốt đai chọc thủng F_sw', 'Giới hạn trần 2 F_ult'],
      },
      {
        id: 'anchorage',
        shortTitle: 'Neo & Nối Cốt thép',
        badge: 'Cấu tạo Neo/Nối',
        icon: <Compass size={18} />,
        desc: 'Xác định cường độ bám dính Rbond, chiều dài neo cơ sở L0,an, chiều dài neo thiết kế Lan và chiều dài nối chồng Llap.',
        component: <CalcAnchorageLap />,
        highlights: ['Công thức 255-259', 'Vùng chịu kéo / nén', 'Cảnh báo thép d > 32mm', 'Quy cách nối chồng'],
      },
      {
        id: 'rc-special',
        shortTitle: 'Thành bể, võng SAFE, độ bền lâu và CFRP',
        badge: 'Phase 2',
        icon: <Layers size={18} />,
        desc: 'Kiểm tra nứt, võng sử dụng, lớp bảo vệ và gia cường CFRP.',
        component: <CalcRCSpecialDurability />,
        highlights: ['Bể nước', 'CFRP'],
      },
    ],
  },
  {
    id: 'steel',
    label: 'Kết cấu Thép & Liên kết',
    shortLabel: 'Thép',
    standard: 'TCVN 5575:2024',
    icon: <Hammer size={18} />,
    description: 'Kiểm toán Dầm thép hình chữ I (bền uốn cắt & ổn định LTB) và liên kết Bu lông cường độ cao theo TCVN 5575:2024.',
    modules: [
      {
        id: 'steelbeam',
        shortTitle: 'Dầm thép I & Ổn định LTB',
        badge: 'Dầm thép ULS/SLS',
        icon: <Hammer size={18} />,
        desc: 'Kiểm toán bền uốn McRd, bền cắt VcRd, độ võng đàn hồi L/400 và kiểm tra ổn định uốn xoắn tổng thể (LTB) qua hệ số χ_LT.',
        component: <CalcSteelBeam />,
        highlights: ['Tiết diện I định hình', 'Kháng uốn Mc,Rd & Cắt Vc,Rd', 'Ổn định uốn xoắn LTB', 'Võng SLS L/400'],
      },
      {
        id: 'bolt',
        shortTitle: 'Bu lông CĐC 5575:2024',
        badge: 'Bu lông CĐC',
        icon: <Hammer size={18} />,
        desc: 'Kiểm toán sức chịu cắt Nbs, sức chịu ép mặt Nbp, sức chịu kéo Nbt và kiểm tra tương tác cắt-kéo cấp bền 4.6 - 10.9.',
        component: <CalcBoltCapacity />,
        highlights: ['Cấp bền 4.6 đến 10.9', 'Kiểm tra ép mặt N_bp', 'Tương tác cắt + kéo', 'Xuất bản vẽ & Handoff'],
      },
      {
        id: 'steel-base-geo',
        shortTitle: 'Bản đế thép, xà gồ và thanh chống',
        badge: 'Phase 2',
        icon: <Hammer size={18} />,
        desc: 'Kiểm tra nội lực đồng thời, gió hút và ổn định hố đào.',
        component: <CalcSteelBasePurlinStrut />,
        highlights: ['Bản đế', 'Xà gồ Z'],
      },
    ],
  },
  {
    id: 'stability',
    label: 'Ổn định Tổng thể',
    shortLabel: 'Ổn định',
    standard: 'TCVN 2737 / 5574',
    icon: <RotateCw size={18} />,
    description: 'Kiểm toán an toàn hệ thống toàn nhà: Chống lật móng, Chống trượt đáy, Hiệu ứng bậc hai P-Delta và Chuyển vị tầng.',
    modules: [
      {
        id: 'globalstability',
        shortTitle: 'Ổn định Tổng thể Toàn nhà',
        badge: 'Hệ thống Toàn nhà',
        icon: <RotateCw size={18} />,
        desc: 'Kiểm toán hệ số chống lật Klật ≥ 1.50, hệ số chống trượt Ktrượt ≥ 1.20, độ nhạy P-Delta θ và chuyển vị tầng Δ/h.',
        component: <CalcGlobalStabilityCheck />,
        highlights: ['Chống lật K_lật ≥ 1.50', 'Chống trượt K_trượt ≥ 1.20', 'Hệ số P-Delta θ', 'Chuyển vị lệch tầng 1/250'],
      },
      {
        id: 'pt-fire',
        shortTitle: 'Sàn PT, chịu lửa và chống đỡ',
        badge: 'Phase 2',
        icon: <Shield size={18} />,
        desc: 'Cân bằng tải PT, nhiệt độ lõi thép và phân tải sàn đỡ tuổi sớm.',
        component: <CalcPTFireBptcPro />,
        highlights: ['Chịu lửa R120', 'Chống đỡ tầng chuyển'],
      },
    ],
  },
  {
    id: 'geotech',
    label: 'Địa kỹ thuật & Nền móng',
    shortLabel: 'Nền móng',
    standard: 'TCVN 10304:2025 / 2014',
    icon: <CheckCircle size={18} />,
    description: 'Xác định sức chịu tải cọc đơn qua số liệu thí nghiệm hiện trường SPT, phân tách ma sát thành bên và sức kháng mũi.',
    modules: [
      {
        id: 'pile',
        shortTitle: 'Sức chịu tải Cọc SPT',
        badge: 'Cọc SPT',
        icon: <CheckCircle size={18} />,
        desc: 'Tính toán sức kháng mũi cực hạn Qb, tổng ma sát thành bên cực hạn Qs và sức chịu tải thiết kế Rc theo công thức Meyerhof.',
        component: <CalcPileCapacity />,
        highlights: ['Phương pháp Meyerhof', 'Cọc ép / Cọc khoan nhồi', 'Khống chế trần N_p ≤ 50', 'Hệ số an toàn F_s = 2.0'],
      },
      {
        id: 'geo-sanity',
        shortTitle: 'Mẫu đất, thống kê, Plaxis HS-Small và SAFE',
        badge: 'Phase 2',
        icon: <Compass size={18} />,
        desc: 'Sàng lọc mẫu đất, thống kê, quy đổi độ cứng và Vs30.',
        component: <CalcGeoSanityAndFem />,
        highlights: ['Kiểm tra Sr', 'Plaxis HS-Small'],
      },
    ],
  },
].map(group => ({
  ...group,
  modules: group.modules.map(module => ({ ...module, ...moduleSearch.find(item => item.id === module.id) })),
}));

const allModulesFlat = disciplines.flatMap(group => group.modules.map(module => ({ ...module, disciplineId: group.id })));

export default function InteractiveCalculators() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const searchQuery = params.get('q') ?? '';
  const catalogQuery = searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : '';
  const moduleLink = id => `?${new URLSearchParams({ ...(searchQuery ? { q: searchQuery } : {}), module: id })}`;
  const setSearchQuery = value => setParams(value ? { q: value } : {}, { replace: true });
  const moduleId = params.get('module');
  const audit = params.get('view') === 'all';

  const currentModule = allModulesFlat.find(module => module.id === moduleId);
  const activeCategory = currentModule?.disciplineId ?? (audit ? 'all' : 'overview');

  const filteredDisciplines = searchQuery.trim()
    ? disciplines.map(group => ({
      ...group,
      modules: group.modules.filter(module => matchesSearch(searchQuery,
        [module.alias, module.code, module.title, module.shortTitle, module.desc, module.standard, ...module.highlights])),
    })).filter(group => group.modules.length)
    : disciplines;

  const [editedModule, setEditedModule] = useState(null);
  const confirmLeave = () => editedModule !== moduleId || window.confirm('Dữ liệu đã sửa sẽ mất khi rời bài toán. Rời bài toán?');
  function switchModule(event) {
    if (!confirmLeave()) return;
    setEditedModule(null);
    navigate(moduleLink(event.target.value));
  }

  return (
    <div className="interactive-calculators-container" onPasteCapture={handleNumericPaste}
      onInputCapture={clearNumericPasteError} onBlurCapture={clearNumericPasteError}>
      {currentModule ? (
        <>
          <Link to={`/calculators${catalogQuery}`} state={{ restoreReading: true }} className="catalog-back"
            onClick={event => {
              if (!confirmLeave()) event.preventDefault();
              else setEditedModule(null);
            }}>← Danh mục máy tính</Link>
          <h1 className="page-title">{currentModule.shortTitle}</h1>
          <p className="calc-module-meta">{currentModule.code} · {currentModule.standard}</p>
          <p className="calc-module-intro">{currentModule.desc}</p>
        </>
      ) : <PageHeader title="Máy tính kết cấu" description={`${allModulesFlat.length} công cụ theo ${disciplines.length} nhóm chuyên môn.`} />}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* VIEW 1: DASHBOARD TỔNG QUAN (OVERVIEW CATALOG)                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {activeCategory === 'overview' && (
        <div>
          {/* Search bar - prominent at top */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            marginBottom: '20px', padding: '14px 16px',
            background: 'var(--bg-card)', border: '1px solid var(--border-glass)',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}>
            <Search size={20} style={{ color: 'var(--text-muted)', flex: 'none' }} />
            <input
              type="text"
              aria-label="Lọc danh mục máy tính"
              placeholder="Lọc theo bài toán hoặc tiêu chuẩn"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                padding: '10px 0', fontSize: '1rem', color: 'var(--text-primary)',
                minWidth: 0,
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{
                  fontSize: 'var(--font-detail)', padding: '6px 14px',
                  background: 'var(--overlay-light)', border: '1px solid var(--border-glass)',
                  borderRadius: '6px', color: 'var(--text-secondary)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--overlay-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--overlay-light)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                <X size={14} /> Xóa
              </button>
            )}
          </div>

          {searchQuery && <p role="status">{filteredDisciplines.reduce((sum, group) => sum + group.modules.length, 0)} công cụ phù hợp</p>}
          {/* Collapsible guide illustration */}
          <details className="calculator-illustrations" style={{ marginBottom: '20px' }}>
            <summary style={{ minHeight: '44px', fontWeight: 600, color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ChevronDown size={16} /> Cách đọc một mô-đun tính toán
            </summary>
            <IllustrationSet codes={['9-01']} />
          </details>

          {/* Render 5 khối chuyên môn */}
          {filteredDisciplines.map((disc) => (
            <section key={disc.id} className="calc-catalog-section" style={{ marginBottom: '28px' }}>
              <div className="calc-catalog-header" style={{ marginBottom: '14px' }}>
                <h3 className="calc-catalog-title" style={{ fontSize: '1.1rem', margin: 0 }}>
                  {disc.icon}
                  <span>{disc.label}</span>
                  <span style={{ fontSize: 'var(--font-detail)', fontWeight: 500, color: 'var(--accent-primary)', marginLeft: '8px' }}>
                    ({disc.standard})
                  </span>
                </h3>
                <span style={{ fontSize: 'var(--font-detail)', color: 'var(--text-muted)' }}>
                  {disc.modules.length} công cụ
                </span>
              </div>

              <div className="calc-catalog-grid">
                {disc.modules.map((m) => (
                  <Link key={m.id} className="directory-module" to={moduleLink(m.id)}>
                    <span className="directory-code">{m.code}</span>
                    <span className="directory-module-text">{m.shortTitle}<small>{m.standard}</small></span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          ))}
          <Link to="?view=all" className="catalog-back">Mở toàn bộ {allModulesFlat.length} công cụ để thẩm tra hoặc in</Link>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* VIEW 2: CHẾ ĐỘ TẬP TRUNG (FOCUSED MODULE VIEW)                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {activeCategory !== 'overview' && activeCategory !== 'all' && (
        <div>
          <label className="module-picker">Đổi bài toán
            <select value={currentModule.id} onChange={switchModule}>
              {disciplines.map(group => (
                <optgroup key={group.id} label={group.label}>
                  {group.modules.map(module => (
                    <option key={module.id} value={module.id}>{module.code} · {module.shortTitle}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <p className="calc-module-meta">{currentModule.badge === 'Phase 2' ? 'Chọn Tính và kiểm tra sau khi nhập.' : 'Tự tính khi dữ liệu hợp lệ.'}</p>
          <CalculatorReferenceFigures key={currentModule.code} codes={calculatorIllustrations[currentModule.code]} />

          {/* Render duy nhất component đang active */}
          {['wind', 'combos'].includes(currentModule.id) && (
            <p className="phase2-note">Đã đồng bộ hệ số độ tin cậy tải trọng gió ULS γf = 2,1 áp dụng trên W₃ₛ,₁₀ = 0,852·W₀ theo Điều 10.1.6 &amp; 10.2.2 TCVN 2737:2023 cho cả mô-đun cơ bản và bộ tạo tổ hợp ETABS nâng cao (P1).</p>
          )}
          <div key={currentModule.id} onChangeCapture={() => setEditedModule(currentModule.id)}>{currentModule.component}</div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* VIEW 3: XEM TOÀN BỘ 19 MÔ-ĐUN (AUDIT / PRINT MODE)                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {activeCategory === 'all' && (
        <div>
          <div
            style={{
              padding: '12px 18px',
              background: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid var(--accent-primary)',
              borderRadius: '8px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileCheck2 size={20} color="var(--accent-primary)" />
              <span style={{ fontSize: '0.92rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                Chế độ Thẩm tra Toàn diện: Hiển thị tuần tự 19 Mô-đun tính toán phân theo 5 Chuyên khoa
              </span>
            </div>
            <Link to="/calculators" className="catalog-back">Về danh mục máy tính</Link>
          </div>

          {/* Khối I: Tải trọng & Tổ hợp */}
          <div style={{ marginBottom: '36px' }}>
            <h3 style={{ borderBottom: '2px solid var(--accent-primary)', paddingBottom: '8px', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Calculator size={22} />
              <span>PHẦN I: TẢI TRỌNG &amp; TỔ HỢP TẢI TRỌNG (TCVN 2737:2023)</span>
            </h3>
            <CalcDeadLoadBuilder />
            <CalcLiveLoadReduction />
            <CalcWindTCVN2737 />
            <CalcLoadCombination />
            <CalcComboGeneratorPro />
          </div>

          {/* Khối II: Bê tông Cốt thép */}
          <div style={{ marginBottom: '36px' }}>
            <h3 style={{ borderBottom: '2px solid var(--text-success)', paddingBottom: '8px', color: 'var(--text-success)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Building2 size={22} />
              <span>PHẦN II: KẾT CẤU BÊ TÔNG CỐT THÉP (TCVN 5574:2018)</span>
            </h3>
            <CalcBeamRebar />
            <CalcRCBeamAdvanced />
            <CalcRCColumn />
            <CalcTwoWaySlab />
            <CalcPunchingShear />
            <CalcAnchorageLap />
            <CalcRCSpecialDurability />
          </div>

          {/* Khối III: Kết cấu Thép */}
          <div style={{ marginBottom: '36px' }}>
            <h3 style={{ borderBottom: '2px solid var(--accent-gold, #f59e0b)', paddingBottom: '8px', color: 'var(--accent-gold, #f59e0b)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Hammer size={22} />
              <span>PHẦN III: KẾT CẤU THÉP &amp; LIÊN KẾT (TCVN 5575:2024)</span>
            </h3>
            <CalcSteelBeam />
            <CalcBoltCapacity />
            <CalcSteelBasePurlinStrut />
          </div>

          {/* Khối IV: Ổn định Tổng thể Công trình */}
          <div style={{ marginBottom: '36px' }}>
            <h3 style={{ borderBottom: '2px solid #ef4444', paddingBottom: '8px', color: 'var(--text-danger)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <RotateCw size={22} />
              <span>PHẦN IV: ỔN ĐỊNH TỔNG THỂ CÔNG TRÌNH (TCVN 2737 / TCVN 5574)</span>
            </h3>
            <CalcGlobalStabilityCheck />
            <CalcPTFireBptcPro />
          </div>

          {/* Khối V: Địa kỹ thuật & Móng */}
          <div style={{ marginBottom: '36px' }}>
            <h3 style={{ borderBottom: '2px solid #8b5cf6', paddingBottom: '8px', color: '#8b5cf6', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckCircle size={22} />
              <span>PHẦN V: ĐỊA KỸ THUẬT &amp; NỀN MÓNG</span>
            </h3>
            <CalcPileCapacity />
            <CalcGeoSanityAndFem />
          </div>
        </div>
      )}
    </div>
  );
}
