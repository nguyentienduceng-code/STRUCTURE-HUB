const illustrationUrl = filename => `${import.meta.env.BASE_URL}illustrations/${filename}`;

export default function TechnicalFigure({ filename, width, height, alt, openLabel = 'Xem hình lớn', mobilePanels = [], showPanelsOnDesktop = false, children }) {
  const src = illustrationUrl(filename);
  const hasMobilePanels = mobilePanels.length > 0;

  return (
    <figure className={showPanelsOnDesktop ? "tech-figure tech-figure-split" : "tech-figure"}>
      <a className="tech-figure-image" href={src} target="_blank" rel="noopener noreferrer"
        aria-label={`Mở ảnh gốc trong tab mới. ${alt}`}>
        <img className={hasMobilePanels ? 'tech-figure-overview' : undefined}
          src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
        {hasMobilePanels && (
          <span className="tech-figure-mobile">
            {mobilePanels.map(panel => (
              <img key={panel.filename} src={illustrationUrl(panel.filename)} width={panel.width} height={panel.height}
                alt="" loading="lazy" decoding="async" />
            ))}
          </span>
        )}
        {openLabel && <span className="tech-figure-open">{openLabel}</span>}
      </a>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
