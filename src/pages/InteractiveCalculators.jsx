import { moduleSearch } from '../config/moduleSearch';
import CalculatorReferenceFigures from '../components/calculators/CalculatorReferenceFigures';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import CalcComboGeneratorPro from '../components/calculators/CalcComboGeneratorPro';
import CalcRCSpecialDurability from '../components/calculators/CalcRCSpecialDurability';
import CalcSteelBasePurlinStrut from '../components/calculators/CalcSteelBasePurlinStrut';
import CalcPTFireBptcPro from '../components/calculators/CalcPTFireBptcPro';
import CalcGeoSanityAndFem from '../components/calculators/CalcGeoSanityAndFem';
import { useState, useMemo, useLayoutEffect } from 'react';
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

export default function InteractiveCalculators() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const moduleId = params.get('module');
  const audit = params.get('view') === 'all';
  useLayoutEffect(() => {
    document.querySelector('.page-content')?.scrollTo(0, 0);
  }, [moduleId, audit]);

  // 5 Trụ cột Chuyên khoa Kết cấu Chuẩn mực ánh xạ 1-1 với 5 Chương Lý thuyết
  const DISCIPLINES = useMemo(
    () => [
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
            code: '1.1',
            shortTitle: 'Tĩnh tải Sàn & Tường (A1)',
            standard: 'TCVN 2737:2023 (Mục 5)',
            badge: 'Mô-đun A1',
            icon: <Boxes size={18} />,
            desc: 'Tính toán tải trọng đa lớp sàn (Gk, Gd) & tải phân bố đều của tường gạch xây trên dầm có trừ diện tích cửa mở.',
            component: <CalcDeadLoadBuilder />,
            highlights: ['Đa lớp sàn tùy biến', 'Gạch 4 lỗ/tuynel/AAC', 'Trừ cửa sổ & cửa đi', 'Cầu nối Handoff JSON'],
          },
          {
            id: 'liveload',
            code: '1.2',
            shortTitle: 'Chiết giảm Hoạt tải',
            standard: 'TCVN 2737:2023 (Điều 8.3)',
            badge: 'Hoạt tải Q',
            icon: <Layers size={18} />,
            desc: 'Tự động tính hệ số giảm tải theo diện tích truyền tải A (≥ 36m²) và theo số tầng truyền tải n (≥ 2 tầng).',
            component: <CalcLiveLoadReduction />,
            highlights: ['Hệ số diện tích α_A', 'Hệ số số tầng α_n', 'Khóa chặn biên an toàn', 'Policy Engine η'],
          },
          {
            id: 'wind',
            code: '1.3',
            shortTitle: 'Gió TCVN 2737:2023',
            standard: 'TCVN 2737:2023 (Điều 10.2)',
            badge: 'Tải trọng Gió',
            icon: <Wind size={18} />,
            desc: 'Tra cứu áp lực gió cơ sở W₀ (20 năm), quy đổi W₃ₛ,₁₀ = 0,852·W₀ (10 năm), hệ số k(z) địa hình A/B/C/D, cắt chặn z_min và tính Wk, Wd (γ_f = 2,1).',
            component: <CalcWindTCVN2737 />,
            highlights: ['Địa hình A/B/C/D', 'Cắt chặn z_min = 9m', 'Hệ số giật Gf', 'Phụ lục A4 đầy đủ'],
          },
          {
            id: 'combos',
            code: '1.4',
            shortTitle: 'Tổ hợp Envelope (A4)',
            standard: 'TCVN 2737:2023 (Điều 5, 8 & 10)',
            badge: 'Mô-đun A4',
            icon: <TrendingUp size={18} />,
            desc: 'Lập 4 tổ hợp tải trọng cơ bản (Tĩnh tải, Hoạt tải, Gió) + Tổ hợp đặc biệt Động đất, xuất Envelope Max/Min.',
            component: <CalcLoadCombination />,
            highlights: ['ULS_Q, ULS_W, ULS_QW, ULS_E', 'Bao cực đại Envelope', 'Hệ số ψ chuẩn hóa', 'Tìm Combo nguy hiểm nhất'],
          },
          {
            id: 'combo-pro',
            code: '1.5',
            shortTitle: 'Tạo tổ hợp tải trọng nâng cao',
            standard: 'TCVN 2737:2023',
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
            code: '2.1',
            shortTitle: 'Dầm Cốt đơn Cơ bản',
            standard: 'TCVN 5574:2018 (Điều 8.1.2)',
            badge: 'Cốt đơn ULS',
            icon: <Building size={18} />,
            desc: 'Kiểm toán khả năng chịu uốn tiết diện chữ nhật, kiểm tra giới hạn α_m ≤ α_R, ξ ≤ ξ_R, tính diện tích As và hàm lượng μ%.',
            component: <CalcBeamRebar />,
            highlights: ['Bê tông B15-B60', 'Thép CB240T-CB600V', 'Khống chế μ_min - μ_max', 'Khóa phá hoại giòn'],
          },
          {
            id: 'beamadvanced',
            code: '2.2',
            shortTitle: 'Dầm Cốt kép & Cắt (B1)',
            standard: 'TCVN 5574:2018 (Điều 8.1.2 & 8.1.3)',
            badge: 'Mô-đun B1',
            icon: <Building2 size={18} />,
            desc: "Tự động tính cốt kép (As, As') khi mômen vượt α_R, kiểm tra dải nén nghiêng bê tông V_strut và tính cốt đai V_Rd.",
            component: <CalcRCBeamAdvanced />,
            highlights: ["Cốt kép As, As'", 'Dải nén nghiêng V_strut', 'Cốt đai V_Rd,c + V_Rd,s', 'Oracle sai số 0.000%'],
          },
          {
            id: 'rccolumn',
            code: '2.3',
            shortTitle: 'Cột Lệch tâm xiên Bresler',
            standard: 'TCVN 5574:2018 (Mục 8.1.4)',
            badge: 'Cột Biaxial',
            icon: <Building2 size={18} />,
            desc: 'Kiểm toán uốn dọc ηx, ηy, sức kháng đơn phương NRdx, NRdy và giải bài toán lệch tâm xiên qua công thức tương tác Bresler.',
            component: <CalcRCColumn />,
            highlights: ['Uốn dọc ηx, ηy', 'Nén đúng tâm NRd0', 'Tương tác Bresler', 'Khống chế hàm lượng μ%'],
          },
          {
            id: 'twowayslab',
            code: '2.4',
            shortTitle: 'Bản sàn 2 phương Marcus',
            standard: 'TCVN 5574:2018 (Mục 8.1.2)',
            badge: 'Bản 2 phương',
            icon: <Grid size={18} />,
            desc: 'Xác định mômen uốn Marcus dải bản 1m theo tỷ số nhịp và điều kiện biên, tính cốt thép nhịp/gối và kiểm tra võng SLS.',
            component: <CalcTwoWaySlab />,
            highlights: ['Hệ số mômen Marcus', 'Dải bản 1m', 'Thép nhịp & gối 2 phương', 'Độ võng SLS L/250'],
          },
          {
            id: 'punching',
            code: '2.5',
            shortTitle: 'Chọc thủng Sàn nấm (B4)',
            standard: 'TCVN 5574:2018 (Điều 8.1.4.2)',
            badge: 'Mô-đun B4',
            icon: <Shield size={18} />,
            desc: 'Xác định chu vi tới hạn ub góc 45°, xét điều kiện cột giữa/biên/góc, tương tác mômen uốn 2 phương và cốt đai gia cường.',
            component: <CalcPunchingShear />,
            highlights: ['Chu vi 45° u_b', 'Tương tác uốn 2 phương', 'Cốt đai chọc thủng F_sw', 'Giới hạn trần 2 F_ult'],
          },
          {
            id: 'anchorage',
            code: '2.6',
            shortTitle: 'Neo & Nối Cốt thép',
            standard: 'TCVN 5574:2018 (Điều 10.3.5)',
            badge: 'Cấu tạo Neo/Nối',
            icon: <Compass size={18} />,
            desc: 'Xác định cường độ bám dính Rbond, chiều dài neo cơ sở L0,an, chiều dài neo thiết kế Lan và chiều dài nối chồng Llap.',
            component: <CalcAnchorageLap />,
            highlights: ['Công thức 255-259', 'Vùng chịu kéo / nén', 'Cảnh báo thép d > 32mm', 'Quy cách nối chồng'],
          },
          {
            id: 'rc-special',
            code: '2.7',
            shortTitle: 'Thành bể, võng SAFE, độ bền lâu và CFRP',
            standard: 'TCVN 5574:2018 / TCVN 12041:2017',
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
            code: '3.1',
            shortTitle: 'Dầm thép I & Ổn định LTB',
            standard: 'TCVN 5575:2024 (Mục 8.1, 8.2)',
            badge: 'Dầm thép ULS/SLS',
            icon: <Hammer size={18} />,
            desc: 'Kiểm toán bền uốn McRd, bền cắt VcRd, độ võng đàn hồi L/400 và kiểm tra ổn định uốn xoắn tổng thể (LTB) qua hệ số χ_LT.',
            component: <CalcSteelBeam />,
            highlights: ['Tiết diện I định hình', 'Kháng uốn Mc,Rd & Cắt Vc,Rd', 'Ổn định uốn xoắn LTB', 'Võng SLS L/400'],
          },
          {
            id: 'bolt',
            code: '3.2',
            shortTitle: 'Bu lông CĐC 5575:2024',
            standard: 'TCVN 5575:2024 (Điều 8.4)',
            badge: 'Bu lông CĐC',
            icon: <Hammer size={18} />,
            desc: 'Kiểm toán sức chịu cắt Nbs, sức chịu ép mặt Nbp, sức chịu kéo Nbt và kiểm tra tương tác cắt-kéo cấp bền 4.6 - 10.9.',
            component: <CalcBoltCapacity />,
            highlights: ['Cấp bền 4.6 đến 10.9', 'Kiểm tra ép mặt N_bp', 'Tương tác cắt + kéo', 'Xuất bản vẽ & Handoff'],
          },
          {
            id: 'steel-base-geo',
            code: '3.3',
            shortTitle: 'Bản đế thép, xà gồ và thanh chống',
            standard: 'TCVN 14594:2026 / DR-04–05',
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
            code: '4.1',
            shortTitle: 'Ổn định Tổng thể Toàn nhà',
            standard: 'TCVN 2737:2023 & TCVN 5574:2018',
            badge: 'Hệ thống Toàn nhà',
            icon: <RotateCw size={18} />,
            desc: 'Kiểm toán hệ số chống lật Klật ≥ 1.50, hệ số chống trượt Ktrượt ≥ 1.20, độ nhạy P-Delta θ và chuyển vị tầng Δ/h.',
            component: <CalcGlobalStabilityCheck />,
            highlights: ['Chống lật K_lật ≥ 1.50', 'Chống trượt K_trượt ≥ 1.20', 'Hệ số P-Delta θ', 'Chuyển vị lệch tầng 1/250'],
          },
          {
            id: 'pt-fire',
            code: '5.2',
            shortTitle: 'Sàn PT, chịu lửa và chống đỡ',
            standard: 'ACI 318-25 / ISO 834',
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
            code: '5.1',
            shortTitle: 'Sức chịu tải Cọc SPT',
            standard: 'TCVN 10304:2025 (Phụ lục D) / 2014 (Phụ lục G)',
            badge: 'Cọc SPT',
            icon: <CheckCircle size={18} />,
            desc: 'Tính toán sức kháng mũi cực hạn Qb, tổng ma sát thành bên cực hạn Qs và sức chịu tải thiết kế Rc theo công thức Meyerhof.',
            component: <CalcPileCapacity />,
            highlights: ['Phương pháp Meyerhof', 'Cọc ép / Cọc khoan nhồi', 'Khống chế trần N_p ≤ 50', 'Hệ số an toàn F_s = 2.0'],
          },
          {
            id: 'geo-sanity',
            code: '4.2',
            shortTitle: 'Mẫu đất, thống kê, Plaxis HS-Small và SAFE',
            standard: 'TCVN 9153:2012 / DR-02',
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
      modules: group.modules.map(module => ({ ...module, title: moduleSearch.find(item => item.id === module.id).title })),
    })),
    []
  );

  // Danh sách phẳng 19 mô-đun tuần tự phục vụ điều hướng
  const allModulesFlat = useMemo(() => {
    const list = [];
    DISCIPLINES.forEach((disc) => {
      disc.modules.forEach((m) => {
        list.push({ ...m, disciplineId: disc.id, disciplineName: disc.label });
      });
    });
    return list;
  }, [DISCIPLINES]);

  const currentModule = allModulesFlat.find(module => module.id === moduleId);
  const activeCategory = currentModule?.disciplineId ?? (audit ? 'all' : 'overview');

  // Tìm kiếm trong Dashboard Overview
  const filteredDisciplines = useMemo(() => {
    if (!searchQuery.trim()) return DISCIPLINES;
    const q = searchQuery.toLowerCase();
    return DISCIPLINES.map((disc) => {
      const matchedModules = disc.modules.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.desc.toLowerCase().includes(q) ||
          m.standard.toLowerCase().includes(q) ||
          m.highlights.some((h) => h.toLowerCase().includes(q))
      );
      return { ...disc, modules: matchedModules };
    }).filter((disc) => disc.modules.length > 0);
  }, [DISCIPLINES, searchQuery]);

  return (
    <div className="interactive-calculators-container">
      {currentModule ? (
        <>
          <Link to="/calculators" className="catalog-back">← Danh mục máy tính</Link>
          <h1 className="page-title">{currentModule.shortTitle}</h1>
        </>
      ) : <PageHeader title="Máy tính kết cấu" description="19 công cụ theo 5 nhóm chuyên môn." />}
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
                  fontSize: '0.82rem', padding: '6px 14px',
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
          <details className="calculator-illustrations" style={{ marginBottom: '20px' }} open={false}>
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
                  <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--accent-primary)', marginLeft: '8px' }}>
                    ({disc.standard})
                  </span>
                </h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {disc.modules.length} công cụ
                </span>
              </div>

              <div className="calc-catalog-grid">
                {disc.modules.map((m) => (
                  <Link key={m.id} className="directory-module" to={`?module=${m.id}`}>
                    <span className="directory-code">{m.code}</span>
                    <span>{m.shortTitle}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          ))}
          <Link to="?view=all" className="catalog-back">Mở toàn bộ 19 công cụ để thẩm tra hoặc in</Link>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* VIEW 2: CHẾ ĐỘ TẬP TRUNG (FOCUSED MODULE VIEW)                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {activeCategory !== 'overview' && activeCategory !== 'all' && (
        <div>
          <label className="module-picker">Đổi bài toán
            <select value={currentModule.id} onChange={event => navigate(`?module=${event.target.value}`)}>
              {DISCIPLINES.map(group => (
                <optgroup key={group.id} label={group.label}>
                  {group.modules.map(module => (
                    <option key={module.id} value={module.id}>{module.code} · {module.shortTitle}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <details className="module-scope" key={currentModule.id}>
            <summary>Phạm vi và tiêu chuẩn</summary>
            <p>{currentModule.standard}</p>
            <p>{currentModule.desc}</p>
          </details>
          <CalculatorReferenceFigures key={currentModule.code} codes={calculatorIllustrations[currentModule.code]} />

          {/* Render duy nhất component đang active */}
          {['wind', 'combos'].includes(currentModule.id) && (
            <p className="phase2-note">Đã đồng bộ hệ số độ tin cậy tải trọng gió ULS γf = 2,1 áp dụng trên W₃ₛ,₁₀ = 0,852·W₀ theo Điều 10.1.6 &amp; 10.2.2 TCVN 2737:2023 cho cả mô-đun cơ bản và bộ tạo tổ hợp ETABS nâng cao (P1).</p>
          )}
          {currentModule.component}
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
