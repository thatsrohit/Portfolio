import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { FadeIn } from './FadeIn';

import { DEMO_PROJECTS, type DemoProject } from '../data/live-projects';

interface ProjectCardProps {
  project: DemoProject;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  progress,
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
            <button type="button" className="demo-live-button" disabled>Live project · coming soon</button>
          </div>
        </div>

        <div className="demo-previews" aria-label={`Demo layout for project ${project.number}`}>
          <div className="demo-preview demo-preview-small"><span>Website / Android app</span><strong>Your next project</strong><span>Screenshot placeholder</span></div>
          <div className="demo-preview demo-preview-tall"><span>Gallery preview</span><strong>{project.number}</strong><span>Project assets coming soon</span></div>
          <div className="demo-preview demo-preview-wide"><span>Live experience</span><strong>Built to explore.</strong><span>Demo slot · code to be added</span></div>
        </div>
      </motion.article>
    </div>
  );
};

interface ProjectsSectionProps {

}

export const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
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

      <p className="demo-intro">Five demo slots for upcoming live projects. Screenshots, details and code will be added here.</p>
      <div ref={containerRef} className="relative">
        {DEMO_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={DEMO_PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>


    </section>
  );
};
