import { useReadingSection } from '../utils/useReadingSection';
import ChapterSections from '../components/ChapterSections';
import IllustrationSet from '../components/IllustrationSet';
import PageHeader from '../components/PageHeader';
import CollapsibleSection from '../components/CollapsibleSection';
import TechnicalFigure from '../components/TechnicalFigure';
import { Boxes, Wind, ShieldCheck, CheckCircle } from 'lucide-react';

const chapterSections = [
  ["materials", "5B.1. Vật liệu khối xây"],
  ["wind", "5B.2. Tường ngoài chịu gió"],
  ["detailing", "5B.3. Giằng, bổ trụ & độ bền lâu"],
];

export default function MasonryComponents() {
  const [activeTab, setActiveTab] = useReadingSection('materials', chapterSections.map(([id]) => id));

  return (
    <div>
      <PageHeader
        title="5B. Kết cấu Khối xây (TCVN 5573:2025)"
        breadcrumbText="5B. Kết cấu Khối xây"
        descriptionTitle="Thiết kế Khối xây Gạch AAC, Blốc nhẹ & Tường ngoài Chịu gió"
        descriptionIcon={Boxes}
        description={
          <>
            Tổng hợp quy định mới của <strong>TCVN 5573:2025</strong> (thay thế TCVN 5573:2011): phân loại gạch và blốc, vật liệu AAC không nung (TCVN 7959:2017) dùng vữa mạch mỏng (TCVN 9028:2011), kiểm tra tường ngoài chịu gió theo <strong>TCVN 2737:2023</strong> và giải pháp giằng, bổ trụ chống nứt đạt độ bền lâu 50–100 năm.
          </>
        }
      />

      <ChapterSections items={chapterSections} value={activeTab} onChange={setActiveTab} />

      {activeTab === 'materials' && (
        <div className="chapter-content">
          <CollapsibleSection title="Phạm vi cập nhật & Hệ vật liệu mới (TCVN 5573:2025)" icon={Boxes} defaultOpen={true}>
            <ul className="bullet-list reading-list">
              <li><strong>Phân biệt Gạch vs Blốc (Điều 3):</strong> Gạch có chiều cao &lt; 138 mm (cỡ nhỏ ≤ 88 mm, cỡ lớn 88–138 mm); Blốc có chiều cao &gt; 138 mm (cỡ nhỏ 138–488 mm, cỡ lớn ≥ 488 mm). Bổ sung khối xây nhiều lớp, liên kết mềm và mối nối âm-dương không chèn vữa mạch đứng.</li>
              <li><strong>Giới hạn tường không chịu lực:</strong> Tường chèn/tường treo chỉ áp dụng khi chiều cao tầng ≤ 6 m; nếu &gt; 6 m phải tính như tường tự chịu lực. Vùng động đất a<sub>gR</sub>·S &gt; 0,1g bắt buộc tuân thủ thêm TCVN 9386:2025.</li>
              <li><strong>Đồng bộ vật liệu không nung:</strong> Gạch/blốc AAC (TCVN 7959:2017), bê tông bọt CLC (TCVN 9029), vữa mạch mỏng 2–3 mm (TCVN 9028:2011). Lưu ý: tấm panel ALC có cốt thép thuộc phạm vi TCVN 12867:2020.</li>
            </ul>

            <h4 className="content-subtitle content-spacing">
              Bảng thông số gạch AAC (TCVN 7959:2017) &amp; Cường độ tính toán khối xây tham chiếu (TCVN 5573:2025)
            </h4>
            <div className="spec-table-container">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Cấp AAC (TCVN 7959)</th>
                    <th className="unit">Nén TB viên (MPa)</th>
                    <th>Khô (kg/m³)</th>
                    <th>Nén tính toán R (MPa)</th>
                    <th>Kéo uốn không giằng R<sub>tb,ng</sub></th>
                    <th>Kéo uốn có giằng R<sub>tb,g</sub></th>
                    <th>Đàn hồi α, k</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>B2</strong></td>
                    <td>≥ 2,5</td>
                    <td>D400 / D500</td>
                    <td className="numeric">0,60 – 0,80</td>
                    <td>0,08 MPa</td>
                    <td>0,12 MPa</td>
                    <td>α = 750; k = 2,25</td>
                  </tr>
                  <tr>
                    <td><strong>B3</strong> <em>(tường chèn phổ biến)</em></td>
                    <td>≥ 3,5</td>
                    <td>D500 / D600</td>
                    <td><strong>1,00 – 1,10</strong></td>
                    <td><strong>0,08 – 0,12 MPa</strong></td>
                    <td><strong>0,16 MPa</strong></td>
                    <td>α = 750; k = 2,25</td>
                  </tr>
                  <tr>
                    <td><strong>B4</strong> <em>(tường bao / chịu lực nhẹ)</em></td>
                    <td>≥ 5,0</td>
                    <td>D600 – D800</td>
                    <td><strong>1,30 – 1,50</strong></td>
                    <td><strong>0,08 – 0,12 MPa</strong></td>
                    <td><strong>0,20 MPa</strong></td>
                    <td>α = 750; k = 2,25</td>
                  </tr>
                  <tr>
                    <td><strong>B6</strong></td>
                    <td>≥ 7,5</td>
                    <td>D700 – D900</td>
                    <td className="numeric">1,90 – 2,00</td>
                    <td>0,10 – 0,12 MPa</td>
                    <td>0,25 MPa</td>
                    <td>α = 750; k = 2,25</td>
                  </tr>
                  <tr>
                    <td><strong>B8</strong></td>
                    <td>≥ 10,0</td>
                    <td>D800 – D1000</td>
                    <td className="numeric">2,30 – 2,50</td>
                    <td>0,12 MPa</td>
                    <td>0,30 MPa</td>
                    <td>α = 750; k = 2,25</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="formula-card content-spacing">
              <div className="formula-line">E<sub>0</sub> = α · R<sub>u</sub> = α · k · R</div>
              <div className="formula-units">Giá trị R áp dụng cho blốc AAC cao 200–300 mm xây vữa mạch mỏng ≥ M5–M7,5; blốc CLC nhân giảm 0,9. Cần kiểm chứng thí nghiệm bám dính khi dùng R<sub>tb,ng</sub> &gt; 0,08 MPa.</div>
            </div>
            <IllustrationSet codes={['5B-01']} />

          </CollapsibleSection>
        </div>
      )}

      {activeTab === 'wind' && (
        <div className="chapter-content">
          <CollapsibleSection title="Quy trình 4 bước tính Tường ngoài Chịu gió (TCVN 2737:2023 & TCVN 5573:2025)" icon={Wind} defaultOpen={true}>
            <div className="formula-card">
              <div className="formula-line">1. Tải gió: W<sub>k</sub> = W<sub>3s,10</sub> · k(z<sub>e</sub>) · c<sub>net</sub> · G<sub>f</sub> ; &nbsp; W<sub>tt</sub> = 2,1 · γ<sub>n</sub> · W<sub>k</sub></div>
              <div className="formula-line space-before-small">2. Độ mảnh giới hạn (Bảng 28–30): H / h ≤ k<sub>đc</sub> · [β]</div>
              <div className="formula-line space-before-small">3. Uốn 2 phương: σ<sub>t,đứng</sub> = M<sub>đứng</sub>/W − 0,9·N<sub>mid</sub>/(b·h) ≤ R<sub>tb,ng</sub></div>
              <div className="formula-line">Theo phương ngang: σ<sub>t,ngang</sub> = M<sub>ngang</sub>/W ≤ R<sub>tb,g</sub></div>
              <div className="formula-units">4. Kiểm tra phản lực nhổ/cắt tại gối tựa pát thép &amp; tắc kê neo vào khung BTCT.</div>
            </div>

            <IllustrationSet codes={['5B-02']} />

            <div className="card worked-example">
              <h4 className="worked-example-title">
                <CheckCircle size={16} /> Ví dụ kiểm chứng — Ô tường AAC tầng 25 (z = 82 m, Vùng gió II, Địa hình C)
              </h4>
              <p className="content-intro">
                Ô tường L = 6,0 m, H = 3,0 m, gạch AAC B3-D500 dày t = 200 mm (γ = 7,0 kN/m³, W = 0,006667 m³/m), tải gió giả định W<sub>tt</sub> = 2,652 kN/m² (c<sub>e</sub> = −1,2, c<sub>i</sub> = +0,2, G<sub>f</sub> = 0,85), ngưỡng bảo thủ R<sub>tb,ng</sub> = 0,080 MPa:
              </p>
              <div className="spec-table-container">
                <table className="spec-table">
                  <thead>
                    <tr>
                      <th>Phương án</th>
                      <th>M<sub>đứng</sub> (kN·m/m)</th>
                      <th className="unit">Chiều cao ô (m)</th>
                      <th>Nén có lợi giữa ô (MPa)</th>
                      <th className="unit">Kéo đứng (MPa)</th>
                      <th>D/C đứng</th>
                      <th>Kết luận (Rev.01)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>PA A:</strong> Không bổ trụ, không giằng</td>
                      <td className="numeric">2,984</td>
                      <td className="numeric">3,0</td>
                      <td className="numeric">0,00945</td>
                      <td className="numeric">0,43815</td>
                      <td className="numeric">5,48</td>
                      <td><strong>KHÔNG ĐẠT</strong></td>
                    </tr>
                    <tr>
                      <td><strong>PA B:</strong> 01 bổ trụ giữa nhịp</td>
                      <td className="numeric">1,074</td>
                      <td className="numeric">3,0</td>
                      <td className="numeric">0,00945</td>
                      <td className="numeric">0,15165</td>
                      <td className="numeric">1,90</td>
                      <td><strong>KHÔNG ĐẠT</strong></td>
                    </tr>
                    <tr>
                      <td><strong>PA C:</strong> 01 bổ trụ + 01 giằng ngang</td>
                      <td className="numeric">0,591</td>
                      <td className="numeric">1,5</td>
                      <td className="numeric">0,004725</td>
                      <td className="numeric">0,083925</td>
                      <td><strong>1,05</strong></td>
                      <td><strong>KHÔNG ĐẠT</strong> (nếu R<sub>tb,ng</sub> = 0,080)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="content-detail space-before-small">
                <em>Ghi chú kiểm chứng Rev.01:</em> Khi giằng ngang đỡ riêng từng ô cao 1,5 m, lực nén có lợi tại giữa ô chỉ còn một nửa (0,004725 MPa) nên D/C = 1,05 (chưa đạt). Cần giảm nhịp bổ trụ, tăng chiều dày tường, gia cường mạch vữa hoặc thí nghiệm chứng minh bám dính keo mạch mỏng cao hơn.
              </p>
            </div>
          </CollapsibleSection>
        </div>
      )}

      {activeTab === 'detailing' && (
        <div className="chapter-content">
          <CollapsibleSection title="Cấu tạo Giằng/Bổ trụ chống nứt & Yêu cầu Độ bền lâu 50–100 năm" icon={ShieldCheck} defaultOpen={true}>
            <ul className="bullet-list reading-list">
              <li><strong>Bổ trụ và giằng BTCT phân ô:</strong> Không để tường vượt cao 6 m hoặc dài 12 m mà không bổ trụ; khoảng cách bổ trụ tối đa ≤ 30 lần chiều dày tường (tường 100 mm ≤ 3,0 m; 150 mm ≤ 4,5 m; 200 mm ≤ 6,0 m) và thu hẹp thêm theo kiểm toán gió.</li>
              <li><strong>Liên kết mềm &amp; Khe biến dạng đỉnh tường:</strong> Neo tường vào cột bằng pát thép mạ kẽm hoặc thép râu mềm bước ≤ 600 mm theo chiều cao (không khóa cứng chuyển vị trong mặt phẳng); đỉnh tường sát đáy dầm/sàn chừa khe 15–25 mm chèn keo bọt PU đàn hồi hoặc bông khoáng.</li>
              <li><strong>Khe co ngót &amp; Chống thấm:</strong> Bố trí khe co ngót đứng mỗi 6–8 m (cách góc nhà 250–500 mm); xây vữa mạch mỏng 2–3 mm, lệch mạch đứng ≥ 25% chiều dài viên; dán lưới sợi thủy tinh/thép mạ kẽm trùm 70–100 mm tại vị trí tiếp giáp vật liệu khác nhau.</li>
              <li><strong>Yêu cầu Độ bền lâu 50–100 năm (đồng bộ QCVN 03:2022/BXD Mức 3–4):</strong> Vữa xây tường ngoài tối thiểu mác <strong>M7,5</strong> (TCVN 12251:2020); pát thép và lưới thép trong tường nhiều lớp dùng thép không gỉ, mạ kẽm đủ chiều dày bảo vệ hoặc composite FRP; khe biến dạng ngang lớp vỏ ngoài có gờ chắn nước nhô tối thiểu 50 mm.</li>
            </ul>
            <TechnicalFigure
              filename="fig_aac_wall_restraint_detail.png"
              width={620}
              height={338}
              alt="Chi tiết tường chèn AAC với bổ trụ, giằng ngang, neo mềm và khe biến dạng dưới dầm"
            >
              Cấu tạo tường chèn bê tông khí chưng áp (AAC) tại vị trí bổ trụ, giằng và khe biến dạng. Nguồn ảnh gốc giáo trình Rev.02, chuyên đề 05.
            </TechnicalFigure>
            <IllustrationSet codes={['5B-03']} />

          </CollapsibleSection>
        </div>
      )}
    </div>
  );
}
