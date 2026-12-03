import { useState, useEffect } from 'react';
import {HeroSection} from './components/HeroSection';
import {ProjectsSection} from './components/ProjectsSection';
import {ServicesSection} from './components/ServicesSection';
import {CallRequestDialog} from './components/CallRequestDialog';
import {ProjectDetails} from './ProjectDetails';
import {type Project} from './data/projects';
import {showcaseProjects} from './data/showcase-projects';
export default function App(){
 const [callOpen,setCallOpen]=useState(false);
 const [selected,setSelected]=useState<Project|null>(null);
 const [category,setCategory]=useState('All');
 const showcase=showcaseProjects;
 const categories=['All','Websites','Android apps'];
 useEffect(()=>{if(location.pathname.startsWith('/projects'))document.getElementById('project-archive')?.scrollIntoView()},[]);
 const openContact=()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'});

 return <main>
 <HeroSection onOpenContact={openContact}/>
 <ProjectsSection onBookCall={()=>setCallOpen(true)} onSelectProject={id=>setSelected(showcase.find(p=>p.id===id)||null)}/>

 <section id="about" className="work-section approach"><p className="eyebrow">A little context</p><h2 className="hero-heading">Your business,<br/>built for the web.</h2><p>I'm Rohit, a freelance developer. I build websites for local businesses and create apps and automation tools. My focus is a clear, useful experience that makes your work easy to explore and your business easy to contact.</p><div className="process"><span>01 / Understand your business</span><span>02 / Design & build</span><span>03 / Launch & refine</span></div></section>
 <ServicesSection/>
 <section id="project-archive" className="work-section">
 <div className="section-top"><div><p className="eyebrow">Independent design & development</p><h2 className="hero-heading">Project gallery</h2></div><p>Real projects. From business websites to apps and playful digital experiences.</p></div>
 <div className="filters" aria-label="Project categories">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
 <div className="work-grid">{showcase.filter(p=>category==='All'||(category==='Android apps'?p.category==='Apps':Boolean(p.url))).sort((a,b)=>Number(b.category==='Websites')-Number(a.category==='Websites')).map(p=><button key={p.id} className={'work-card '+(!p.images.length?'text-card':'')} onClick={()=>setSelected(p)} aria-label={'View '+p.title}>
 {p.images.length>0?<img className={p.id==='packers'?'contain-preview':undefined} src={p.thumbnail||p.images[0]} alt={p.title+' project preview'} loading="lazy"/>:<div className="archive-mark">{p.category}</div>}
 <div className="card-copy"><p className="eyebrow">{p.category} · {p.status}</p><h3>{p.title}<span aria-hidden="true">↗</span></h3><p>{p.summary}</p><span className="view-project">View project</span></div></button>)}</div>
 </section>
 <footer id="contact" className="work-section"><p className="eyebrow">Have a project in mind?</p><h2 className="hero-heading">Let's build it.</h2><p>Tell me about your business, what you need and your timeline.</p><a className="contact-link" href="mailto:thatsrohitwork@gmail.com">thatsrohitwork@gmail.com ↗</a><div className="footer-line"><span>Rohit Singh · Freelance developer</span><span>Websites / Apps / Automation</span></div></footer>
 {callOpen&&<CallRequestDialog onClose={()=>setCallOpen(false)}/>}
 {selected&&<ProjectDetails project={selected} onClose={()=>setSelected(null)}/>}
 </main>;
}