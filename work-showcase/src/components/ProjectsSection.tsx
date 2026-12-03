import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { FadeIn } from './FadeIn';

import { LIVE_PROJECTS, type LiveProject } from '../data/live-projects';

interface ProjectCardProps {
  project: LiveProject;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject:(id:string)=>void;
  onBookCall:()=>void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
  onBookCall,
}) => {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] sticky top-24 md:top-32 flex items-start justify-center">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
          transformOrigin: 'top center',
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black text-[#D7E2EA] leading-none shrink-0"
              style={{ fontSize: 'clamp(3rem, 8vw, 110px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-medium">
                {project.category}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-4xl font-medium uppercase text-[#D7E2EA] tracking-wide leading-tight">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="self-start md:self-center">
            <div className="live-card-actions">{project.callToAction?<button className="demo-live-button" onClick={onBookCall}>Book a discovery call &#8599;</button>:<>{project.url&&<a className="demo-live-button" href={project.url} target="_blank" rel="noreferrer">Live project &#8599;</a>}{project.projectId?<button className="demo-live-button" onClick={()=>onSelectProject(project.projectId!)}>{project.url?'Details & gallery':'View app & gallery'}</button>:<button type="button" className="demo-live-button" disabled>Live project · coming soon</button>}</>}</div>
          </div>
        </div>

        {project.callToAction?<div className="next-project"><div className="next-project-copy"><span className="eyebrow">The next success story could be yours</span><h4>Let's put your<br/>business here.</h4><p>You've seen what I build. Let's talk about a website or app built around your business.</p><button className="button primary" onClick={onBookCall}>Book a discovery call &#8599;</button><span className="next-project-note">Share your idea. We'll find a time to talk.</span></div><div className="next-project-steps"><div><span>01 / Your idea</span><strong>What are you building?</strong><p>A new website, an app, or a better experience for your customers.</p></div><div><span>02 / Our first conversation</span><strong>Let's make a plan.</strong><p>We'll discuss your goals, the scope and your timeline.</p></div></div></div>:project.images?<div className={`live-project-images ${project.projectId==='fitbin'?'fitbin-previews':''}`}>{project.images.map((src,i)=><button className={`live-image live-image-${i}`} key={src} onClick={()=>onSelectProject(project.projectId!)} aria-label={`View ${project.title} gallery`}><picture>{project.desktopImages&&<source media="(min-width:768px)" srcSet={project.desktopImages[i]}/>}<img src={src} alt={`${project.title} project presentation ${i+1}`} loading="lazy"/></picture></button>)}</div>:<div className="demo-previews" aria-label={`Demo layout for project ${project.number}`}>
          <div className="demo-preview demo-preview-small"><span>Website / Android app</span><strong>Your next project</strong><span>Screenshot placeholder</span></div>
          <div className="demo-preview demo-preview-tall"><span>Gallery preview</span><strong>{project.number}</strong><span>Project assets coming soon</span></div>
          <div className="demo-preview demo-preview-wide"><span>Live experience</span><strong>Built to explore.</strong><span>Demo slot · code to be added</span></div>
        </div>}
      </motion.article>
    </div>
  );
};

interface ProjectsSectionProps {
 onSelectProject:(id:string)=>void;
 onBookCall:()=>void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({onSelectProject,onBookCall}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-16"
    >
      <FadeIn
        as="h2"
        delay={0}
        y={40}
        className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Live projects
      </FadeIn>

      <p className="demo-intro">Selected websites and Android apps. Explore a live website or open the project gallery.</p>
      <div ref={containerRef} className="relative">
        {LIVE_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={LIVE_PROJECTS.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
            onBookCall={onBookCall}
          />
        ))}
      </div>


    </section>
  );
};
