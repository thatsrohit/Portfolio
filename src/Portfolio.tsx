import { useEffect, useRef, useState } from 'react';
import { categories, projects, type Project } from './data/projects';

const stack = ['Python', 'HTML', 'JavaScript', 'CSS', 'Java', 'C', 'C++', 'React', 'TypeScript', 'Kotlin', 'Flask', 'Selenium', 'Git', 'AWS', 'Google Workspace APIs'];

function ProjectDetails({ project, pinned, onClose, onPin, onLeave }: { project: Project; pinned: boolean; onClose: () => void; onPin: () => void; onLeave: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  useEffect(() => { setSelected(0); }, [project.id]);
  useEffect(() => {
    if (!pinned) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const items = panel.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]');
        if (!items?.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || document.activeElement === panel.current)) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = overflow; document.removeEventListener('keydown', key); previous?.focus(); };
  }, [pinned, onClose]);
  useEffect(() => {
    if (pinned) return;
    const move = (e: PointerEvent) => {
      const rect = panel.current?.getBoundingClientRect();
      if (rect && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) onClose();
    };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('pointermove', move);
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('keydown', key); };
  }, [pinned, onClose]);
  return <div className={`detail-layer ${pinned ? 'is-pinned' : 'is-preview'}`} onClick={onClose}>
    <div ref={panel} tabIndex={-1} role="dialog" aria-modal={pinned || undefined} aria-labelledby="project-title" className="detail-panel" onMouseLeave={() => { if (!pinned) onLeave(); }} onClick={e => { e.stopPropagation(); if (!pinned) onPin(); }}>
      <button className="close-button" aria-label="Close project details" onClick={e => { e.stopPropagation(); onClose(); }}>×</button>
      {project.images.length > 0 && <div className={`detail-cover ${project.id === 'fitbin' ? 'phone-cover' : ''}`}><img src={project.images[selected]} alt={`${project.title} — ${project.captions[selected]}`} /></div>}
      <div className="detail-copy"><p className="eyebrow">{project.category} <span> / {project.status}</span></p><h2 id="project-title">{project.title}</h2><p className="detail-description">{project.description}</p>
        <div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
        <div className="detail-actions">{project.url && <a className="button primary" href={project.url} target="_blank" rel="noreferrer">Visit website</a>}{project.source && <a className="button" href={project.source} target="_blank" rel="noreferrer">Source code</a>}{!pinned && <button className="button" onClick={onPin}>Open full details</button>}</div>
        {project.note && <p className="project-note">{project.note}</p>}
        <h3>Inside the project</h3><ul className="feature-list">{project.features.map(f => <li key={f}>{f}</li>)}</ul>
        {project.images.length > 0 && <><h3>Gallery</h3><p className="gallery-caption">{project.captions[selected]}</p><div className="gallery">{project.images.map((src, i) => <button key={src} aria-label={`View ${project.captions[i]}`} aria-pressed={selected === i} onClick={() => { setSelected(i); panel.current?.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}><img src={src} alt={project.captions[i]} loading="lazy" /></button>)}</div></>}
      </div>
    </div>
  </div>;
}

export default function Portfolio() {
  const [archive, setArchive] = useState(window.location.pathname.replace(/\/$/, '') === '/projects');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [active, setActive] = useState<Project | null>(null);
  const [pinned, setPinned] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const pinnedRef = useRef(false);
  const close = useRef(() => { pinnedRef.current = false; setActive(null); setPinned(false); }).current;
  useEffect(() => {
    const pop = () => { setArchive(window.location.pathname.replace(/\/$/, '') === '/projects'); close(); };
    window.addEventListener('popstate', pop);
    return () => { window.removeEventListener('popstate', pop); clearTimeout(timer.current); };
  }, [close]);
  useEffect(() => { document.title = archive ? 'Project archive — Rohit Singh' : 'Rohit Singh — Developer & Automation Builder'; }, [archive]);
  function navigate(path: string) { clearTimeout(timer.current); close(); history.pushState({}, '', path); setArchive(path === '/projects'); setFilter('All'); setSearch(''); window.scrollTo(0, 0); }
  function open(p: Project) { clearTimeout(timer.current); pinnedRef.current = true; setActive(p); setPinned(true); }
  function preview(p: Project, pointer: string) { if (pointer !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine)').matches || pinnedRef.current) return; clearTimeout(timer.current); timer.current = setTimeout(() => { if (!pinnedRef.current) { setActive(p); setPinned(false); } }, 380); }
  function section(e: React.MouseEvent, id: string) { if (archive) { e.preventDefault(); navigate('/'); requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()); } }
  const filtered = projects.filter(p => (filter === 'All' || p.category === filter) && `${p.title} ${p.description} ${p.stack.join(' ')}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><a className="wordmark" href="/" onClick={e => { e.preventDefault(); navigate('/'); }}>rohit<span>.dev</span><i /></a><nav aria-label="Main navigation"><a href="/#work" onClick={e => section(e, 'work')}>Selected work</a><a className={archive ? 'current' : ''} href="/projects" onClick={e => { e.preventDefault(); navigate('/projects'); }}>All projects</a><a href="/#contact" onClick={e => section(e, 'contact')}>Contact</a></nav><a className="header-contact" href="mailto:rohit.singh143@gmail.com">Let's talk</a></header>
    <main id="main">{archive ? <>
      <section className="archive-intro wrap"><p className="eyebrow">THE PROJECT INDEX</p><h1>Everything<br /><em>I've built.</em></h1><p>A growing collection of apps, websites, experiments and tools.<br />Five categories. One place for the whole journey.</p></section>
      <section className="wrap archive-section" aria-label="Project archive"><div className="archive-controls"><div className="filters" aria-label="Filter projects">{['All', ...categories].map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}</div><label className="search">Search projects<input type="search" placeholder="Name, language or tool…" value={search} onChange={e => setSearch(e.target.value)} /></label></div><p className="result-count">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p><div className="project-list">{filtered.map(p => <button className="project-row" key={p.id} onClick={() => open(p)}><span className="row-category">{p.category}</span><span className="row-title">{p.title}<small>{p.summary}</small></span><span className="row-stack">{p.stack.slice(0, 3).join(' · ')}</span><span className="row-status">{p.status}</span><span className="row-plus" aria-hidden="true">+</span></button>)}</div>{!filtered.length && <p className="empty-state">No projects match. Try another name or category.</p>}</section>
    </> : <>
      <section className="hero wrap"><div className="hero-top"><p className="eyebrow">DEVELOPER · AUTOMATION BUILDER</p><p className="hero-location">Based in India. Building for everywhere.</p></div><h1>Ideas into<br /><em>things that work.</em></h1><div className="hero-bottom"><p>I'm <strong>Rohit Singh.</strong> I build Android apps, interactive web experiences and Python tools that turn repetitive work into a single click.</p><a className="button primary" href="#work">Explore my work</a></div><div className="hero-rule"><span>APPS / WEB / AUTOMATION</span><span>SELECTED PROJECTS BELOW</span></div></section>
      <section id="work" className="wrap selected-work"><div className="section-heading"><div><p className="eyebrow">MADE TO BE USED</p><h2>Selected work<span className="accent">.</span></h2></div><a className="text-link" href="/projects" onClick={e => { e.preventDefault(); navigate('/projects'); }}>View all {projects.length} projects</a></div><div className="project-grid">{projects.filter(p => p.featured).map(p => <button className={`project-card ${p.id}`} key={p.id} onPointerEnter={e => preview(p, e.pointerType)} onPointerLeave={() => clearTimeout(timer.current)} onClick={() => open(p)} aria-haspopup="dialog"><div className="project-image">{p.id === "fitbin" && <><img className="side-screen left-screen" src={p.images[1]} alt="Fitbin meal logging" loading="lazy" /><img className="side-screen right-screen" src={p.images[2]} alt="Fitbin progress dashboard" loading="lazy" /></>}<img className="main-screen" src={p.images[0]} alt={`${p.title} screenshot`} loading="lazy" /><span className="card-open" aria-hidden="true">+</span></div><div className="card-meta"><span>{p.category}</span><span>{p.status}</span></div><h3>{p.title}</h3><p>{p.summary}</p><div className="card-footer"><span>{p.stack.slice(0, 3).join(' / ')}</span><span>Explore project</span></div></button>)}</div><div className="archive-callout"><p>There's more behind the scenes.<span>Bots, command-line tools and earlier experiments.</span></p><a className="button" href="/projects" onClick={e => { e.preventDefault(); navigate('/projects'); }}>Browse the project archive</a></div></section>
      <section id="about" className="about wrap"><p className="eyebrow">A LITTLE ABOUT ME</p><div><h2>Curiosity drives it.<br /><em>Building makes it real.</em></h2><p>I work across software, AI workflows and automation. My projects range from workout tracking on Android to multiplayer browser games and tools built around Python and APIs.</p><p>I started with prompt engineering and grew into building tools for real workflows. I enjoy connecting the pieces: a clear interface, reliable data and the automation underneath.</p><div className="background"><span>BCA · PDM University · 2022–2025</span><span>Prompt engineering · Data operations · Software projects</span></div></div></section>
      <section className="tech-section wrap"><div className="section-heading"><div><p className="eyebrow">TOOLS OF THE TRADE</p><h2>My tech stack<span className="accent">.</span></h2></div><p>Different tools.<br />The right one for the job.</p></div><div className="tech-stack">{stack.map((s, i) => <span key={s}><small>{['PY','<>','JS','#','JV','C','C++','RE','TS','KT','FL','SE','GT','AWS','API'][i]}</small>{s}</span>)}</div></section>
    </>}</main>
    <footer id="contact" className="wrap"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let's build<br /><a href="mailto:rohit.singh143@gmail.com">something useful.</a></h2><div className="footer-bottom"><a href="mailto:rohit.singh143@gmail.com">rohit.singh143@gmail.com</a><div><a href="https://github.com/iamx-yt" target="_blank" rel="noreferrer">GitHub</a><a href="https://linkedin.com/in/rohitsingh143" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://t.me/iamxyt" target="_blank" rel="noreferrer">Telegram</a><a href="https://instagram.com/iamx_yt/" target="_blank" rel="noreferrer">Instagram</a></div><span>© {new Date().getFullYear()} Rohit Singh</span></div></footer>
    {active && <ProjectDetails project={active} pinned={pinned} onClose={close} onPin={() => { pinnedRef.current = true; setPinned(true); }} onLeave={close} />}
  </>;
}
