import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { categories, projects, type Project } from '../data/projects';
import { ProjectDetails } from '../ProjectDetails';
import './styles/Work.css';
import './styles/Projects.css';

export default function ProjectBrowser({ archive = false }: { archive?: boolean }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [active, setActive] = useState<Project | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const close = useRef(() => setActive(null)).current;
  useEffect(() => {
    if (archive) { document.title = 'All Projects | Rohit Singh'; return; }
    const element = row.current;
    if (!element) return;
    const update = () => {
      setCanPrevious(element.scrollLeft > 2);
      setCanNext(element.scrollLeft < element.scrollWidth - element.clientWidth - 2);
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    Array.from(element.children).forEach(child => observer.observe(child));
    element.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); element.removeEventListener('scroll', update); };
  }, [archive]);
  function open(p: Project) { setActive(p); }
  function move(direction: number) {
    const element = row.current;
    if (!element) return;
    const width = element.firstElementChild?.getBoundingClientRect().width || element.clientWidth;
    element.scrollBy({ left: direction * width, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  const filtered = projects.filter(p => (filter === 'All' || p.category === filter) && `${p.title} ${p.description} ${p.stack.join(' ')}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    {archive ? <>
      <section className="archive-intro wrap"><p className="eyebrow">THE PROJECT ARCHIVE</p><h1>All my <em>projects.</em></h1><p>Apps, websites, games, automation and developer tools.<br />The full collection, including earlier projects.</p></section>
      <section className="wrap archive-section" aria-label="Project archive"><div className="archive-controls"><div className="filters" aria-label="Filter projects">{['All', ...categories].map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}</div><label className="search">Search projects<input type="search" placeholder="Name, language or tool…" value={search} onChange={e => setSearch(e.target.value)} /></label></div><p className="result-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p><div className="project-list">{filtered.map(p => <button className="project-row" key={p.id} onClick={() => open(p)}><span className="row-category">{p.category}</span><span className="row-title">{p.title}<small>{p.summary}</small></span><span className="row-stack">{p.stack.slice(0, 3).join(' · ')}</span><span className="row-status">{p.status}</span><span className="row-plus" aria-hidden="true">+</span></button>)}</div>{!filtered.length && <p className="empty-state">No projects match. Try another name or category.</p>}</section>
    </> : <section className="work-section" id="work"><div className="work-container section-container"><div className="work-heading"><h2>My <span>Projects</span></h2><a className="archive-link" href="/projects">All {projects.length} projects</a></div><div className="project-navigation"><p>Swipe or use the controls to explore</p><div><button type="button" onClick={() => move(-1)} disabled={!canPrevious} aria-label="Previous projects">Previous</button><button type="button" onClick={() => move(1)} disabled={!canNext} aria-label="Next projects">Next</button></div></div><div className="work-flex" ref={row} tabIndex={0} role="region" aria-label="Featured projects" onKeyDown={e => { if (e.target === e.currentTarget && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); move(e.key === "ArrowRight" ? 1 : -1); } }}>{projects.filter(p => p.featured).map((p,i) => <button className={`work-box showcase-card ${p.id}`} key={p.id} onClick={() => open(p)} aria-haspopup="dialog"><div className="work-info"><div className="work-title"><h3>{String(i+1).padStart(2,'0')}</h3><div><h4>{p.title}</h4><p>{p.category}</p></div></div><h4>Tools and features</h4><p>{p.stack.join(', ')}</p><p className="project-summary">{p.summary}</p></div><div className="work-image"><div className="showcase-media"><img src={p.thumbnail || p.images[0]} alt={p.thumbnail ? `${p.title} promotional product mockup` : `${p.title} screenshot`} loading="lazy" /><span className="project-open" aria-hidden="true">+</span></div></div></button>)}</div></div></section>}
    {active && createPortal(<ProjectDetails project={active} onClose={close} />, document.body)}
  </>;
}
