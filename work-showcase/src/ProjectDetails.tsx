import { useEffect, useRef, useState } from 'react';
import type { Project } from './data/projects';


export function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(project.thumbnail ? -1 : 0);
  useEffect(() => { setSelected(project.thumbnail ? -1 : 0); }, [project.id, project.thumbnail]);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflowX = document.body.style.overflowX;
    const overflowY = document.body.style.overflowY;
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
    return () => {
      document.body.style.overflowX = overflowX;
      document.body.style.overflowY = overflowY;
      document.removeEventListener('keydown', key);
      previous?.focus({ preventScroll: true });
    };
  }, [onClose]);
  return <div className="detail-layer is-pinned" onClick={onClose}>
    <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="project-title" className="detail-panel" onClick={e => e.stopPropagation()}>
      <button className="close-button" aria-label="Close project details" onClick={e => { e.stopPropagation(); onClose(); }}>×</button>
      {project.images.length > 0 && <div className={`detail-cover ${project.id === 'fitbin' && selected >= 0 ? 'phone-cover' : ''}`}><img src={selected < 0 ? project.thumbnail : project.images[selected]} alt={selected < 0 ? `${project.title} promotional product mockup` : `${project.title} — ${project.captions[selected]}`} /></div>}
      <div className="detail-copy"><p className="eyebrow">{project.category} <span> / {project.status}</span></p><h2 id="project-title">{project.title}</h2><p className="detail-description">{project.description}</p>
        <div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
        <div className="detail-actions">{project.url && <a className="button primary" href={project.url} target="_blank" rel="noreferrer">Visit website</a>}{project.source && <a className="button" href={project.source} target="_blank" rel="noreferrer">Source code</a>}</div>
        {project.note && <p className="project-note">{project.note}</p>}
        <h3>Inside the project</h3><ul className="feature-list">{project.features.map(f => <li key={f}>{f}</li>)}</ul>
        {project.images.length > 0 && <><h3>Gallery</h3><p className="gallery-caption">{selected < 0 ? "Select a real app screenshot" : project.captions[selected]}</p><div className="gallery">{project.images.map((src, i) => <button key={src} aria-label={`View ${project.captions[i]}`} aria-pressed={selected === i} onClick={() => { setSelected(i); panel.current?.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}><img src={src} alt={project.captions[i]} loading="lazy" /></button>)}</div></>}
      </div>
    </div>
  </div>;
}
