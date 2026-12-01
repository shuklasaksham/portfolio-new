import { useCallback, useState } from 'react';
import { cases, type Case } from './content';
import { ProfilePage, Tile } from './Profile';
import { useReveal } from './ui';
import { WorkModal } from './WorkModal';
import { Posts } from './PostFeed';

const bySlug = (s: string) => cases.find((c) => c.slug === s)!;

// Shipped company work first, then my own products and concepts.
const ORDER = ['tello', 'bang-olufsen', 'harman-kardon', 'plug', 'bracket', 'darpan', 'relayos'];

const BUILT = [
  { slug: 'darpan', name: 'DarpanAI', what: 'AI video director for creators', live: 'https://darpan-ai.com', stats: ['65 creators in 2 weeks', '6 paying', '32 reels finished'] },
  { slug: 'bracket', name: 'Bracket', what: 'AI memory for small teams', live: 'https://use-bracket.com', stats: ['#9 on Product Hunt', '90% of AI suggestions accepted'] },
];

/** Live AI products I designed and built myself, plus this site: Agoda-style show-and-tell. */
function Built({ onOpen }: { onOpen: (c: Case) => void }) {
  return (
    <section className="built" aria-labelledby="built-h">
      <div className="built__head">
        <p className="built__eye">Built with Claude Code</p>
        <h2 id="built-h">I build what I design.</h2>
        <p className="built__sub">Live AI products I designed and built end to end: frontend, backend, AI and deployment.</p>
      </div>
      <div className="built__grid">
        {BUILT.map((b) => (
          <article key={b.slug} className="built__card">
            <picture>
              <source media="(max-width: 639px)" srcSet={`/img/covers/shots/${b.slug}.webp`} width={1200} height={750} />
              <img src={`/img/covers/${b.slug}.webp`} width={1200} height={900} alt="" loading="lazy" />
            </picture>
            <div className="built__body">
              <p className="built__name"><b>{b.name}</b><span className="built__dot" aria-hidden="true" />Live</p>
              <p className="built__what">{b.what}</p>
              <ul className="built__stats">{b.stats.map((s) => <li key={s}>{s}</li>)}</ul>
              <p className="built__links">
                <a href={b.live} target="_blank" rel="noreferrer">{b.live.replace('https://', '')} <span aria-hidden="true">↗</span></a>
                <button type="button" onClick={() => onOpen(bySlug(b.slug))}>How I built it</button>
              </p>
            </div>
          </article>
        ))}
        <article className="built__card built__card--site">
          <img src="/video/showreel-poster.webp" width={1280} height={720} alt="" loading="lazy" />
          <div className="built__body">
            <p className="built__name"><b>This site and my showreel</b></p>
            <p className="built__what">Built with Claude Code, with me directing the design and writing</p>
            <ul className="built__stats"><li>React, pre-rendered pages</li><li>Showreel coded in Remotion</li></ul>
            <p className="built__links"><a href="/posts#showreel">Watch the showreel <span aria-hidden="true">→</span></a></p>
          </div>
        </article>
      </div>
    </section>
  );
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="pf__empty">
      <p className="pf__empty-t">{title}</p>
      <p>{text}</p>
    </div>
  );
}

export default function Home({ tab = 'work' }: { tab?: 'work' | 'posts' | 'reviews' }) {
  useReveal(tab);
  const [open, setOpen] = useState<Case | null>(null);
  const [openTab, setOpenTab] = useState<'overview' | 'build'>('overview');
  const close = useCallback(() => setOpen(null), []);
  const openCase = useCallback((c: Case) => { setOpenTab('overview'); setOpen(c); }, []);
  const openBuild = useCallback((c: Case) => { setOpenTab('build'); setOpen(c); }, []);
  return (
    <ProfilePage className={`pf--${tab}`}>
      {tab === 'work' && (
        <>
          <Built onOpen={openBuild} />
          <h2 className="sr-only">Work</h2>
          <div className="wgrid">
            {ORDER.map((s) => <Tile key={s} c={bySlug(s)} onOpen={openCase} />)}
          </div>
          {open && <WorkModal c={open} onClose={close} initialTab={openTab} />}
        </>
      )}
      {tab === 'posts' && <Posts />}
      {tab === 'reviews' && <Empty title="No reviews yet" text="Reviews will appear here." />}
    </ProfilePage>
  );
}
