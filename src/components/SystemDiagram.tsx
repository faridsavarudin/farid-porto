/**
 * Hero panels: one lead panel and a pair, cut from one surface. The words are
 * the page's own facts (years, the two stacks), not metrics.
 */
export default function SystemDiagram() {
  return (
    <div className="panels stats--hero" role="group" aria-label="At a glance">
      <div className="lead-panel">
        <p className="panel__title">Production experience</p>
        <span className="reading">9 years</span>
        <p className="panel__note">Mobile, backend and web</p>
      </div>
      <div className="pair">
        <div>
          <p className="panel__title">Mobile</p>
          <span className="word">Flutter</span>
          <p className="panel__note">Riverpod, BLoC, Kotlin</p>
        </div>
        <div>
          <p className="panel__title">Backend</p>
          <span className="word">FastAPI</span>
          <p className="panel__note">PostgreSQL, Laravel</p>
        </div>
      </div>
    </div>
  );
}
