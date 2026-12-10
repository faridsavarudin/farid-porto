'use client';

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { glue, splitTitle, type ProjectDetail, type Screen } from '@/data/projects';
import Mockups from './Mockups';

interface Props {
  project: ProjectDetail;
  /** Present only on featured cards, which show the device gallery. */
  screens?: Screen[];
  /** Real screens shown side by side on compact cards. */
  thumbs?: Screen[];
}

export default function ProjectCard({ project, screens, thumbs }: Props) {
  const feature = Boolean(screens);
  const visible = feature ? 5 : 4;
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const uid = useId();
  const split = splitTitle(project.title);
  const name = project.shortName ?? split.name;
  const tag = project.shortTag ? glue(project.shortTag) : split.tag;
  const extra = project.technologies.length - visible;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      toggleRef.current?.focus();
    }
  };

  return (
    <article
      className={feature ? 'pcard pcard--feature' : 'pcard pcard--compact'}
      style={{ '--hue': project.hue } as CSSProperties}
      aria-labelledby={`${uid}-title`}
      data-open={open}
      onKeyDown={onKeyDown}
    >
      {screens && (
        <div className="pcard__media">
          <Mockups screens={screens} layout={project.layout} title={project.title} />
        </div>
      )}

      {!screens && thumbs?.length ? (
        <div className="pcard__thumb">
          {thumbs.some((t) => t.src) ? (
            thumbs.map((t, i) => (
              <span className="thumb__dev" key={`${t.label}-${i}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.src}
                  alt={`${project.title}: ${t.label}`}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            ))
          ) : (
            <div className="dev__ph" role="img" aria-label={`Illustrative screen: ${thumbs[0].label}`}>
              <strong>{thumbs[0].label}</strong>
              <em aria-hidden="true">Illustrative</em>
            </div>
          )}
        </div>
      ) : null}

      <div className="pcard__body">
        <p className="pcard__meta">
          <span className="when">{project.dateRange}</span>
          <span>
            <span aria-hidden="true">·</span>
            {'\u00a0'}
            {project.duration}
          </span>
          {thumbs?.some((t) => t.src) && <em className="pcard__ill">Illustrative</em>}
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
          {(open ? project.technologies : project.technologies.slice(0, visible)).map((t) => (
            <li key={t} className="chip chip--accent">{t}</li>
          ))}
          {extra > 0 && !open && <li className="chip">+{extra} more</li>}
        </ul>

        <div
          id={uid}
          role="region"
          aria-label={`${project.title} details`}
          hidden={!open}
          className={open ? 'pcard__detail' : undefined}
        >
          {open && (
            <>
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
            </>
          )}
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="pcard__toggle"
          aria-expanded={open}
          aria-controls={uid}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            'Hide details'
          ) : (
            <>
              <span className="lbl-long">Highlights, challenges and impact</span>
              <span className="lbl-short">Highlights &amp; impact</span>
            </>
          )}
          <FiChevronDown aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
