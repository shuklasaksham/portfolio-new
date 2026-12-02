// Renders one section of a case study (shown in the case study popup).
import type { Callout, Decision, Outcome, Section, Shot } from './content';
import { Gauge, Img, Label } from './ui';

const pad = (i: number) => String(i + 1).padStart(2, '0');
const isPhone = (s: Shot) => s.h > s.w;

function Shots({ shots }: { shots: Shot[] }) {
  return (
    <div className={`shots${isPhone(shots[0]) ? ' shots--phones' : ''}`}>
      {shots.map((s) => (
        <figure key={s.src + s.alt}>
          <Img shot={s} />
          <figcaption className="sr-only">{s.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const Bar = ({ c, tone = 'line' }: { c: Callout; tone?: 'line' | 'accent' }) => (
  <div className={`note note--${tone}`} data-rv>
    <Label tone={tone === 'accent' ? 'accent' : 'muted'}>{c.label}</Label>
    <p>{c.text}</p>
  </div>
);

function DecisionView({ d }: { d: Decision }) {
  return (
    <article className="dec" data-rv>
      <Label tone="accent">{d.label}</Label>
      <h3 className="dec__title">{d.title}</h3>
      <p className="dec__ctx">{d.context}</p>
      {d.rejected && d.chosen && (
        <div className="dec__alt">
          <div className="dec__box dec__box--no">
            <Label tone="muted">Rejected</Label>
            <p className="dec__h"><span aria-hidden="true">✕</span> {d.rejected[0]}</p>
            <p>{d.rejected[1]}</p>
          </div>
          <div className="dec__box dec__box--yes">
            <Label tone="accent">Chosen</Label>
            <p className="dec__h"><span aria-hidden="true">✓</span> {d.chosen[0]}</p>
            <p>{d.chosen[1]}</p>
          </div>
        </div>
      )}
      {d.tradeoff && <Bar c={{ label: 'Trade-off we accepted', text: d.tradeoff }} tone="accent" />}
      {d.shots && <Shots shots={d.shots} />}
    </article>
  );
}

function Bars({ b }: { b: NonNullable<Outcome['bars']> }) {
  const max = Math.max(b.before, b.after);
  return (
    <div className="bars" data-rv>
      <p className="bars__label">{b.label}</p>
      {(['before', 'after'] as const).map((k) => (
        <div key={k} className={`bars__row is-${k}`}>
          <span className="lbl lbl--muted">{k}</span>
          <span className="bars__track"><i style={{ width: `${(b[k] / max) * 100}%` }} /></span>
          <span className="bars__v">{k === 'before' ? b.beforeText : b.afterText}</span>
        </div>
      ))}
    </div>
  );
}

function OutcomeView({ o }: { o: Outcome }) {
  return (
    <div className="out">
      {o.gauge ? (
        <div className="hmi" data-rv>
          <p className="lbl hmi__tag">{o.tag}</p>
          <div className="hmi__row">
            {o.gauge.map((g) => (
              <div key={g.label} className="hmi__cell">
                <Gauge n={g.n} label={g.label} fill={g.fill} />
                <p className="lbl hmi__src">{g.source}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Label tone="accent">{o.tag}</Label>
      )}
      {o.bars && <Bars b={o.bars} />}
      {o.tiles && (
        <div className="tiles">
          {o.tiles.map((t) => (
            <div key={t.label} className="tile" data-rv>
              <span className="tile__n">{t.n}</span>
              <span className="tile__l">{t.label}</span>
              <span className="lbl lbl--muted">{t.source}</span>
            </div>
          ))}
        </div>
      )}
      <Bar c={{ label: 'Method and source', text: o.method }} />
      {o.callouts?.map((c) => <Bar key={c.label} c={c} />)}
    </div>
  );
}

export function Body({ s }: { s: Section }) {
  switch (s.kind) {
    case 'lede':
      return <p className="lede" data-rv>{s.text}</p>;
    case 'list':
      return (
        <ul className="dash" data-rv>
          {s.items.map((x) => <li key={x}>{x}</li>)}
        </ul>
      );
    case 'steps':
      return (
        <ol className="steps" style={{ ['--n' as string]: s.steps.length }} data-rv>
          {s.steps.map(([k, v], i) => (
            <li key={k}>
              <span className="lbl lbl--accent">{pad(i)}</span>
              <b>{k}</b>
              <span>{v}</span>
            </li>
          ))}
        </ol>
      );
    case 'decisions':
      return <div className="decs">{s.items.map((d) => <DecisionView key={d.title} d={d} />)}</div>;
    case 'pairs':
      return (
        <dl className="pairs">
          {s.items.map(([k, v]) => (
            <div key={k} data-rv>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      );
    case 'leadership':
    case 'build':
      return (
        <div className="lead">
          {s.items.map(([k, v], i) => (
            <div key={k} className="lead__card" data-rv>
              <span className="lbl lbl--accent">{pad(i)}</span>
              <h3>{k}</h3>
              <p>{v}</p>
            </div>
          ))}
        </div>
      );
    case 'image':
      return (
        <figure className="map" data-rv>
          <a href={s.shot.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${s.shot.alt}`}>
            <Img shot={s.shot} />
          </a>
          <figcaption>{s.caption} <span className="lbl lbl--muted">Open full size ↗</span></figcaption>
        </figure>
      );
    case 'gallery':
      return (
        <div className="gallery">
          {s.text && <p className="gallery__text" data-rv>{s.text}</p>}
          {s.flow && (
            <figure className="map" data-rv>
              <a href={s.flow.shot.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${s.flow.shot.alt}`}>
                <Img shot={s.flow.shot} />
              </a>
              <figcaption>{s.flow.caption} <span className="lbl lbl--muted">Open full size ↗</span></figcaption>
            </figure>
          )}
          {[{ phones: false, shots: s.shots.filter((x) => !isPhone(x)) }, { phones: true, shots: s.shots.filter(isPhone) }]
            .sort((a, b) => b.shots.length - a.shots.length)
            .map(({ phones, shots: group }) => group.length > 0 && (
            <div key={String(phones)} className={`gallery__grid${phones ? ' gallery__grid--phones' : ''}`}>
              {group.map((x) => (
                <figure key={x.src} data-rv>
                  <a href={x.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${x.alt}`}>
                    <Img shot={x} />
                  </a>
                  <figcaption>{x.alt}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      );
    case 'outcome':
      return <OutcomeView o={s.outcome} />;
    case 'results':
      return (
        <div className="out">
          <div className="status" data-rv>
            <Label tone="accent">{s.status.label}</Label>
            <p>{s.status.text}</p>
          </div>
          <Label tone="muted">{s.listLabel}</Label>
          <ul className="dash dash--sm" data-rv>
            {s.items.map((x) => <li key={x}>{x}</li>)}
          </ul>
          {s.callouts?.map((c) => <Bar key={c.label} c={c} />)}
        </div>
      );
  }
}
