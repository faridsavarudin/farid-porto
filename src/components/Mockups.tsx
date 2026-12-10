import type { CSSProperties } from 'react';
import type { Screen } from '@/data/projects';

type Layout = 'phones' | 'browser-phones' | 'cascade';

function Device({ screen, title, style }: { screen: Screen; title: string; style?: CSSProperties }) {
  const body = screen.src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <>
      <img src={screen.src} alt={`${title}: ${screen.label}`} loading="lazy" decoding="async" />
      <em className="dev__note" aria-hidden="true">Illustrative</em>
    </>
  ) : (
    <div className="dev__ph" role="img" aria-label={`Illustrative screen: ${screen.label}`}>
      <strong>{screen.label}</strong>
      <em aria-hidden="true">Illustrative</em>
    </div>
  );

  return (
    <div className={`dev dev--${screen.device}`} style={style}>
      {screen.device === 'browser' && (
        <div className="dev__bar" aria-hidden="true">
          <i /><i /><i /><b />
        </div>
      )}
      <div className="dev__screen">{body}</div>
    </div>
  );
}

/** Device mockup gallery. Each screen shows its real image when /public/projects/<slug>/screen-N.* exists, a hue-driven placeholder otherwise. */
export default function Mockups({ screens, layout, title }: { screens: Screen[]; layout: Layout; title: string }) {
  if (layout === 'browser-phones') {
    const browser = screens.find((s) => s.device === 'browser');
    const phones = screens.filter((s) => s !== browser).slice(0, 3);
    if (browser && phones.length) {
      return (
        <div className="gallery gallery--browser-phones">
          <Device screen={browser} title={title} />
          <div className="gallery__phones">
            {phones.map((s) => <Device key={s.label} screen={s} title={title} />)}
          </div>
        </div>
      );
    }
  }

  const list = screens.slice(0, 4);
  if (layout === 'cascade') {
    const shown = list.slice(0, 3);
    return (
      <div className="gallery gallery--cascade">
        {shown.map((s, i) => (
          <Device key={s.label} screen={s} title={title} style={{ '--i': i, '--span': Math.max(shown.length - 1, 1) } as CSSProperties} />
        ))}
      </div>
    );
  }

  return (
    <div className="gallery gallery--phones">
      {list.map((s) => <Device key={s.label} screen={s} title={title} />)}
    </div>
  );
}
