import IllustrationSet from '../IllustrationSet';
import Phase2Figure from '../Phase2Figure';

export default function CalculatorReferenceFigures({ codes, research, children }) {
  if (!codes?.length && !research?.length && !children) return null;

  return (
    <details className="calculator-illustrations">
      <summary>Sơ đồ minh họa mô-đun</summary>
      {children}
      {codes?.length > 0 && <IllustrationSet codes={codes} />}
      {research?.map(name => <Phase2Figure key={name} name={name} />)}
    </details>
  );
}
