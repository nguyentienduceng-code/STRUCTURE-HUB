import { useReadingSection } from '../utils/useReadingSection';
import ChapterSections from '../components/ChapterSections';
import Phase2Research from '../components/Phase2Research';
import IllustrationSet from '../components/IllustrationSet';
import PageHeader from '../components/PageHeader';
import CollapsibleSection from '../components/CollapsibleSection';
import { 
   
   
  Layers, 
   
   
  Calculator, 
  ShieldAlert, 
  HelpCircle, 
  Activity, 
  CheckCircle,
  TrendingUp } from 'lucide-react';

const chapterSections = [
  ["tcvn_philosophy", "3.1. Cơ sở & tĩnh tải"],
  ["wind_aerodynamics", "3.2. Tải trọng gió"],
  ["tcvn_combinations", "3.3. Tổ hợp TCVN"],
  ["asce_combinations", "3.4. Tổ hợp ASCE"],
  ["fea_modeling", "3.5. Mô hình phân tích"],
  ["live_load_reduction", "3.6. Hoạt tải & giảm tải"],
  ["earthquake_tcvn", "3.7. Động đất"],
];

export default function LoadsCombinations() {
  const [activeTab, setActiveTab] = useReadingSection('tcvn_philosophy', chapterSections.map(([id]) => id));

  return (
    <div>
      <PageHeader 
        title="3. Tải trọng & Tổ hợp tải trọng (TCVN 2737:2023)"
        breadcrumbText="3. Tải trọng & Tổ hợp tải trọng (TCVN 2737:2023)"
        descriptionTitle="Nghiên cứu chuyên sâu về triết lý tải trọng và tổ hợp theo TCVN 2737:2023 & ASCE 7-10"
        descriptionIcon={Calculator}
        description={<>Hòa giải sự khác biệt kỹ thuật về mô hình tính toán tải trọng, hệ số độ tin cậy tải trọng, các hệ số tổ hợp xác suất, và phương án thiết lập các tổ hợp kiểm tra ULS/SLS tối ưu trên phần mềm giải tích kết cấu.</>}
      />

      {/* Tabs Navigation */}
      <ChapterSections items={chapterSections} value={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Triết lý & Tĩnh tải TCVN */}
      {activeTab === 'tcvn_philosophy' && (
        <div className="chapter-content">
          <div className="grid-half">
            <CollapsibleSection defaultOpen={false} title="3.1.1. Phân loại hai Trạng thái giới hạn (Limit States)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Triết lý cốt lõi của <span className="highlight-text">TCVN 2737:2023</span> được xây dựng dựa trên phương pháp thiết kế bán xác suất (Semi-Probabilistic Design) thông qua hai nhóm trạng thái giới hạn:
              </p>
              <ul style={{ paddingLeft: '16px', margin: '12px 0', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <li style={{ marginBottom: '12px' }}>
                  <span className="highlight-text">Trạng thái giới hạn thứ nhất (Group 1 - ULS - Ultimate Limit State):</span> Liên quan trực tiếp đến khả năng chịu lực, mất ổn định tổng thể, sự phá hoại dẻo/giòn của vật liệu, hoặc mất cân bằng tĩnh học (lật, trượt). Vượt qua trạng thái này sẽ gây mất an toàn sinh mạng.
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span className="highlight-text">Trạng thái giới hạn thứ hai (Group 2 - SLS - Serviceability Limit State):</span> Tập trung vào điều kiện sử dụng bình thường như kiểm soát độ võng (deflection), chuyển vị ngang (drift), gia tốc rung động và nứt nẻ cục bộ để bảo đảm thẩm mỹ và công năng sử dụng.
                </li>
              </ul>
            </CollapsibleSection>

            <CollapsibleSection title="3.1.2. Hệ số độ tin cậy tĩnh tải G (TCVN 2737:2023)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Thay vì áp dụng một hệ số chung chung, TCVN 2737:2023 quy định chi tiết hệ số độ tin cậy tải trọng (<span className="highlight-text">&gamma;<sub><var>f</var></sub></span>) cho tĩnh tải tùy thuộc vào đặc thù chế tạo và thi công vật liệu:
              </p>
              <div className="param-table-container">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Hạng mục kết cấu / Vật liệu</th>
                      <th>Hệ số &gamma;<sub><var>f</var></sub></th>
                      <th>Ghi chú vật lý</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="highlight-text">Kết cấu thép (Kim loại)</td>
                      <td><span className="spec-badge">1.05</span></td>
                      <td>QA/QC nhà máy cao, sai số trọng lượng lý thuyết rất nhỏ.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Bê tông nặng, khối xây, BTCT</td>
                      <td><span className="spec-badge">1.15</span></td>
                      <td>Áp dụng cho khối lượng thể tích &gt; 1600 kg/m&sup3;.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Bê tông nhẹ, cách nhiệt</td>
                      <td><span className="spec-badge">1.20</span></td>
                      <td>Khối lượng thể tích &le; 1600 kg/m&sup3;.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Lớp hoàn thiện chế tạo sẵn</td>
                      <td><span className="spec-badge">1.20</span></td>
                      <td>Các tấm panel, vật liệu dạng cuộn sản xuất công nghiệp.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Lớp vữa, láng nền tại công trường</td>
                      <td><span className="spec-badge">1.30</span></td>
                      <td>Bất định về chiều dày lớn nhất do thi công thủ công.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Đất nguyên thổ</td>
                      <td><span className="spec-badge">1.10</span></td>
                      <td>Kiểm soát tốt trạng thái tự nhiên.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Đất đắp</td>
                      <td><span className="spec-badge">1.15</span></td>
                      <td>Xét đến sai lệch do quy trình đầm nén hiện trường.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CollapsibleSection>
          </div>

          <IllustrationSet codes={['3-01']} />

          <div className="card" style={{ marginTop: '24px' }}>
            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={20} color="var(--accent-primary)" />
              <span>Đối chiếu Triết lý Tĩnh tải với Tiêu chuẩn Mỹ (ASCE 7-10)</span>
            </h3>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              Trong hệ quy chiếu <span className="highlight-text">ASCE 7-10 LRFD</span>, tĩnh tải (Dead Load - <var>D</var>) được áp dụng một hệ số thống nhất là <span className="highlight-text">1.2</span> khi cộng dồn bất lợi với các hoạt tải khác, hoặc <span className="highlight-text">1.4</span> khi tĩnh tải kiểm soát hoàn toàn hệ thống.
            </p>
            <div className="alert-yellow">
              <div className="alert-yellow-title">
                <ShieldAlert size={18} />
                <span>Kịch bản kiểm tra ổn định chống lật và bốc mái (Uplift)</span>
              </div>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, margin: 0, color: 'var(--text-secondary)' }}>
                Khi tĩnh tải đóng vai trò giữ ổn định kết cấu chống lại tải trọng ngang cực hạn (gió, động đất), cả ASCE 7-10 và TCVN đều giảm mạnh tĩnh tải xuống:
                <br />
                - <strong>ASCE 7-10 (LRFD):</strong> Sử dụng hệ số <span className="highlight-text">0.9<var>D</var></span>.
                <br />
                - <strong>TCVN 2737:2023:</strong> Sử dụng hệ số độ tin cậy có lợi <span className="highlight-text">&gamma;<sub><var>f</var></sub> = 0.90</span>.
                <br />
                Mô hình này mô phỏng kịch bản cực đoan nhất: Công trình nhẹ hơn dự kiến thực tế, trong khi chịu lực bốc hoặc lực lật ngang lớn nhất.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Khí động học Tải gió */}
      {activeTab === 'wind_aerodynamics' && (
        <div className="chapter-content">
          <div className="grid-half">
            <CollapsibleSection defaultOpen={false} title="3.2.1. Dịch chuyển định chuẩn vận tốc gió">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                TCVN 2737:2023 dùng áp lực gió giật 3 giây ở cao độ 10 m trên địa hình chuẩn. Điều 10.2.2 quy đổi áp lực cơ sở chu kỳ 20 năm về chu kỳ 10 năm theo W<sub>3s,10</sub> = 0,852 W<sub>0</sub>.
              </p>
              <div className="app-box">
                <div className="app-box-title">
                  <TrendingUp size={16} />
                  <span>Ánh xạ phân loại địa hình TCVN &leftrightarrow; ASCE</span>
                </div>
                <div className="param-table-container" style={{ margin: '8px 0 0 0' }}>
                  <table className="param-table">
                    <thead>
                      <tr>
                        <th>Đặc trưng bề mặt địa hình</th>
                        <th>Dạng TCVN 2737:2023</th>
                        <th>Tương đương ASCE 7-10</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="highlight-text">Vùng trống trải, bờ biển thoáng, mặt hồ/sông lớn, vật cản &lt; 1.5m</td>
                        <td><span className="spec-badge">Dạng A</span></td>
                        <td><span className="spec-badge" style={{ borderColor: '#10b981', color: '#10b981' }}>Exposure D</span></td>
                      </tr>
                      <tr>
                        <td className="highlight-text">Vùng ngoại ô, làng mạc, vật cản thưa thớt &lt; 10m (Địa hình chuẩn)</td>
                        <td><span className="spec-badge">Dạng B</span></td>
                        <td><span className="spec-badge" style={{ borderColor: '#10b981', color: '#10b981' }}>Exposure C</span></td>
                      </tr>
                      <tr>
                        <td className="highlight-text">Vùng bị che chắn mạnh, trung tâm đô thị lớn, rừng rậm, vật cản &gt; 10m</td>
                        <td><span className="spec-badge">Dạng C</span></td>
                        <td><span className="spec-badge" style={{ borderColor: '#10b981', color: '#10b981' }}>Exposure B</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="3.2.2. Gió chính ULS γf = 2,1 theo TCVN 2737:2023">
              <p>Đọc theo thứ tự W₀ → áp lực quy đổi → áp lực tiêu chuẩn tại cao độ xét → áp lực thiết kế. Kiểm tra tên trường tải trong mô hình trước khi đưa hệ số vào tổ hợp để tránh nhân hai lần.</p>
              <p>Điều 10.1.6 quy định γ<sub>f</sub> = 2,1 cho gió chính khi áp lực tiêu chuẩn tính từ W<sub>3s,10</sub> theo Điều 10.2.2. Hệ số 1,0 trong Điều 10.1.6 áp dụng khi tính kích động xoáy cộng hưởng.</p>
              <p>Ở ví dụ PEB 30 m, dùng 1,25 cho gió chính làm giảm khoảng 45,9% lực bốc mái ròng của tổ hợp minh họa. Mức giảm phụ thuộc vào tỷ lệ giữa tĩnh tải giữ ổn định và gió hút.</p>
              <p>Kiểm tra trạng thái giới hạn sử dụng theo tổ hợp và điều kiện chuyển vị hoặc gia tốc tương ứng ở Phụ lục G.</p>
            </CollapsibleSection>
          </div>

          <IllustrationSet codes={['3-02']} />

          <div className="card" style={{ marginTop: '24px' }}>
            <h3 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={20} color="var(--accent-primary)" />
              <span>Hiệu ứng giật động lực học (Gust-Effect Factor)</span>
            </h3>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              Cả hai tiêu chuẩn đều thống nhất về mô tả xung lực động của gió lên bề mặt kết cấu thông qua hệ số hiệu ứng giật (<span className="highlight-text"><var>G</var><sub><var>f</var></sub></span> trong TCVN hoặc <span className="highlight-text"><var>G</var></span> trong ASCE):
            </p>
            <ul style={{ paddingLeft: '16px', margin: '12px 0', fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              <li>
                Đối với kết cấu được xem là <strong>"Cứng" (Rigid structures)</strong> có chu kỳ dao động riêng thứ nhất <span className="highlight-text"><var>T</var><sub>1</sub> &le; 1.0s</span>: Hằng số an toàn được lấy bằng <span className="highlight-text">0.85</span> cho cả hai tiêu chuẩn.
              </li>
              <li style={{ marginTop: '8px' }}>
                Đối với công trình <strong>"Mềm" (Flexible structures)</strong> có <span className="highlight-text"><var>T</var><sub>1</sub> &gt; 1.0s</span> (như nhà cao tầng, tháp thép): Phải tính toán chi tiết dựa trên các phương trình vi phân mô tả sự cộng hưởng cơ học và mật độ phổ năng lượng gió.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Tab 3: Tổ hợp TCVN 2737:2023 */}
      {activeTab === 'tcvn_combinations' && (
        <div className="chapter-content">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <CollapsibleSection defaultOpen={false} title="3.3.1. Phương trình tổ hợp cơ bản (ULS - Trạng thái giới hạn 1)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Xác suất xảy ra đồng thời của tất cả các hoạt tải cực đại cùng một thời điểm là rất bé. TCVN 2737:2023 định lượng sự không đồng thời này bằng hệ số tổ hợp <span className="highlight-text">&psi;</span>:
              </p>
              <div className="formula-card">
                <div className="formula-line">
                  <var>E</var><sub><var>d</var></sub> = &gamma;<sub><var>f</var>,<var>G</var></sub><var>G</var><sub><var>k</var></sub> + &sum;&thinsp;&psi;<sub><var>L</var>,<var>i</var></sub>(&gamma;<sub><var>f</var>,<var>Q</var><sub><var>L</var></sub></sub><var>Q</var><sub><var>L</var>,<var>i</var>,<var>k</var></sub>) + &sum;&thinsp;&psi;<sub><var>t</var>,<var>j</var></sub>(&gamma;<sub><var>f</var>,<var>Q</var><sub><var>t</var></sub></sub><var>Q</var><sub><var>t</var>,<var>j</var>,<var>k</var></sub>)
                </div>
                <div className="formula-desc">
                  Trong đó: <var>G</var><sub><var>k</var></sub> là tĩnh tải; <var>Q</var><sub><var>L</var>,<var>k</var></sub> và <var>Q</var><sub><var>t</var>,<var>k</var></sub> là hoạt tải dài hạn và ngắn hạn; &gamma;<sub><var>f</var></sub> là các hệ số độ tin cậy tương ứng.
                </div>
              </div>
              
              <div className="app-box" style={{ background: 'rgba(102,126,234,0.05)', borderColor: 'rgba(102,126,234,0.2)' }}>
                <div className="app-box-title" style={{ color: 'var(--accent-primary)' }}>
                  <CheckCircle size={16} />
                  <span>Quy tắc gán hệ số tổ hợp &psi;<sub><var>t</var></sub> (Ngắn hạn)</span>
                </div>
                <ul style={{ paddingLeft: '16px', margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  <li><strong>Hoạt tải ngắn hạn chủ đạo (Thứ 1):</strong> Nhân hệ số <span className="highlight-text">&psi;<sub><var>t</var>,1</sub> = 1.0</span> (Không giảm).</li>
                  <li><strong>Hoạt tải ngắn hạn thứ 2:</strong> Nhân hệ số <span className="highlight-text">&psi;<sub><var>t</var>,2</sub> = 0.9</span>.</li>
                  <li><strong>Các hoạt tải ngắn hạn thứ 3 trở đi:</strong> Nhân hệ số <span className="highlight-text">&psi;<sub><var>t</var>,3...</sub> = 0.7</span>.</li>
                </ul>
              </div>

              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, marginTop: '16px', color: 'var(--text-secondary)' }}>
                * Đối với tải trọng dài hạn: Cấu kiện chủ đạo dùng <span className="highlight-text">&psi;<sub><var>L</var>,1</sub> = 1.0</span>, các thành phần tiếp theo dùng <span className="highlight-text">&psi;<sub><var>L</var>,2...</sub> = 0.95</span>.
              </p>
            </CollapsibleSection>

            <CollapsibleSection title="3.3.2. Phương trình tổ hợp đặc biệt (Accidental Combinations)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Khi xuất hiện tải trọng đặc biệt <span className="highlight-text"><var>A</var><sub><var>d</var></sub></span> (như động đất, nổ, cháy, hoặc va chạm cầu trục), khả năng xuất hiện đồng thời với các hoạt tải cực đại khác là cực kỳ thấp. Phương trình được thiết lập:
              </p>
              <div className="formula-card" style={{ borderLeftColor: '#f59e0b' }}>
                <div className="formula-line">
                  <var>E</var><sub><var>d</var></sub> = &gamma;<sub><var>f</var>,<var>G</var></sub><var>G</var><sub><var>k</var></sub> + <var>A</var><sub><var>d</var></sub> + &sum;&thinsp;&psi;<sub><var>L</var>,<var>i</var></sub>(&gamma;<sub><var>f</var>,<var>Q</var><sub><var>L</var></sub></sub><var>Q</var><sub><var>L</var>,<var>i</var>,<var>k</var></sub>) + &sum;&thinsp;&psi;<sub><var>t</var>,<var>j</var></sub>(&gamma;<sub><var>f</var>,<var>Q</var><sub><var>t</var></sub></sub><var>Q</var><sub><var>t</var>,<var>j</var>,<var>k</var></sub>)
                </div>
                <div className="formula-desc">
                  Tải trọng đặc biệt <var>A</var><sub><var>d</var></sub> được đưa trực tiếp vào tổ hợp mà không giảm hệ số.
                </div>
              </div>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Hệ số tổ hợp ngắn hạn trong kịch bản này bị chiết giảm sâu sắc:
              </p>
              <ul style={{ paddingLeft: '16px', margin: '12px 0', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <li>Tải trọng ngắn hạn chủ đạo: <span className="highlight-text">&psi;<sub><var>t</var>,1</sub> = 0.5</span>.</li>
                <li>Các tải trọng ngắn hạn còn lại: <span className="highlight-text">&psi;<sub><var>t</var>,2</sub> = &psi;<sub><var>t</var>,3</sub> = 0.3</span>.</li>
              </ul>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                Sự cắt giảm này giúp tối ưu hóa chi phí đầu tư, tránh việc thiết kế kết cấu thép quá dư thừa khi tính toán chống chọi đồng thời nhiều thảm họa hiếm gặp.
              </p>
            </CollapsibleSection>
          </div>

          <IllustrationSet codes={['3-03']} />
          <IllustrationSet codes={['rev93-3-3-to-hop']} />
          <Phase2Research sections={['2']} />

          <div className="card" style={{ marginTop: '24px' }}>
            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={20} color="var(--accent-primary)" />
              <span>Ví dụ thực tiễn: Hoán vị tổ hợp bất lợi cho Cột khung Portal</span>
            </h3>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              Trong quá trình giải tích hệ khung Portal, phần mềm phải tự động quét qua bao nội lực (Envelope) của các phép hoán vị vai trò chủ đạo:
            </p>
            <div className="grid-half" style={{ marginTop: '16px' }}>
              <div style={{ background: 'var(--bg-card-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Kịch bản 1: Gió (<var>W</var>) làm chủ đạo</h4>
                <ul style={{ paddingLeft: '16px', margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>
                  <li>Tĩnh tải: <span className="highlight-text">1.05 &times; <var>G</var><sub><var>k</var></sub></span></li>
                  <li>Tải trọng Gió (TCVN 2737:2023): <span className="highlight-text">(2,1 &times; 1,0) &times; <var>W</var><sub><var>k</var></sub>  = 2,1 <var>W</var><sub><var>k</var></sub></span></li>
                  <li>Hoạt tải mái: <span className="highlight-text">(1.3 &times; 0.9) &times; <var>Q</var><sub><var>m&aacute;i</var>,<var>k</var></sub> = 1.17 <var>Q</var><sub><var>m&aacute;i</var>,<var>k</var></sub></span></li>
                </ul>
              </div>
              <div style={{ background: 'var(--bg-card-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Kịch bản 2: Hoạt tải mái (<var>Q</var><sub><var>t</var></sub>) làm chủ đạo</h4>
                <ul style={{ paddingLeft: '16px', margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>
                  <li>Tĩnh tải: <span className="highlight-text">1.05 &times; <var>G</var><sub><var>k</var></sub></span></li>
                  <li>Hoạt tải mái: <span className="highlight-text">(1.3 &times; 1.0) &times; <var>Q</var><sub><var>m&aacute;i</var>,<var>k</var></sub> = 1.3 <var>Q</var><sub><var>m&aacute;i</var>,<var>k</var></sub></span></li>
                  <li>Tải trọng Gió (TCVN 2737:2023): <span className="highlight-text">(2,1 &times; 0,9) &times; <var>W</var><sub><var>k</var></sub>  = 1,89 <var>W</var><sub><var>k</var></sub></span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Tổ hợp ASCE 7-10 (Mỹ) */}
      {activeTab === 'asce_combinations' && (
        <div className="chapter-content">
          <div className="grid-half">
            <CollapsibleSection defaultOpen={false} title="3.4.1. Phương pháp LRFD (Load & Resistance Factor Design)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                ASCE 7-10 tích hợp trực tiếp xác suất vào 7 phương trình tổ hợp cố định thay vì dùng hệ số chiết giảm linh hoạt:
              </p>
              <div className="param-table-container">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Mã LC</th>
                      <th>Phương trình tổ hợp LRFD</th>
                      <th>Mô tả & Ý nghĩa vật lý</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="highlight-text">LC1</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>1.4<var>D</var></span></td>
                      <td>Trường hợp tĩnh tải vượt định mức kiểm soát.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">LC2</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>1.2<var>D</var> + 1.6<var>L</var> + 0.5(<var>L</var><sub><var>r</var></sub> hoặc <var>S</var> hoặc <var>R</var>)</span></td>
                      <td>Hoạt tải sàn (<var>L</var>) là chủ đạo. Tải mái giảm còn 50%.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">LC3</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>1.2<var>D</var> + 1.6(<var>L</var><sub><var>r</var></sub> hoặc <var>S</var> hoặc <var>R</var>) + (<var>L</var> hoặc 0.5<var>W</var>)</span></td>
                      <td>Đảo ngược LC2, tải trọng mái đóng vai trò cực hạn 1.6.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">LC4</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>1.2<var>D</var> + 1.0<var>W</var> + <var>L</var> + 0.5(<var>L</var><sub><var>r</var></sub> hoặc <var>S</var> hoặc <var>R</var>)</span></td>
                      <td>Bão lớn cực hạn (1.0<var>W</var>). Hoạt tải sàn giảm còn 1.0.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">LC5</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>1.2<var>D</var> + 1.0<var>E</var> + <var>L</var> + 0.2<var>S</var></span></td>
                      <td>Tổ hợp động đất (<var>E</var>) tác dụng cực hạn.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">LC6</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>0.9<var>D</var> + 1.0<var>W</var></span></td>
                      <td>Khống chế gió bốc (Uplift) gây lật móng/nhổ neo chân cột.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">LC7</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>0.9<var>D</var> + 1.0<var>E</var></span></td>
                      <td>Khống chế lực cắt đáy động đất gây lật.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="3.4.2. Phương pháp ASD (Allowable Strength Design)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Duy trì tải trọng ở mức tiêu chuẩn (Service-level) và kiểm tra ứng suất cấu kiện trước cường độ danh định đã chia cho hệ số an toàn uốn/nén/cắt tổng thể <span className="highlight-text">&Omega;</span>:
              </p>
              <div className="param-table-container">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Mã ASD</th>
                      <th>Phương trình tổ hợp ASD</th>
                      <th>Cơ chế giảm quy đổi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="highlight-text">ASD1 / 2</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}><var>D</var>; <var>D</var> + <var>L</var></span></td>
                      <td>Tải tiêu chuẩn cơ bản.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">ASD3 / 4</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}><var>D</var> + <var>H</var>; <var>D</var> + 0.75<var>L</var> + 0.75<var>H</var></span></td>
                      <td><var>H</var> là tải trọng mái (<var>L</var><sub><var>r</var></sub>/<var>S</var>/<var>R</var>). Chiết giảm 25% tổng.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">ASD5</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}><var>D</var> + 0.6<var>W</var></span></td>
                      <td>Gió cực hạn <var>W</var> nhân 0.6 để đưa về gió sử dụng thường ngày.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">ASD6a</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}><var>D</var> + 0.75<var>L</var> + 0.75(0.6<var>W</var>) + 0.75<var>H</var></span></td>
                      <td>Hệ số 0.75 phản ánh xác suất co-occurrence của bão và hoạt tải.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">ASD6b</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}><var>D</var> + 0.75<var>L</var> + 0.75(0.7<var>E</var>) + 0.75<var>S</var></span></td>
                      <td>Quy đổi động đất cực hạn về ASD thông qua hệ số 0.7.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">ASD7</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>0.6<var>D</var> + 0.6<var>W</var></span></td>
                      <td>Đánh giá ổn định chống lật và bốc mái dưới dạng ASD.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">ASD8</td>
                      <td><span style={{ fontFamily: 'Cambria Math, Times New Roman, serif', fontSize: '1.05rem' }}>0.6<var>D</var> + 0.7<var>E</var></span></td>
                      <td>Đánh giá ổn định chống lật do động đất dạng ASD.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CollapsibleSection>
          </div>

          <IllustrationSet codes={['3-04']} />

          <div className="card" style={{ marginTop: '24px' }}>
            <h3 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={20} color="var(--accent-primary)" />
              <span>Sự hội tụ thiết kế trong AISC 360-10</span>
            </h3>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
              Một điểm cực kỳ tiến bộ trong tiêu chuẩn thép Mỹ là việc đồng bộ hóa toán học giữa hai triết lý: 
              Mối quan hệ <var>&phi;</var> &times; <var>&Omega;</var> = 1.5 được áp dụng đồng bộ cho hầu hết các trạng thái giới hạn uốn, cắt, kéo và nén của thép hình. Điều này triệt tiêu chênh lệch tiết diện đầu ra, bất kể kỹ sư chọn giải pháp LRFD hay ASD.
            </p>
          </div>
        </div>
      )}

      {/* Tab 5: Mô hình hóa & Giải tích FEA */}
      {activeTab === 'fea_modeling' && (
        <div className="chapter-content">
          <div className="grid-half">
            <CollapsibleSection defaultOpen={false} title="3.5.1. Phương pháp phân tích trực tiếp (Direct Analysis Method - DAM)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                AISC 360-10 quy định phương pháp <span className="highlight-text">Direct Analysis Method (DAM)</span> tại Chương C nhằm giải quyết bài toán mất ổn định mà không cần tính toán hệ số chiều dài tính toán <span className="highlight-text"><var>K</var>-factor</span> phức tạp. DAM áp đặt hai điều kiện giải tích trong phần mềm:
              </p>
              <ul style={{ paddingLeft: '16px', margin: '12px 0', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <li style={{ marginBottom: '12px' }}>
                  <span className="highlight-text">Tải trọng giả định (Notional Loads - <var>N</var><sub><var>i</var></sub>):</span> Mô phỏng độ lệch tâm hình học thực tế khi dựng khung thép ngoài công trường (out-of-plumbness). Áp dụng lực ngang tập trung giả lập <span className="highlight-text"><var>N</var><sub><var>i</var></sub> = 0.002 <var>Y</var><sub><var>i</var></sub></span> tại mỗi tầng (với <var>Y</var><sub><var>i</var></sub> là tổng tải trọng trọng trường LRFD tác dụng lên tầng đó).
                </li>
                <li style={{ marginBottom: '12px' }}>
                  <span className="highlight-text">Chiết giảm độ cứng (Stiffness Reduction):</span> Xét đến ảnh hưởng của ứng suất dư (residual stresses) do quá trình cán nóng hoặc hàn nhiệt. Độ cứng ngang đóng góp của cấu kiện bị giảm: <span className="highlight-text"><var>EA</var><sub><var>calc</var></sub> = 0.8<var>EA</var></span> và <span className="highlight-text"><var>EI</var><sub><var>calc</var></sub> = 0.8 &tau;<sub><var>b</var></sub><var>EI</var></span>.
                </li>
              </ul>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                Hệ số uốn phi tuyến &tau;<sub><var>b</var></sub> sẽ tiếp tục suy giảm khi lực nén dọc trục trong thanh thép vượt quá mức giới hạn chảy dẻo quy định.
              </p>
            </CollapsibleSection>

            <CollapsibleSection title="3.5.2. Kỹ thuật lập tổ hợp tùy chỉnh (Custom Combination Method)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Khi gán tải trọng Việt Nam (TCVN 2737:2023) vào mô hình tính toán thép theo AISC 360, kỹ sư dễ gặp lỗi <span className="highlight-text">nhân đôi hệ số an toàn</span> nếu sử dụng trình sinh tổ hợp tự động của phần mềm Mỹ (ETABS / SAP2000).
              </p>
              <div className="app-box" style={{ marginTop: '12px' }}>
                <div className="app-box-title">
                  <CheckCircle size={16} />
                  <span>Quy trình thiết lập thực hành tối ưu</span>
                </div>
                <ol style={{ paddingLeft: '16px', margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  <li style={{ marginBottom: '8px' }}>Khai báo toàn bộ tải trọng (Dead, Live, Wind) vào phần mềm dưới dạng lực Tiêu chuẩn (Nominal Loads) chưa nhân bất kỳ hệ số &gamma;<sub><var>f</var></sub> nào của TCVN.</li>
                  <li style={{ marginBottom: '8px' }}>Tắt tính năng tự động tạo tổ hợp tải trọng của phần mềm.</li>
                  <li style={{ marginBottom: '8px' }}>Tự định nghĩa các tổ hợp tùy chỉnh theo công thức TCVN. Ví dụ, tổ hợp ULS với gió chủ đạo:
                    <div style={{ fontFamily: 'var(--font-mono)', padding: '8px 14px', background: 'var(--overlay-light)', margin: '8px 0', borderRadius: '6px', color: 'var(--text-primary)', border: '1px solid var(--border-glass)', fontWeight: 600 }}>
                      COMB_ULS_WindMax = 1.05 &times; Dead + 2.1 &times; Wind + 1.08 &times; Live
                    </div>
                    (Với γ_f gió chính = 2,1 theo TCVN 2737:2023; 1.08 = 1.2 &times; 0.9 là hệ số tổ hợp hoạt tải đi kèm)
                  </li>
                  <li>Chạy bộ kiểm tra thép AISC 360-10 LRFD Design, phần mềm sẽ đối chiếu nội lực ULS tùy chỉnh này trực tiếp với cường độ kháng tiết diện &phi;<var>R</var><sub><var>n</var></sub>.</li>
                </ol>
              </div>
            </CollapsibleSection>
          </div>
          <IllustrationSet codes={['3-05']} />

        </div>
      )}

      {/* Tab 6: Hoạt tải & Giảm tải Xác suất */}
      {activeTab === 'live_load_reduction' && (
        <div className="chapter-content">
          <div className="grid-half">
            <CollapsibleSection defaultOpen={false} title="3.6.1. Giá trị tiêu chuẩn hoạt tải sử dụng (Bảng 4 – TCVN 2737:2023)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Hoạt tải được phân nhóm theo <span className="highlight-text">mục đích công năng</span> của không gian sử dụng. Các khu vực có lưu thông người liên tục hoặc là nút sơ tán khi sự cố phải chịu tải trọng thiết kế cao hơn nhằm đảm bảo an toàn sinh mạng:
              </p>
              <div className="param-table-container">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Khu vực / Công năng</th>
                      <th>p<sub>n</sub> (kN/m²)</th>
                      <th>Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="highlight-text">Nhà ở, buồng ngủ, bếp</td>
                      <td><span className="spec-badge">1.5</span></td>
                      <td>Khu vực A – hoạt động dân sinh thông thường.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Văn phòng, hành lang phụ</td>
                      <td><span className="spec-badge">2.0</span></td>
                      <td>Khu vực B – làm việc ngồi cố định, lưu thông nhẹ.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Sảnh, hành lang chính, lối thoát</td>
                      <td><span className="spec-badge">3.0 – 4.0</span></td>
                      <td>Khu vực C – lưu thông liên tục, đông người.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Phòng hội thảo, triển lãm, rạp chiếu</td>
                      <td><span className="spec-badge">4.0 – 5.0</span></td>
                      <td>Khu vực D – tập trung đông người ngắn hạn.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Mái bằng không sử dụng</td>
                      <td><span className="spec-badge">0.75</span></td>
                      <td>Chỉ phục vụ bảo trì, không chịu tải trọng người thường xuyên.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Mái bằng có sử dụng (sân thượng)</td>
                      <td><span className="spec-badge">1.5</span></td>
                      <td>Tương đương hoạt tải nhà ở.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Bãi đỗ xe ô tô (hạng nhẹ)</td>
                      <td><span className="spec-badge">2.5</span></td>
                      <td>Khu vực F – xe con, xe tải nhẹ ≤ 30 kN.</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Bãi đỗ xe tải nặng</td>
                      <td><span className="spec-badge">5.0</span></td>
                      <td>Khu vực G – chịu tải bánh xe trục lớn.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="3.6.2. Hệ số độ tin cậy tĩnh tải γ_f theo loại vật liệu">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Tĩnh tải được tính toán theo công thức <span className="highlight-text">G<sub>d</sub> = γ<sub><var>f</var></sub> × V × γ<sub><var>vl</var></sub></span>, trong đó <var>V</var> là thể tích hình học và γ<sub><var>vl</var></sub> là trọng lượng riêng vật liệu. Hệ số độ tin cậy phụ thuộc vào mức độ kiểm soát chất lượng sản xuất:
              </p>
              <div className="formula-card">
                <div className="formula-line">
                  G<sub><var>d</var></sub> = γ<sub><var>f</var></sub> × <var>V</var> × γ<sub><var>vl</var></sub>
                </div>
                <div className="formula-desc">
                  γ<sub><var>f</var></sub> = 1.05 (thép) | 1.15 (BTCT) | 1.20 (BT nhẹ) | 1.30 (vữa thi công)
                </div>
              </div>
              <div className="app-box">
                <div className="app-box-title">
                  <CheckCircle size={16} />
                  <span>Lưu ý thực hành trên ETABS / SAP2000</span>
                </div>
                <ul style={{ paddingLeft: '16px', margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  <li>Trọng lượng bản thân kết cấu thường được phần mềm tự động tính và nhân hệ số 1.05 (thép) hoặc 1.15 (BTCT) khi thiết lập tổ hợp.</li>
                  <li>Tĩnh tải hoàn thiện (SDL – Superimposed Dead Load) như gạch lát, trần thạch cao, thiết bị cơ điện cần khai báo riêng và gán γ<sub><var>f</var></sub> = 1.20–1.30 tùy vật liệu.</li>
                  <li>Khi tĩnh tải đóng vai trò <strong>có lợi</strong> (chống lật, chống bốc mái): dùng γ<sub><var>f</var></sub> = <strong>0.90</strong>.</li>
                </ul>
              </div>
            </CollapsibleSection>
          </div>

          <IllustrationSet codes={['3-06']} />

          <div className="card" style={{ marginTop: '24px' }}>
            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={20} color="var(--accent-primary)" />
              <span>Thuật toán Giảm Hoạt tải theo Xác suất (TCVN 2737:2023)</span>
            </h3>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              Đây là <span className="highlight-text">bước tiến cách mạng</span> của TCVN 2737:2023 so với phiên bản cũ: việc minh định cơ sở toán học xác suất cho phép giảm hoạt tải một cách có kiểm soát, tránh thiết kế quá dư thừa khi tổng hợp tải từ nhiều diện tích sàn hoặc nhiều tầng.
            </p>
            <div className="grid-half" style={{ marginTop: '16px' }}>
              <div style={{ background: 'var(--bg-card-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '12px' }}>Giảm tải theo Diện tích truyền tải (ψ<sub>A</sub>)</h4>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  Khi dầm chịu tải từ diện tích mặt sàn lớn A<sub>t</sub>, xác suất đồng thời đạt cực đại trên toàn bộ diện tích giảm dần theo:
                </p>
                <div className="formula-card" style={{ margin: '8px 0' }}>
                  <div className="formula-line" style={{ fontSize: '1rem' }}>
                    ψ<sub>A</sub> = 0.4 + 1/√(<var>A</var><sub>t</sub>)
                  </div>
                  <div className="formula-desc">Khu vực A, B (nhà ở, văn phòng): kích hoạt khi A<sub>t</sub> &gt; A<sub>0</sub></div>
                </div>
                <div className="formula-card" style={{ margin: '8px 0' }}>
                  <div className="formula-line" style={{ fontSize: '1rem' }}>
                    ψ<sub>A</sub> = 0.5 + 1/√(<var>A</var><sub>t</sub>)
                  </div>
                  <div className="formula-desc">Khu vực C, D (hội trường, lớp học): ngưỡng kích hoạt cao hơn do rủi ro tập trung người cao.</div>
                </div>
              </div>
              <div style={{ background: 'var(--bg-card-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '12px' }}>Giảm tải theo Số tầng (ψ<sub>n</sub>)</h4>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  Cột và móng chịu tải từ nhiều tầng — xác suất toàn bộ các tầng cùng đạt cực đại hoạt tải đồng thời giảm theo số tầng chịu tải:
                </p>
                <div className="formula-card" style={{ margin: '8px 0' }}>
                  <div className="formula-line" style={{ fontSize: '1rem' }}>
                    ψ<sub><var>n</var></sub> = (0.4 + 4/√<var>n</var>)
                  </div>
                  <div className="formula-desc">Khu vực A, B: giảm dần khi số tầng n tăng. Tối thiểu ψ<sub>n</sub> ≥ 0.6.</div>
                </div>
                <div className="formula-card" style={{ margin: '8px 0' }}>
                  <div className="formula-line" style={{ fontSize: '1rem' }}>
                    ψ<sub><var>n</var></sub> = (0.5 + 5/√<var>n</var>)
                  </div>
                  <div className="formula-desc">Khu vực C, D: hệ số giảm thấp hơn do tính nguy hiểm cao hơn.</div>
                </div>
                <div className="app-box" style={{ marginTop: '12px' }}>
                  <div className="app-box-title">
                    <CheckCircle size={16} />
                    <span>Ứng dụng thực tế</span>
                  </div>
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.6, margin: 0, color: 'var(--text-secondary)' }}>
                    Trong ETABS, khai báo hệ số giảm tải tại mục <strong>Live Load Reduction</strong> theo AT và số tầng. Đây là lý do tại sao tiết diện cột tầng hầm trong các tòa tháp thực tế thường nhỏ hơn nhiều so với tính toán cộng dồn tĩnh học thuần túy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 7: Động đất TCVN 9386:2025 */}
      {activeTab === 'earthquake_tcvn' && (
        <div className="chapter-content">
          <div className="grid-half">
            <CollapsibleSection defaultOpen={false} title="3.7.1. Hệ sinh thái Tiêu chuẩn 2025">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Phiên bản <span className="highlight-text">TCVN 9386:2025</span> vận hành như một tâm điểm liên kết với nhiều quy chuẩn, tiêu chuẩn khác để đồng bộ dữ liệu:
              </p>
              <ul style={{ paddingLeft: '16px', margin: '12px 0', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <li style={{ marginBottom: '8px' }}><strong>QCVN 02:2022/BXD:</strong> Cung cấp đỉnh gia tốc nền <var>a</var><sub><var>gR</var></sub>. Tách dữ liệu tự nhiên khỏi tiêu chuẩn.</li>
                <li style={{ marginBottom: '8px' }}><strong>QCVN 03:2022/BXD:</strong> Cơ sở phân cấp hậu quả để định hình hệ số tầm quan trọng &gamma;<sub><var>I</var></sub>.</li>
                <li style={{ marginBottom: '8px' }}><strong>TCVN 2737:2023:</strong> Cung cấp hệ số tổ hợp &psi;<sub><var>E</var>,<var>i</var></sub> để xác định khối lượng tham gia dao động.</li>
                <li><strong>TCVN 5574:2018 / 5575:2024:</strong> Vật liệu mới. Cập nhật mác thép (CB-400V, CB-500V) đáp ứng năng lực chảy dẻo khắt khe.</li>
              </ul>
              
              <div className="alert-yellow" style={{ marginTop: '16px' }}>
                <div className="alert-yellow-title">
                  <ShieldAlert size={18} />
                  <span>Cấp hậu quả & Hệ số tầm quan trọng &gamma;<sub><var>I</var></sub></span>
                </div>
                <div className="param-table-container">
                  <table className="param-table" style={{ fontSize: 'var(--font-detail)' }}>
                    <thead>
                      <tr>
                        <th>Cấp</th>
                        <th>Loại Công trình</th>
                        <th>&gamma;<sub><var>I</var></sub></th>
                        <th>Tác động</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="highlight-text">C1</td>
                        <td>Công trình tạm, nông nghiệp</td>
                        <td><span className="spec-badge">0.8</span></td>
                        <td>Giảm 20% lực, rủi ro sinh mạng cực thấp</td>
                      </tr>
                      <tr>
                        <td className="highlight-text">C2</td>
                        <td>Chung cư, nhà xưởng phổ biến</td>
                        <td><span className="spec-badge">1.0</span></td>
                        <td>Mức cơ sở (chu kỳ 475 năm)</td>
                      </tr>
                      <tr>
                        <td className="highlight-text">C3-a</td>
                        <td>Trường học, bệnh viện, TTTM</td>
                        <td><span className="spec-badge">1.2</span></td>
                        <td>Khuếch đại 20% (Khu vực tập trung đông người)</td>
                      </tr>
                      <tr>
                        <td className="highlight-text">C3-b</td>
                        <td>Cứu nạn, trạm phát điện cốt lõi</td>
                        <td><span className="spec-badge">1.4</span></td>
                        <td>Yêu cầu đứng vững sau thảm họa</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="3.7.2. Động lực học nền đất & Khai báo ETABS">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Rung chấn bị ảnh hưởng cực lớn bởi đặc điểm nền đất. Nền đất rời xốp sẽ khuếch đại biên độ sóng nghiêm trọng.
              </p>
              <div className="param-table-container">
                <table className="param-table" style={{ fontSize: 'var(--font-detail)' }}>
                  <thead>
                    <tr>
                      <th>Loại Nền</th>
                      <th>Đặc tính (<var>V</var><sub><var>s</var>,30</sub>)</th>
                      <th>Hệ số nền <var>S</var></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="highlight-text">Loại A</td>
                      <td>Đá cứng (&gt; 800 m/s)</td>
                      <td><span className="spec-badge">1.0</span> (Ổn định, không khuếch đại)</td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Loại B/C</td>
                      <td>Chặt trung bình (180 - 800 m/s)</td>
                      <td><span className="spec-badge">1.2 - 1.5</span></td>
                    </tr>
                    <tr>
                      <td className="highlight-text">Loại D</td>
                      <td>Đất rời xốp, sét yếu (&le; 180 m/s)</td>
                      <td><span className="spec-badge">1.35 - 1.8</span> (Khuếch đại nghiêm trọng)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="app-box" style={{ marginTop: '16px' }}>
                <div className="app-box-title">
                  <Layers size={16} />
                  <span>Chiến lược Khai báo ETABS (Bản 2025)</span>
                </div>
                <ul style={{ paddingLeft: '16px', margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  <li style={{ marginBottom: '8px' }}><strong>Hàm phổ:</strong> Dùng <em>User-defined</em> để nhập S, T<sub>B</sub>, T<sub>C</sub>, T<sub>D</sub> (Ghi đè EC8).</li>
                  <li style={{ marginBottom: '8px' }}><strong>Gia tốc nền:</strong> Không nhập <var>a</var><sub><var>gR</var></sub> thô! Phải nhập <var>a</var><sub><var>g</var></sub> = &gamma;<sub><var>I</var></sub> &times; <var>a</var><sub><var>gR</var></sub>.</li>
                  <li style={{ marginBottom: '8px' }}><strong>Mass Source:</strong> Dùng hệ số &psi;<sub><var>E</var>,<var>i</var></sub> từ TCVN 2737:2023.</li>
                  <li><strong>Scale Factor:</strong> Dùng biểu thức (<var>g</var> &times; <var>I</var>) / <var>q</var>.</li>
                </ul>
              </div>
            </CollapsibleSection>
          </div>

          <div className="grid-half" style={{ marginTop: '24px' }}>
            <CollapsibleSection title="3.7.3. Thiết kế theo Khả năng (Capacity Design)">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Không cố làm kết cấu "không thể gãy", mà buộc nó phải "gãy theo cách đã lập trình".
              </p>
              <ul style={{ paddingLeft: '16px', margin: '12px 0', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <li style={{ marginBottom: '8px' }}>
                  <strong>Cột khỏe - Dầm yếu:</strong> Ngăn chặn sập Tầng Mềm (Soft-story). Cường ép dầm nứt nẻ tạo khớp dẻo để tiêu tán năng lượng, giữ cho cột đứng vững.
                  <div className="formula-card" style={{ margin: '8px 0', borderLeftColor: '#f59e0b' }}>
                    <div className="formula-line">
                      &sum; <var>M</var><sub><var>Rc</var></sub> &ge; 1.3 &sum; <var>M</var><sub><var>Rb</var></sub>
                    </div>
                    <div className="formula-desc">
                      Hệ số 1.3 (Overstrength) bù trừ sự gia cứng biến dạng của thép dầm, đảm bảo cột "không bao giờ bị đánh bại".
                    </div>
                  </div>
                </li>
                <li>
                  <strong>Thiết kế Kháng Cắt (Ngăn phá hoại giòn):</strong>
                  Lực cắt thiết kế (<var>V</var><sub><var>Ed</var></sub>) KHÔNG được lấy từ ETABS. Phải dùng "Thuật toán nội suy ngược" giả định dầm đã đạt mô men chảy dẻo cực đại ở 2 đầu để tính.
                </li>
              </ul>
            </CollapsibleSection>

            <CollapsibleSection title="3.7.4. P-Delta & Chuyển vị lệch tầng">
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                Kiểm toán độ cứng không gian và an toàn vi mô:
              </p>
              <div className="formula-card">
                <div className="formula-line">
                  &theta; = (<var>P</var><sub><var>tot</var></sub> &times; <var>d</var><sub><var>r</var></sub>) / (<var>V</var><sub><var>tot</var></sub> &times; <var>h</var>)
                </div>
                <div className="formula-desc">
                  Bài toán P-Delta: &theta; &le; 0.1 (Bỏ qua), 0.1 &lt; &theta; &le; 0.2 (Nhân nội lực với 1 / (1 - &theta;)), &theta; &gt; 0.2 (Nguy hiểm, phải tăng tiết diện).
                </div>
              </div>
              <ul style={{ paddingLeft: '16px', margin: '12px 0', fontSize: '0.92rem', lineHeight: 1.6 }}>
                <li style={{ marginBottom: '8px' }}>
                  <strong>Chuyển vị lệch tầng:</strong> Bảo vệ vách kính/tường khỏi rơi vỡ. Tính bằng <var>d</var><sub><var>s</var></sub> = <var>d</var><sub><var>e</var></sub> &times; <var>q</var>. Thường khống chế biên độ siêu nhỏ (&le; 0.5%).
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <strong>Hóa lỏng nền (Liquefaction):</strong> Nền cát bão hòa mất ứng suất hữu hiệu khi rung lắc. Phải khoan nhồi sâu, đầm chặt để triệt tiêu rủi ro mất chân móng.
                </li>
                <li>
                  <strong>Vi mô cấu tạo:</strong> Vùng tới hạn đầu dầm/chân cột đai siêu dày (<var>s</var> &le; 100mm). Cốt đai xuyên nút bọc lõi. Tuyệt đối cấm nối thép bằng phương pháp buộc chồng, bắt buộc dùng Coupler cơ khí.
                </li>
              </ul>
            </CollapsibleSection>
          </div>
          <IllustrationSet codes={['3-07']} />

        </div>
      )}
    </div>
  );
}
