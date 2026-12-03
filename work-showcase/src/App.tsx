import { useState, useEffect } from 'react';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {ProjectDetails} from './ProjectDetails';
import {projects,categories,type Project} from './data/projects';
export default function App(){
 const [selected,setSelected]=useState<Project|null>(null);
 const [category,setCategory]=useState('All');
 const [archive,setArchive]=useState(location.pathname.startsWith('/projects'));
 useEffect(()=>{const sync=()=>setArchive(location.pathname.startsWith('/projects'));addEventListener('popstate',sync);return()=>removeEventListener('popstate',sync)},[]);
 const openContact=()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'});
 const changeArchive=(value:boolean)=>{setArchive(value);history.pushState({},'',value?'/projects':'/');document.getElementById('projects')?.scrollIntoView({behavior:'smooth'});};
 return <main>
 <HeroSection onOpenContact={openContact}/>
 <section id="projects" className="work-section">
 <div className="section-top"><div><p className="eyebrow">Independent design & development</p><h2 className="hero-heading">{archive?'Project archive':'Selected work'}</h2></div><p>Real projects. From business websites to apps and playful digital experiences.</p></div>
 <div className="work-toolbar"><button className={!archive?'active':''} onClick={()=>changeArchive(false)}>Featured work</button><button className={archive?'active':''} onClick={()=>changeArchive(true)}>All projects ({projects.length})</button></div>
 {archive&&<div className="filters" aria-label="Project categories">{['All',...categories].map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>}
 <div className="work-grid">{projects.filter(p=>archive?(category==='All'||p.category===category):p.featured).sort((a,b)=>Number(b.category==='Websites')-Number(a.category==='Websites')).map(p=><button key={p.id} className={'work-card '+(!p.images.length?'text-card':'')} onClick={()=>setSelected(p)} aria-label={'View '+p.title}>
 {p.images.length>0?<img src={p.thumbnail||p.images[0]} alt={p.title+' project preview'} loading="lazy"/>:<div className="archive-mark">{p.category}</div>}
 <div className="card-copy"><p className="eyebrow">{p.category} Â· {p.status}</p><h3>{p.title}<span aria-hidden="true">â†—</span></h3><p>{p.summary}</p><span className="view-project">View project</span></div></button>)}</div>
 </section>
 <section id="about" className="work-section approach"><p className="eyebrow">A little context</p><h2 className="hero-heading">Your business,<br/>built for the web.</h2><p>I'm Rohit, a freelance developer. I build websites for local businesses and create apps and automation tools. My focus is a clear, useful experience that makes your work easy to explore and your business easy to contact.</p><div className="process"><span>01 / Understand your business</span><span>02 / Design & build</span><span>03 / Launch & refine</span></div></section>
 <ServicesSection/>
 <footer id="contact" className="work-section"><p className="eyebrow">Have a project in mind?</p><h2 className="hero-heading">Let's build it.</h2><p>Tell me about your business, what you need and your timeline.</p><a className="contact-link" href="mailto:thatsrohitwork@gmail.com">thatsrohitwork@gmail.com â†—</a><div className="footer-line"><span>Rohit Singh Â· Freelance developer</span><span>Websites / Apps / Automation</span></div></footer>
 {selected&&<ProjectDetails project={selected} onClose={()=>setSelected(null)}/>}
 </main>;
}