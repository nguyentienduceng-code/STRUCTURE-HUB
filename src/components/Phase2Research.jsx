import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import CollapsibleSection from './CollapsibleSection';
import Phase2Figure from './Phase2Figure';
import { phase2Research } from './phase2ResearchData';

const markdownComponents = {
  td: ({ children }) => <td className={typeof children === 'string' && /^[−+–\d.,%\s]+$/.test(children) ? 'numeric' : undefined}>{children}</td>,
  th: ({ children }) => <th className={typeof children === 'string' && /^(kN|MPa|mm|kN·m|kN\/m²)$/.test(children) ? 'unit' : undefined}>{children}</th>,
  table: ({ children }) => (
    <div className="spec-table-container" tabIndex={0} role="region" aria-label="Bảng tra cứu Phase 2">
      <table className="spec-table">{children}</table>
    </div>
  ),
  p: ({ node, children }) => {
    const img = node.children.find(child => child.tagName === 'img');
    const src = img?.properties.src;
    const key = src?.match(/^\/illustrations\/phase2\/(fig_p2_\w+)\.png$/)?.[1];
    if (key) return <Phase2Figure name={key.slice('fig_p2_'.length)} description={img.properties.alt} />;
    return <p>{children}</p>;
  },
};

export default function Phase2Research({ sections }) {
  return (
    <section className="phase2-research" aria-label="Chuyên khảo Phase 2">
      {sections.map(id => {
        const { title, body } = phase2Research[id];
        return (
          <CollapsibleSection key={id} title={id === '10' ? '10.2. Danh mục cần đối chiếu PDF gốc' : title}>
            <div className="phase2-document">
              {id !== '10' && <p className="phase2-note">Nguồn nghiên cứu Phase 2. Ví dụ minh họa, có ghi rõ giả thiết và phạm vi sử dụng.</p>}
              {id === '3' && <p className="phase2-note">[UNVERIFIED] Giá trị trung gian trong mẫu M7 và các hệ số tra thống kê cần đối chiếu. Bộ tính loại ngoại lai theo từng chỉ tiêu.</p>}
              {id === '8' && <p className="phase2-note">[UNVERIFIED] Nhiệt độ lõi và tỷ số sàn đỡ trong biểu đồ là giá trị báo cáo nguồn. Đối chiếu mô hình nhiệt, hệ chống và mô đun theo tuổi trước khi áp dụng.</p>}
              <Markdown components={markdownComponents} remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[[rehypeKatex, { strict: false }]]}>{body}</Markdown>
            </div>
          </CollapsibleSection>
        );
      })}
    </section>
  );
}
