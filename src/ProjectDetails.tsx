import { useEffect, useRef, useState } from 'react';
import type { Project } from './data/projects';


export function ProjectDetails({ project, pinned, onClose, onPin, onLeave }: { project: Project; pinned: boolean; onClose: () => void; onPin: () => void; onLeave: () => void }) {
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
