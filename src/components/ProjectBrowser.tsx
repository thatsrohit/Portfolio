import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { categories, projects, type Project } from '../data/projects';
import { ProjectDetails } from '../ProjectDetails';
import './styles/Work.css';
import './styles/Projects.css';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectBrowser({ archive = false }: { archive?: boolean }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [active, setActive] = useState<Project | null>(null);
  const [pinned, setPinned] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const pinnedRef = useRef(false);
  const close = useRef(() => { pinnedRef.current = false; setActive(null); setPinned(false); }).current;
  useEffect(() => {
    if (archive) { document.title = 'All Projects | Rohit Singh'; return; }
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1025px)', () => {
      const row = document.querySelector<HTMLElement>('.work-flex');
      const container = document.querySelector<HTMLElement>('.work-container');
      if (!row || !container) return;
      const distance = () => Math.max(0, Array.from(row.children).reduce((w, el) => w + el.getBoundingClientRect().width, 0) - container.clientWidth + 100);
      gsap.to(row, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: '.work-section', start: 'top top', end: () => `+=${distance()}`, scrub: true, pin: true, invalidateOnRefresh: true } });
    });
    return () => { mm.revert(); clearTimeout(timer.current); };
  }, [archive]);
  function open(p: Project) { clearTimeout(timer.current); pinnedRef.current = true; setActive(p); setPinned(true); }
  function preview(p: Project, pointer: string) {
    if (pointer !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine)').matches || pinnedRef.current) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { if (!pinnedRef.current) { setActive(p); setPinned(false); } }, 380);
  }
  const filtered = projects.filter(p => (filter === 'All' || p.category === filter) && `${p.title} ${p.description} ${p.stack.join(' ')}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    {archive ? <>
      <section className="archive-intro wrap"><p className="eyebrow">THE PROJECT ARCHIVE</p><h1>All my <em>projects.</em></h1><p>Apps, websites, games, automation and developer tools.<br />The full collection, including earlier projects.</p></section>
      <section className="wrap archive-section" aria-label="Project archive"><div className="archive-controls"><div className="filters" aria-label="Filter projects">{['All', ...categories].map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}</div><label className="search">Search projects<input type="search" placeholder="Name, language or tool…" value={search} onChange={e => setSearch(e.target.value)} /></label></div><p className="result-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p><div className="project-list">{filtered.map(p => <button className="project-row" key={p.id} onClick={() => open(p)}><span className="row-category">{p.category}</span><span className="row-title">{p.title}<small>{p.summary}</small></span><span className="row-stack">{p.stack.slice(0, 3).join(' · ')}</span><span className="row-status">{p.status}</span><span className="row-plus" aria-hidden="true">+</span></button>)}</div>{!filtered.length && <p className="empty-state">No projects match. Try another name or category.</p>}</section>
    </> : <section className="work-section" id="work"><div className="work-container section-container"><div className="work-heading"><h2>My <span>Projects</span></h2><a className="archive-link" href="/projects">All {projects.length} projects</a></div><div className="work-flex">{projects.filter(p => p.featured).map((p,i) => <button className={`work-box showcase-card ${p.id}`} key={p.id} onPointerEnter={e => preview(p,e.pointerType)} onPointerLeave={() => clearTimeout(timer.current)} onClick={() => open(p)} aria-haspopup="dialog"><div className="work-info"><div className="work-title"><h3>{String(i+1).padStart(2,'0')}</h3><div><h4>{p.title}</h4><p>{p.category}</p></div></div><h4>Tools and features</h4><p>{p.stack.join(', ')}</p><p className="project-summary">{p.summary}</p></div><div className="work-image"><div className="showcase-media"><img src={p.images[0]} alt={`${p.title} screenshot`} loading="lazy" /><span className="project-open" aria-hidden="true">+</span></div></div></button>)}</div></div></section>}
    {active && createPortal(<ProjectDetails project={active} pinned={pinned} onClose={close} onPin={() => { pinnedRef.current = true; setPinned(true); }} onLeave={close} />, document.body)}
  </>;
}
