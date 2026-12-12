export default function PageHeader({ title, descriptionTitle, description }) {
  return (
    <header className="page-header-container">
      <h1 className="page-title">{title}</h1>
      {descriptionTitle ? (
        <details className="chapter-intro">
          <summary>Giới thiệu chuyên đề</summary>
          <strong>{descriptionTitle}</strong>
          <div>{description}</div>
        </details>
      ) : description && <div className="chapter-intro">{description}</div>}
    </header>
  );
}
