import { useRef, useState } from 'react';

const illustrationUrl = filename => `${import.meta.env.BASE_URL}illustrations/${filename}`;

export default function TechnicalFigure({ filename, width, height, alt, openLabel = 'Xem hình lớn', mobilePanels = [], showPanelsOnDesktop = false, children }) {
  const src = illustrationUrl(filename);
  const hasMobilePanels = mobilePanels.length > 0;
  const dialog = useRef(null);
  const opener = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  function openFigure(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setZoomed(false);
    dialog.current.showModal();
  }

  return (
    <figure className={showPanelsOnDesktop ? "tech-figure tech-figure-split" : "tech-figure"}>
      <a className="tech-figure-image" href={src} target="_blank" rel="noopener noreferrer"
        ref={opener} onClick={openFigure} aria-haspopup="dialog"
        aria-label={`Phóng to hình. ${alt}`}>
        <img key={retry} onError={() => setFailed(true)} className={hasMobilePanels ? 'tech-figure-overview' : undefined}
          src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
        {hasMobilePanels && (
          <span className="tech-figure-mobile">
            {mobilePanels.map(panel => (
              <img key={`${panel.filename}-${retry}`} onError={() => setFailed(true)} src={illustrationUrl(panel.filename)} width={panel.width} height={panel.height}
                alt="" loading="lazy" decoding="async" />
            ))}
          </span>
        )}
        {openLabel && <span className="tech-figure-open">Phóng to hình</span>}
      </a>
      {failed && <div className="figure-error" role="status">
        <p>Một ảnh chưa tải được. {alt}</p>
        <button type="button" className="calc-action-btn" onClick={() => { setFailed(false); setRetry(retry + 1); }}>Thử tải lại</button>
      </div>}
      <figcaption>{children}</figcaption>
      <dialog ref={dialog} className="figure-dialog" aria-label="Xem hình minh họa"
        onClose={() => opener.current?.focus({ preventScroll: true })}>
        <div className="figure-dialog-actions">
          <button type="button" className="calc-action-btn" onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Vừa khung' : 'Phóng to'}</button>
          <a className="calc-action-btn" href={src} target="_blank" rel="noopener noreferrer">Tệp gốc (tab mới)</a>
          <button type="button" className="calc-action-btn" onClick={() => dialog.current.close()}>Đóng</button>
        </div>
        <div className={`figure-dialog-image ${zoomed ? 'zoomed' : ''}`} tabIndex={0} aria-label="Vùng xem hình có thể cuộn">
          <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        </div>
      </dialog>
    </figure>
  );
}
