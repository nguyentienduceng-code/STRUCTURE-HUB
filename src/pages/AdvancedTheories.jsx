import { useReadingSection } from '../utils/useReadingSection';
import ChapterSections from '../components/ChapterSections';
import Phase2Research from '../components/Phase2Research';
import IllustrationSet from '../components/IllustrationSet';
import PageHeader from '../components/PageHeader';
import CollapsibleSection from '../components/CollapsibleSection';
import { FireCurveDiagram, TransferBeamDiagram } from '../components/TechnicalDiagrams';
import { Cpu, Activity, Layers, Flame, Hammer, CheckCircle } from 'lucide-react';

const chapterSections = [
  ["fem", "8.1. FEM, PBD & cách chấn"],
  ["stm", "8.2. Giàn ảo, sàn PT & CFT"],
  ["fire", "8.3. Chịu lửa & thi công"],
];

export default function AdvancedTheories() {
  const [activeTab, setActiveTab] = useReadingSection('fem', chapterSections.map(([id]) => id));

  return (
    <div>
      <PageHeader
        title="8. Lý thuyết Nâng cao & Biện pháp Thi công"
        breadcrumbText="8. Lý thuyết Nâng cao"
        descriptionTitle="6 Chuyên đề Kết cấu Chuyên sâu (FEM, PBD, STM, PT/CFT, Chịu lửa & BPTC)"
        descriptionIcon={Cpu}
        description={
          <>
            Hệ thống hóa 6 mảng lý thuyết tính toán nâng cao phục vụ thiết kế và thẩm tra nhà cao tầng, công trình nhịp lớn, tầng hầm sâu và biện pháp thi công (đối chiếu ACI 318-25, AISC 360-22, Eurocode 2/3/4, LATBSDC/TBI và TCVN 9386-1:2025).
          </>
        }
      />

      <ChapterSections items={chapterSections} value={activeTab} onChange={setActiveTab} />

      {activeTab === 'fem' && (
        <div className="chapter-content">
          <CollapsibleSection title="1. Lý thuyết Phần tử Hữu hạn (FEM) Thực hành trong ETABS / SAFE" icon={Layers} defaultOpen={true}>
            <ul className="bullet-list reading-list">
              <li>
                <strong>Tấm mỏng Kirchhoff (Shell-Thin) vs Tấm dày Mindlin-Reissner (Shell-Thick):</strong> Dùng <em>Shell-Thin</em> cho bản sàn mỏng (h/L &lt; 1/15); <strong>bắt buộc dùng Shell-Thick</strong> cho đài cọc, móng bè, dầm chuyển, vách cứng và sàn phẳng dày (h/L ≥ 1/10) để kể biến dạng cắt ngang.
              </li>
              <li>
                <strong>Hệ số giảm độ cứng do nứt (I<sub>eff</sub>):</strong> Theo <strong>TCVN 9386-1:2025</strong> lấy 0,5 E<sub>c</sub>I<sub>g</sub> cho mọi cấu kiện chịu lực ngang; hoặc theo <strong>ACI 318-25</strong> (Cột: 0,70 I<sub>g</sub>; Vách chưa nứt: 0,70 I<sub>g</sub>; Vách đã nứt: 0,35 I<sub>g</sub>; Dầm: 0,35 I<sub>g</sub>; Sàn phẳng: 0,25 I<sub>g</sub>).
              </li>
              <li>
                <strong>Lỗi Shear Locking &amp; Chia lưới (Mesh):</strong> Tránh dùng phần tử Mindlin 4 nút cho tấm quá mỏng gây cứng giả tạo. Giữ tỷ số cạnh (Aspect Ratio) ≤ 1:3, kích thước lưới sàn 0,5 ÷ 1,0 m và khớp nút liên tục vách–dầm–sàn.
              </li>
            </ul>
          </CollapsibleSection>

          <CollapsibleSection title="2. Động lực học, Thiết kế theo Tính năng (PBD) & Cách chấn đáy" icon={Activity} defaultOpen={true}>
            <div className="formula-card">
              <div className="formula-line">M·u''(t) + C·u'(t) + f<sub>s</sub>(u, u') = −M·ι·u''<sub>g</sub>(t)</div>
              <div className="formula-units">Phân tích Lịch sử Thời gian Phi tuyến (NTHA): tối thiểu 7 (hoặc 11 theo LATBSDC/TBI) cặp băng gia tốc thực đã spectral matching.</div>
            </div>
            <ul className="bullet-list reading-list content-spacing">
              <li><strong>Pushover Analysis:</strong> Khớp dẻo tập trung (ASCE 41) cho dầm/cột và khớp sợi (Fiber Hinge) cho vách cứng để dựng đường cong V<sub>b</sub> – Δ<sub>roof</sub>.</li>
              <li><strong>PBD 2 mức động đất (LATBSDC/TBI):</strong> Mức <strong>SLE</strong> (43 năm, gần đàn hồi, drift ≤ 0,005); Mức <strong>MCE</strong> (2.475 năm, ngăn sụp đổ, drift trung bình ≤ 0,030).</li>
              <li><strong>Cách chấn đáy (Chương 10 TCVN 9386-1:2025):</strong> Kéo dài chu kỳ T<sub>eff</sub> ≥ 2,0 ÷ 3,0 s bằng gối LRB hoặc FPS, tăng độ cản hiệu dụng ξ<sub>eff</sub> = 15% ÷ 30%.</li>
            </ul>
          </CollapsibleSection>
          <IllustrationSet codes={['8-01', '8-02']} />

        </div>
      )}

      {activeTab === 'stm' && (
        <div className="chapter-content">
          <CollapsibleSection title="3. Mô hình Giàn ảo (Strut-and-Tie Model — ACI 318-25 Chương 23)" icon={Cpu} defaultOpen={true}>
            <p className="content-intro">
              Áp dụng cho miền D-Regions (dầm chuyển, đài cọc, vai cột, dầm có lỗ mở lớn) trong phạm vi 1,0 h từ điểm thay đổi hình học/lực tập trung. Điều kiện bền: φF<sub>n</sub> ≥ F<sub>u</sub> (φ = 0,75), góc tối thiểu θ ≥ 25°.
            </p>
            <div className="formula-card">
              <div className="formula-line">Thanh chống: F<sub>ns</sub> = 0,85·β<sub>c</sub>·β<sub>s</sub>·f'<sub>c</sub>·A<sub>cs</sub> &nbsp;|&nbsp; Thanh giằng: F<sub>nt</sub> = A<sub>ts</sub>·f<sub>y</sub> &nbsp;|&nbsp; Vùng nút: β<sub>n</sub> = 1,0 (CCC); 0,80 (CCT); 0,60 (CTT)</div>
            </div>
            <TransferBeamDiagram />
            <div className="card worked-example">
              <h4 className="worked-example-title">
                <CheckCircle size={16} /> Ví dụ kiểm chứng nhanh — Dầm chuyển STM (ACI 318-25)
              </h4>
              <p className="worked-example-text">
                Dầm chuyển b<sub>w</sub> = 600 mm, nhịp L = 5,6 m đỡ cột giữa P<sub>u</sub> = 3.600 kN (f'<sub>c</sub> = 32 MPa, f<sub>y</sub> = 400 MPa), jd = 1.400 mm, nhịp cắt a = 2.800 mm:<br />
                • Hai gối đối xứng, tải đặt giữa nhịp. Mỗi gối nhận Pᵤ/2 = 1.800 kN. Cân bằng lực tại nút gối để tìm lực thanh.<br />
                • Góc nghiêng: θ = arctan(1.400 / 2.800) = <strong>26,57° ≥ 25°</strong> (ĐẠT).<br />
                • Lực nén thanh chống: F<sub>us</sub> = 1.800 / sin(26,57°) = <strong>4.024,9 kN</strong>; với thanh chống hình chai β<sub>s</sub> = 0,75 → f<sub>ce,s</sub> = 20,40 MPa → bề rộng yêu cầu w<sub>s,yc</sub> = <strong>438,4 mm</strong>.<br />
                • Lực kéo thanh giằng dưới: F<sub>ut</sub> = 1.800 / tan(26,57°) = <strong>3.600,0 kN</strong> → A<sub>s,yc</sub> = 3.600×10³ / (0,75×400) = <strong>12.000 mm²</strong> (chọn 16φ32 neo đủ qua nút CCT).
              </p>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="4. Sàn Dự ứng lực (PT) & Kết cấu Liên hợp Thép–Bê tông (CFT / Shear Studs)" icon={Layers} defaultOpen={true}>
            <div className="formula-card">
              <div className="formula-line">Cáp parabol, lực hiệu quả toàn dải P<sub>e</sub> (kN). Tải đường q<sub>b</sub> = 8·P<sub>e</sub>·e/L² (kN/m). Tải diện w<sub>b</sub> = q<sub>b</sub>/b (kN/m²). Máy ô vuông lấy b = L, với e, L và b tính bằng mét.</div>
              <div className="formula-line">Chọc thủng sàn PT: v<sub>c</sub> = (β<sub>p</sub>λ√f'<sub>c</sub> + 0,3 f<sub>pc</sub>) + V<sub>p</sub>/(b<sub>0</sub>d)</div>
              <div className="formula-line space-before-small">Đinh neo AISC 360-22: Q<sub>n</sub> = 0,5·A<sub>sa</sub>·√(f'<sub>c</sub>·E<sub>c</sub>) ≤ R<sub>g</sub>·R<sub>p</sub>·A<sub>sa</sub>·F<sub>u</sub> &nbsp;|&nbsp; Cột CFT: P<sub>no</sub> = F<sub>y</sub>A<sub>s</sub> + C<sub>2</sub>f'<sub>c</sub>A<sub>c</sub> (C<sub>2</sub> = 0,85 hộp; 0,95 tròn)</div>
            </div>
          </CollapsibleSection>
          <IllustrationSet codes={['8-03', '8-04']} />

        </div>
      )}

      {activeTab === 'fire' && (
        <div className="chapter-content">
          <CollapsibleSection title="5. Kỹ thuật Kết cấu Chịu lửa (ISO 834, QCVN 06:2022/BXD SĐ 1:2023)" icon={Flame} defaultOpen={true}>
            <div className="formula-card">
              <div className="formula-line">Đường cong nhiệt độ tiêu chuẩn ISO 834: T<sub>g</sub>(t) = 20 + 345·log<sub>10</sub>(8t + 1) (°C, t tính bằng phút)</div>
              <p>Tại thời điểm đang xét, đường cong cho nhiệt độ khí. Mô hình truyền nhiệt qua lớp bảo vệ cho nhiệt độ thép. So nhiệt độ thép với nhiệt độ tới hạn ứng với mức sử dụng của cấu kiện.</p>
            </div>
            <ul className="bullet-list reading-list content-spacing">
              <li><strong>Giới hạn chịu lửa nhà bậc I:</strong> Cột R120/R150; Sàn tầng REI60; Vách lõi thang máy/thoát nạn REI120/REI150.</li>
              <li><strong>BTCT (EN 1992-1-2):</strong> Sàn REI60 yêu cầu h<sub>s</sub> ≥ 80 mm, khoảng cách tim cốt thép a ≥ 20 mm; Cột R120 yêu cầu b ≥ 350 mm, a ≥ 45 ÷ 50 mm.</li>
              <li><strong>Kết cấu thép (EN 1993-1-2):</strong> Thép suy giảm nhanh trên 400°C (tại 550°C còn ≈ 60% cường độ). Chiều dày sơn chống cháy phụ thuộc hệ số tiết diện A<sub>m</sub>/V (m⁻¹) và nhiệt độ tới hạn θ<sub>a,cr</sub>.</li>
            </ul>
            <FireCurveDiagram />
          </CollapsibleSection>

          <CollapsibleSection title="6. Lý thuyết Tính toán Biện pháp Thi công (BPTC)" icon={Hammer} defaultOpen={true}>
            <div className="formula-card">
              <div className="formula-line">Áp lực bê tông tươi (TCVN 4453 / ACI 347): p<sub>max</sub> = C<sub>w</sub>·C<sub>c</sub>·[7,2 + 785·R / (T + 17,8)] ≤ γ<sub>c</sub>·H (kPa)</div>
              <div className="formula-line space-before-small">Phân phối Shoring/Reshoring tầng chuyển: q<sub>j</sub> = q<sub>tc</sub> · (E<sub>c,j</sub>I<sub>j</sub>) / Σ(E<sub>c,k</sub>I<sub>k</sub>)</div>
            </div>
            <IllustrationSet codes={['8-05']} />
          <IllustrationSet codes={['rev93-8-3-chong']} />

            <div className="card worked-example">
              <h4 className="worked-example-title">
                <CheckCircle size={16} /> Ví dụ kiểm chứng nhanh — Áp lực bê tông tươi vách lõi
              </h4>
              <p className="worked-example-text">
                Đổ bê tông vách lõi tốc độ R = 2,5 m/h, nhiệt độ T = 28°C, C<sub>w</sub> = 1,0, phụ gia chậm đông kết C<sub>c</sub> = 1,2:<br />
                p<sub>max</sub> = 1,0 × 1,2 × [7,2 + 785 × 2,5 / (28 + 17,8)] = <strong>60,06 kPa</strong> ≤ γ<sub>c</sub>H = 25 × 3,0 = 75,0 kPa.
              </p>
            </div>
          </CollapsibleSection>
        </div>
      )}
      <Phase2Research sections={['7', '8', '9']} />
    </div>
  );
}
