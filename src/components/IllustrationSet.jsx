import TechnicalFigure from './TechnicalFigure';
import { illustrations } from './rev02Illustrations';

export default function IllustrationSet({ codes }) {
  return (
    <div className="illustration-set">
      {codes.map(code => {
        const { filename, width, height, title, caption, reading, alt, note, mobilePanels, conceptual, showPanelsOnDesktop } = illustrations[code];

        return (
          <TechnicalFigure key={code} filename={filename} width={width} height={height}
            alt={alt} openLabel="Xem hình lớn" mobilePanels={mobilePanels} showPanelsOnDesktop={showPanelsOnDesktop}>
            <strong className="illustration-title">{title}</strong>
            <span>{reading || caption}</span>
            {note && <span className="illustration-note">{note}</span>}
            {conceptual && (
              <span className="illustration-note">
                Hình minh họa khái niệm — không phải bản vẽ kỹ thuật chính xác, không dùng để thi công.
              </span>
            )}
          </TechnicalFigure>
        );
      })}
    </div>
  );
}
