import { useReadingSection } from '../utils/useReadingSection';
import ChapterSections from '../components/ChapterSections';
import Phase2Research from '../components/Phase2Research';
import IllustrationSet from '../components/IllustrationSet';
import PageHeader from '../components/PageHeader';
import CollapsibleSection from '../components/CollapsibleSection';
import { GradingDiagram } from '../components/TechnicalDiagrams';
import { Scale, ShieldCheck, Layers, BookOpen } from 'lucide-react';

const chapterSections = [
  ["legal", "0.1. Văn bản pháp lý"],
  ["grading", "0.2. Phân cấp công trình"],
  ["standards", "0.3. Phiên bản tiêu chuẩn"],
];

export default function LegalStandards() {
  const [activeTab, setActiveTab] = useReadingSection('legal', chapterSections.map(([id]) => id));

  return (
    <div>
      <PageHeader
        title="0. Pháp lý & Quy chuẩn Kỹ thuật (2022–2026)"
        breadcrumbText="0. Pháp lý & Quy chuẩn"
        descriptionTitle="Khung Pháp lý, Phân cấp Công trình & Bảng Chốt Tiêu chuẩn Kết cấu"
        descriptionIcon={Scale}
        description={
          <>
            Tổng hợp trật tự văn bản pháp lý hiện hành (Luật Xây dựng 135/2025/QH15, Nghị định 217/2026/NĐ-CP, Thông tư 34/2026/TT-BXD), phân biệt bắt buộc giữa hai hệ thống phân cấp công trình và bảng chốt phiên bản tiêu chuẩn thiết kế kết cấu Việt Nam giai đoạn 2023–2026.
          </>
        }
      />

      <ChapterSections items={chapterSections} value={activeTab} onChange={setActiveTab} />

      {activeTab === 'legal' && (
        <div className="chapter-content">
          <CollapsibleSection title="Trật tự Văn bản Pháp lý Xây dựng Hiện hành (Hiệu lực 2025–2026)" icon={Scale} defaultOpen={true}>
            <div className="spec-table-container">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Cấp văn bản</th>
                    <th>Mã hiệu / Số hiệu</th>
                    <th>Phạm vi điều chỉnh chính</th>
                    <th>Văn bản cũ bị thay thế</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Luật</strong></td>
                    <td><strong>Luật Xây dựng 135/2025/QH15</strong></td>
                    <td>Luật khung quản lý hoạt động đầu tư xây dựng, thẩm định, cấp phép và trách nhiệm hành nghề.</td>
                    <td>Luật XD 50/2014 &amp; 62/2020</td>
                  </tr>
                  <tr>
                    <td><strong>Nghị định</strong></td>
                    <td><strong>Nghị định 217/2026/NĐ-CP</strong><br /><small>(hiệu lực 01/07/2026)</small></td>
                    <td>Quản lý hoạt động xây dựng, quy trình lập/thẩm định/thẩm tra thiết kế (Điều 41, Mẫu số 02 &amp; Mẫu số 12 Phụ lục I).</td>
                    <td>NĐ 175/2024/NĐ-CP</td>
                  </tr>
                  <tr>
                    <td><strong>Thông tư</strong></td>
                    <td><strong>Thông tư 34/2026/TT-BXD</strong><br /><small>(hiệu lực 01/07/2026)</small></td>
                    <td>Phân cấp công trình xây dựng phục vụ quản lý hoạt động đầu tư xây dựng (Phụ lục I &amp; Bảng 2 Phụ lục II).</td>
                    <td>TT 06/2021/TT-BXD &amp; TT 02/2025/TT-BXD</td>
                  </tr>
                  <tr>
                    <td><strong>Quy chuẩn</strong></td>
                    <td><strong>QCVN 03:2022/BXD</strong></td>
                    <td>Phân cấp hậu quả (C1, C2, C3), Thời hạn sử dụng thiết kế (Mức 1–4) và Phân loại kỹ thuật về cháy.</td>
                    <td>QCVN 03:2012/BXD</td>
                  </tr>
                  <tr>
                    <td><strong>Quy chuẩn</strong></td>
                    <td><strong>QCVN 02:2022/BXD</strong></td>
                    <td>Số liệu điều kiện tự nhiên dùng trong xây dựng (vùng áp lực gió W₀, gia tốc nền động đất a_gR, khí hậu).</td>
                    <td>QCVN 02:2009/BXD</td>
                  </tr>
                  <tr>
                    <td><strong>Quy chuẩn</strong></td>
                    <td><strong>QCVN 06:2022/BXD + SĐ 1:2023</strong></td>
                    <td>An toàn cháy cho nhà và công trình (bậc chịu lửa I–V, giới hạn chịu lửa REI, lối thoát nạn).</td>
                    <td>QCVN 06:2021/BXD</td>
                  </tr>
                  <tr>
                    <td><strong>Quy chuẩn</strong></td>
                    <td><strong>QCVN 18:2021/BXD</strong></td>
                    <td>An toàn trong thi công xây dựng (giàn giáo Mục 2.2, chống đỡ tạm Mục 2.3, cần trục tháp Mục 2.4, hố đào sâu Mục 2.8).</td>
                    <td>QCVN 18:2014/BXD</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CollapsibleSection>
          <IllustrationSet codes={['0-01']} />

        </div>
      )}

      {activeTab === 'grading' && (
        <div className="chapter-content">
          <CollapsibleSection title="1. Phân cấp Quản lý Hoạt động Xây dựng (TT 34/2026/TT-BXD — Bảng 2 Phụ lục II)" icon={Layers} defaultOpen={true}>
            <p className="content-intro">
              Dùng để xác định thẩm quyền thẩm định, hạng chứng chỉ hành nghề và quy trình nghiệm thu cho Nhà &amp; Kết cấu dạng nhà:
            </p>
            <div className="spec-table-container">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Tiêu chí quy mô</th>
                    <th>Đặc biệt</th>
                    <th>Cấp I</th>
                    <th>Cấp II</th>
                    <th>Cấp III</th>
                    <th>Cấp IV</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Chiều cao H (m)</strong></td>
                    <td>&gt; H* (150m / 200m)</td>
                    <td>&gt; 75 ÷ H*</td>
                    <td>&gt; 28 ÷ 75</td>
                    <td>&gt; 6 ÷ 28</td>
                    <td>≤ 6</td>
                  </tr>
                  <tr>
                    <td><strong>Số tầng cao</strong></td>
                    <td>&gt; 50 tầng</td>
                    <td>25 ÷ 50 tầng</td>
                    <td>8 ÷ 24 tầng</td>
                    <td>2 ÷ 7 tầng</td>
                    <td>1 tầng</td>
                  </tr>
                  <tr>
                    <td><strong>Tổng diện tích sàn GFA (nghìn m²)</strong></td>
                    <td>—</td>
                    <td>&gt; 30</td>
                    <td>&gt; 10 ÷ 30</td>
                    <td>1 ÷ 10</td>
                    <td>&lt; 1</td>
                  </tr>
                  <tr>
                    <td><strong>Nhịp kết cấu lớn nhất (m)</strong></td>
                    <td>&gt; 200</td>
                    <td>100 ÷ 200</td>
                    <td>50 ÷ &lt; 100</td>
                    <td>15 ÷ &lt; 50</td>
                    <td>&lt; 15</td>
                  </tr>
                  <tr>
                    <td><strong>Độ sâu ngầm (m)</strong></td>
                    <td>—</td>
                    <td>&gt; 18</td>
                    <td>6 ÷ 18</td>
                    <td>&lt; 6</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td><strong>Số tầng ngầm</strong></td>
                    <td>—</td>
                    <td>≥ 5</td>
                    <td>2 ÷ 4</td>
                    <td className="numeric">1</td>
                    <td>—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="2. Phân cấp Phục vụ Thiết kế Xây dựng (QCVN 03:2022/BXD)" icon={ShieldCheck} defaultOpen={true}>
            <div className="grid-half">
              <div className="formula-card">
                <p>Chọn công năng và cấp hậu quả theo hồ sơ. Sau đó tra hệ số của phép kiểm đang xét và ghi rõ tổ hợp nào đã nhân hệ số.</p>
                <h4 className="content-subtitle">Cấp hậu quả kết cấu (C1, C2, C3)</h4>
                <ul className="bullet-list">
                  <li><strong>C1 (Thấp):</strong> γ<sub>n</sub> = 0,87 (nhà tạm, phụ trợ).</li>
                  <li><strong>C2 (Trung bình):</strong> γ<sub>n</sub> = 1,00 (nhà ở, văn phòng thông thường).</li>
                  <li><strong>C3 (Cao):</strong> γ<sub>n</sub> = 1,15 theo Phụ lục H TCVN 2737:2023 (TTTM &gt; 30.000 m², siêu cao tầng, bệnh viện lớn).</li>
                  <li><em>Lưu ý:</em> Không dùng ký hiệu CC1/CC2/CC3 của Eurocode khi viện dẫn QCVN 03:2022/BXD.</li>
                </ul>
              </div>
              <div className="formula-card">
                <h4 className="content-subtitle">Thời hạn sử dụng theo thiết kế (Bảng 1)</h4>
                <ul className="bullet-list">
                  <li><strong>Mức 1:</strong> &lt; 25 năm (công trình tạm).</li>
                  <li><strong>Mức 2:</strong> ≥ 25 năm.</li>
                  <li><strong>Mức 3:</strong> ≥ 50 năm (nhà dân dụng, công nghiệp thông thường).</li>
                  <li><strong>Mức 4:</strong> ≥ 100 năm (công trình đặc biệt, biểu tượng quốc gia).</li>
                </ul>
              </div>
            </div>
          </CollapsibleSection>
          <GradingDiagram />
        </div>
      )}

      {activeTab === 'standards' && (
        <div className="chapter-content">
          <IllustrationSet codes={['0-02']} />
          <Phase2Research sections={['1', '10']} />
          <CollapsibleSection title="Bảng Chốt Phiên bản Tiêu chuẩn Thiết kế Kết cấu Hiện hành (2023–2026)" icon={BookOpen} defaultOpen={true}>
            <div className="spec-table-container">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Lĩnh vực</th>
                    <th>Phiên bản dùng trong ứng dụng</th>
                    <th>Tiêu chuẩn Cũ (Chỉ đối chiếu)</th>
                    <th>Điểm mới cốt lõi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Tải trọng &amp; Tác động</td>
                    <td><strong>TCVN 2737:2023</strong></td>
                    <td>TCVN 2737:1995</td>
                    <td>Gió W<sub>3s,10</sub> = 0,852 W<sub>0</sub>; γ<sub>f</sub> = 2,1; độ võng Phụ lục G.</td>
                  </tr>
                  <tr>
                    <td>Thiết kế Kháng chấn</td>
                    <td><strong>TCVN 9386-1:2025 &amp; 9386-5:2025</strong></td>
                    <td>TCVN 9386:2012</td>
                    <td>2 loại phổ phản ứng (Bắc/Nam); mở rộng DCL (a<sub>g</sub>S ≤ 0,10g).</td>
                  </tr>
                  <tr>
                    <td>Kết cấu BTCT</td>
                    <td><strong>TCVN 5574:2018 + TCVN 1651:2018</strong></td>
                    <td>TCVN 5574:2012</td>
                    <td>Thép CB240-T đến CB500-V; giới hạn F<sub>sw</sub> ≤ F<sub>b</sub> khi chọc thủng.</td>
                  </tr>
                  <tr>
                    <td>Kết cấu Thép</td>
                    <td><strong>TCVN 5575:2024</strong></td>
                    <td>TCVN 5575:2012</td>
                    <td>Ký hiệu f<sub>yd</sub>, f<sub>ud</sub>; thép S235–S460; kiểm tra λ<sub>cr</sub> ≥ 1,3; Bi-mô men.</td>
                  </tr>
                  <tr>
                    <td>Kết cấu Khối xây</td>
                    <td><strong>TCVN 5573:2025</strong></td>
                    <td>TCVN 5573:2011</td>
                    <td>Bổ sung gạch AAC, blốc nhẹ, vữa mạch mỏng, tường chèn chịu gió.</td>
                  </tr>
                  <tr>
                    <td>Thiết kế Móng cọc</td>
                    <td><strong>TCVN 10304:2025</strong></td>
                    <td>TCVN 10304:2014</td>
                    <td>γ<sub>n</sub> theo C1–C3; cọc khoan nhồi cát q<sub>b</sub> = 120 N<sub>b</sub> (AIJ).</td>
                  </tr>
                  <tr>
                    <td>Nền nhà &amp; Công trình</td>
                    <td><strong>TCVN 9362:2026 + TCVN 5746:2024</strong></td>
                    <td>TCVN 9362:2012</td>
                    <td>Đồng bộ C1–C3; bắt buộc đánh giá vùng ảnh hưởng R<sub>ah</sub> hố đào sâu.</td>
                  </tr>
                  <tr>
                    <td>Thi công &amp; Cốp pha</td>
                    <td><strong>TCVN 4453:1995 + QCVN 18:2021/BXD</strong></td>
                    <td>—</td>
                    <td>Nghiệm thu BTCT, giàn giáo, chống tạm và thiết bị nâng.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CollapsibleSection>
        </div>
      )}
    </div>
  );
}
