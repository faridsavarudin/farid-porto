'use client';

import { useId, useRef, useState, type CSSProperties } from 'react';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { glue, splitTitle, type ProjectDetail, type Screen } from '@/data/projects';

interface Props {
  project: ProjectDetail;
  /** Real screens shown side by side on the card. */
  thumbs: Screen[];
  screens: Screen[];
}

export default function ProjectCard({ project, thumbs, screens }: Props) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const visible = 4;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const split = splitTitle(project.title);
  const name = project.shortName ?? split.name;
  const tag = project.shortTag ? glue(project.shortTag) : split.tag;
  const extra = project.technologies.length - visible;
  const illustrative = thumbs.some((t) => t.src);
  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
  };

  return (
    <article
      className="pcard pcard--compact"
      style={{ '--hue': project.hue } as CSSProperties}
      aria-labelledby={`${uid}-title`}
      onClick={openDialog}
    >
      <div className="pcard__thumb">
        {thumbs.some((t) => t.src) ? (
          thumbs.map((t, i) => (
            <span className={`thumb__dev thumb__dev--${t.device}`} key={`${t.label}-${i}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <picture>
              {t.still && <source media="(prefers-reduced-motion: reduce)" srcSet={t.still} />}
              <img
                src={t.src}
                alt={`${project.title}: ${t.label}`}
                loading="lazy"
                decoding="async"
              />
              </picture>
            </span>
          ))
        ) : (
          <div className="dev__ph" role="img" aria-label={`Illustrative screen: ${thumbs[0]?.label ?? project.title}`}>
            <strong>{thumbs[0]?.label ?? project.title}</strong>
            <em aria-hidden="true">Illustrative</em>
          </div>
        )}
      </div>

      <div className="pcard__body">
        <p className="pcard__meta">
          <span className="when">{project.dateRange}</span>
          <span>
            <span aria-hidden="true">·</span>
            {'\u00a0'}
            {project.duration}
          </span>
          {illustrative && <em className="pcard__ill">Illustrative</em>}
        </p>
        <div className="pcard__head">
          <h3 id={`${uid}-title`}>
            {name}
            {tag && (
              <>
                <span className="visually-hidden"> — </span>
                <span className="pcard__tag">
                  {tag.split(/\s·[\s\u00a0]/).map((part) => <span key={part}>{part}</span>)}
                </span>
              </>
            )}
            {project.shortName && <span className="visually-hidden"> ({project.title})</span>}
          </h3>
          <p className="pcard__org">{project.role}, {project.company}</p>
        </div>
        <p className="pcard__story">{project.description}</p>

        <ul className="chips" aria-label="Technologies">
          {project.technologies.slice(0, visible).map((t) => (
            <li key={t} className="chip chip--accent">{t}</li>
          ))}
          {extra > 0 && <li className="chip">+{extra} more</li>}
        </ul>

        <button
          type="button"
          className="pcard__toggle"
          aria-haspopup="dialog"
          onClick={openDialog}
        >
          <span className="lbl-long">Highlights, challenges and impact</span>
          <span className="lbl-short">View details</span>
          <FiArrowUpRight aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="pcard__dialog"
        aria-labelledby={`${uid}-dialog-title`}
        onClick={(e) => {
          e.stopPropagation();
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="pcard__dialog-inner">
          <header className="dcard__head">
            <div>
              <p className="pcard__meta">
                <span className="when">{project.dateRange}</span>
                <span>
                  <span aria-hidden="true">·</span>
                  {'\u00a0'}
                  {project.duration}
                </span>
                {illustrative && <em className="pcard__ill">Illustrative</em>}
              </p>
              <h2 id={`${uid}-dialog-title`} className="dcard__title">
                {project.title}
              </h2>
              <p className="pcard__org">{project.role}, {project.company}</p>
            </div>
            <button
              type="button"
              className="dcard__close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
            >
              <FiX aria-hidden="true" />
            </button>
          </header>

          <p className="dcard__desc">{project.description}</p>
          {screens.length > 0 && <section aria-label="Project screenshots">
            <div className="dcard__viewer">
            <button type="button" className="dcard__arrow dcard__arrow--prev" aria-label="Previous screenshot" disabled={slide === 0}
              onClick={() => galleryRef.current?.scrollTo({ left: (slide - 1) * galleryRef.current.clientWidth })}><FiChevronLeft aria-hidden="true" /></button>
            <div className="dcard__gallery" ref={galleryRef} tabIndex={0}
              aria-label="Swipe or scroll to browse screenshots"
              onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
              {screens.map((screen, i) => <figure className="dcard__slide" key={screen.src}>
                <picture>
                  {screen.still && <source media="(prefers-reduced-motion: reduce)" srcSet={screen.still} />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={screen.src} alt={`${project.title}: ${screen.label}`} loading="lazy" />
                </picture>
                <figcaption>{i + 1} / {screens.length} · {screen.label}</figcaption>
              </figure>)}
            </div>
            <button type="button" className="dcard__arrow dcard__arrow--next" aria-label="Next screenshot" disabled={slide === screens.length - 1}
              onClick={() => galleryRef.current?.scrollTo({ left: (slide + 1) * galleryRef.current.clientWidth })}><FiChevronRight aria-hidden="true" /></button>
            </div>
            <div className="dcard__dots" aria-label="Choose screenshot">
              {screens.map((screen, i) => <button key={screen.src} type="button"
                aria-label={`Show screenshot ${i + 1}: ${screen.label}`} aria-current={slide === i ? 'true' : undefined}
                onClick={() => galleryRef.current?.scrollTo({ left: i * galleryRef.current.clientWidth })}><span /></button>)}
            </div>
          </section>}

          <div className="pcard__detail dcard__body">
            <div>
              <h4>Key highlights</h4>
              <ul>{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
            <div>
              <h4>Technical challenges</h4>
              <ul className="hard">{project.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
            <div>
              <h4>Impact and results</h4>
              <p>{project.impact}</p>
            </div>
          </div>

          <div className="dcard__tech">
            <h4>Technologies</h4>
            <ul className="chips" aria-label="Technologies">
              {project.technologies.map((t) => <li key={t} className="chip chip--accent">{t}</li>)}
            </ul>
          </div>
        </div>
      </dialog>
    </article>
  );
}
