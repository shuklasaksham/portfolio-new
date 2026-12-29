// The résumé as a popup over the profile, built like the project preview (WorkModal):
// same header, tabs and blocks. The one-page PDF is printed from /resume/print.
import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HarmanLogo, TOOL_ICONS, VerizonLogo } from './brand';
import { about, profile, resume } from './content';
import { usePopupState, type PopupState } from './popup';

const RESUME_PDF = '/Saksham-Shukla-Resume.pdf';

type TabKey = 'experience' | 'products' | 'skills';
const TABS: [TabKey, string][] = [['experience', 'Experience'], ['products', 'Own products'], ['skills', 'Skills & education']];

/** Résumé role line "Role · Company" split in two. */
const split = (s: string) => { const i = s.indexOf(' · '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 3)]; };
const PRODUCT_SLUGS: Record<string, string[]> = { DarpanAI: ['darpan'], Bracket: ['bracket'], 'Plug and RelayOS': ['plug', 'relayos'] };
const productName = (company: string) => company.replace(/\s*\(.*\)$/, '');

function Role({ role, when, bullets, logo }: { role: string; when: string; bullets: string[]; logo?: 'verizon' | 'harman' }) {
  const [title, company] = split(role);
  const name = productName(company);
  const slugs = PRODUCT_SLUGS[name];
  const popup = usePopupState();
  return (
    <article className="rs__role">
      <header className="rs__rh">
        {logo ? (
          <span className={`rs__logo rs__logo--${logo}`} aria-hidden="true">{logo === 'verizon' ? <VerizonLogo /> : <HarmanLogo />}</span>
        ) : slugs ? (
          <span className="rs__covers" aria-hidden="true">{slugs.map((s) => <img key={s} src={`/img/covers/${s}.webp`} width={1200} height={900} alt="" loading="lazy" />)}</span>
        ) : null}
        <div className="rs__rt">
          <h3>{title}</h3>
          <p>{name}{company !== name && <span className="rs__note"> {company.slice(name.length).trim()}</span>}</p>
        </div>
        <p className="rs__when">{when}</p>
      </header>
      <ul className="rs__list">{bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      {slugs && (
        <p className="rs__links">
          {slugs.map((s) => <Link key={s} to={`/work/${s}`} state={popup}>{slugs.length > 1 ? `${s === 'plug' ? 'Plug' : 'RelayOS'} case study` : 'Case study'} <span aria-hidden="true">→</span></Link>)}
        </p>
      )}
    </article>
  );
}

export function ResumeModal({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);
  // The open tab lives in the history entry, so Back from a case study returns to it.
  const { state } = useLocation() as { state: PopupState | null };
  const navigate = useNavigate();
  const tab = TABS.find(([k]) => k === state?.tab)?.[0] ?? 'experience';
  const setTab = (k: TabKey) => navigate('/resume', { replace: true, state: { ...state, tab: k } });

  useEffect(() => { if (body.current) body.current.scrollTop = 0; }, [tab]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add('is-locked');
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('is-locked');
      opener?.focus?.();
    };
  }, [onClose]);

  const onTabKey = (e: ReactKeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length][0];
    setTab(next);
    document.getElementById(`rs-tab-${next}`)?.focus();
  };

  const logos = about.employment.map((e) => e.logo);
  const skills = resume.skills.filter(([k]) => k !== 'Tools');
  const tools = (resume.skills.find(([k]) => k === 'Tools')?.[1] ?? '').split(', ').filter(Boolean);
  const [degree, school, years] = about.education.length === 3 ? [about.education[1], about.education[2], about.education[0]] : [resume.education, '', ''];

  return (
    <div className="wm rs" role="presentation">
      <div className="wm__scrim" onClick={onClose} />
      <div className="wm__panel" role="dialog" aria-modal="true" aria-labelledby="rs-title" ref={panel}>
        <header className="wm__head">
          <h2 id="rs-title">{profile.name} <span className="wm__dash">—</span> <em>Résumé</em></h2>
          <div className="wm__actions">
            <a className="wm__copy" href={RESUME_PDF} download>
              Download PDF
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 4.5V15M7.5 10.5 12 15l4.5-4.5M5 19.5h14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <button type="button" className="wm__close" onClick={onClose} aria-label="Close" ref={close}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
        </header>

        <div className="wm__tabs" role="tablist" aria-label="Résumé sections">
          {TABS.map(([k, label], i) => (
            <button key={k} type="button" role="tab" id={`rs-tab-${k}`} aria-selected={tab === k} aria-controls="rs-panel"
              tabIndex={tab === k ? 0 : -1} className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)} onKeyDown={(e) => onTabKey(e, i)}>
              {label}
            </button>
          ))}
        </div>

        <div className="wm__body" ref={body} id="rs-panel" role="tabpanel" aria-labelledby={`rs-tab-${tab}`} key={tab}>
          <div className="wm__doc rs__doc">
            {tab === 'experience' && (
              <>
                <section className="rs__top">
                  <div>
                    <p className="rs__hl">{resume.headline}</p>
                    <p className="wm__lede">{profile.summary}</p>
                  </div>
                  <dl className="wm__strip rs__strip">
                    <div><dt>Location</dt><dd>{profile.location}</dd></div>
                    <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
                    <div><dt>LinkedIn</dt><dd><a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedinLabel}</a></dd></div>
                    <div className="wm__strip-result"><dt>Experience</dt><dd><b>Nearly 5</b> years · Verizon, HARMAN</dd></div>
                  </dl>
                </section>
                <section className="rs__sec">
                  <h3 className="wm__sec-h">Experience</h3>
                  {resume.roles.map((r, i) => <Role key={r.role} {...r} logo={logos[i]} />)}
                </section>
              </>
            )}
            {tab === 'products' && (
              <section className="rs__sec">
                <h3 className="wm__sec-h">Products I design and build</h3>
                {resume.independent.map((r) => <Role key={r.role} {...r} />)}
              </section>
            )}
            {tab === 'skills' && (
              <>
                <section className="rs__sec">
                  <h3 className="wm__sec-h">Skills</h3>
                  <div className="rs__skills">
                    {skills.map(([k, v]) => (
                      <div key={k} className="rs__group">
                        <p className="wm__call-h">{k}</p>
                        <p className="wm__chips">{v.split(', ').map((x) => <span key={x}>{x}</span>)}</p>
                      </div>
                    ))}
                  </div>
                </section>
                <section className="rs__sec">
                  <h3 className="wm__sec-h">Tools</h3>
                  <p className="wm__chips rs__tools">
                    {tools.map((t) => { const I = TOOL_ICONS[t]; return <span key={t}>{I && <I />}{t}</span>; })}
                  </p>
                </section>
                <section className="rs__sec">
                  <h3 className="wm__sec-h">Education</h3>
                  <article className="rs__role rs__edu">
                    <header className="rs__rh">
                      <div className="rs__rt"><h3>{degree}</h3><p>{school}</p></div>
                      <p className="rs__when">{years}</p>
                    </header>
                  </article>
                </section>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
