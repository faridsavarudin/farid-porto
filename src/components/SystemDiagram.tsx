/**
 * Hero panels: one lead panel and a pair, cut from one surface. They name what
 * I build with, not how long I have been doing it.
 */
export default function SystemDiagram() {
  return (
    <div className="panels stats--hero" role="group" aria-label="What I build with">
      <div className="lead-panel">
        <p className="panel__title">Works across</p>
        <span className="word word--lead">Mobile</span>
        <p className="panel__note">Flutter, Kotlin Multiplatform, Android</p>
      </div>
      <div className="pair">
        <div>
          <p className="panel__title">Backend</p>
          <span className="word">FastAPI</span>
          <p className="panel__note">PostgreSQL, Laravel</p>
        </div>
        <div>
          <p className="panel__title">Web</p>
          <span className="word">Next.js</span>
          <p className="panel__note">React, Astro, Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}
