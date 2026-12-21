// "The short version": the page's three strongest facts, placed directly
// under the hero so a visitor who reads nothing else still gets the point.
// Each item is [figure, line]. The figures are explained in full further down.
export default function ShortVersion({ items, note }) {
  return (
    <section className="hm-short" aria-labelledby="hm-short-title">
      <h2 className="hm-short-title" id="hm-short-title">
        The short version
      </h2>
      <div className="hm-short-grid">
        {items.map(([figure, line]) => (
          <div className="hm-short-item" key={figure}>
            <strong>{figure}</strong>
            <p>{line}</p>
          </div>
        ))}
      </div>
      <p className="hm-short-note">{note}</p>
    </section>
  );
}
