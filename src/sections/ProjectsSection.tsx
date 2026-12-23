import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}
import FadeIn from '../components/FadeIn';
import { GhostButton } from '../components/Buttons';
import { projects, type Project } from '../data';

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-16 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Projects
      </FadeIn>

      <div ref={container} className="mx-auto max-w-6xl">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={i}
            progress={scrollYProgress}
            range={[i / projects.length, 1]}
            // Earlier cards shrink a little more, so they peek out behind later ones.
            targetScale={1 - (projects.length - 1 - i) * 0.03}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  progress,
  range,
  targetScale,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const scale = useTransform(progress, range, [1, targetScale]);
  const Icon = project.icon;
  const [img1, img2, img3] = project.images;

  return (
    // Stacking only from md up: on phones a card is taller than the screen,
    // and a sticky element that tall never scrolls its bottom into view.
    // top-20 (80px) keeps a ~640px card plus its offset on a 768px laptop screen.
    <div className="mb-6 flex items-start justify-center md:sticky md:top-20 md:mb-0 md:h-[85vh]">
      <motion.article
        style={isDesktop ? { scale, top: `${index * 28}px` } : undefined}
        className="relative w-full origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top row */}
        <div className="flex flex-wrap items-end justify-between gap-4 px-2 pb-4 sm:px-4 sm:pb-6">
          <div className="flex items-end gap-4 sm:gap-6">
            <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(2.75rem, 7vw, 104px)' }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="pb-1 sm:pb-2">
              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">{project.category}</p>
              <h3 className="font-medium uppercase leading-tight text-[#D7E2EA]" style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}>
                {project.name}
              </h3>
            </div>
          </div>
          {project.link && <GhostButton href={project.link} label="View Project" />}
        </div>

        {/* Bottom row: 40% / 60% grid. Each tile shows a screenshot if one is set. */}
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <div className="flex flex-col gap-3 sm:w-[40%] sm:gap-4">
            <Tile src={img1} alt={`${project.name} screenshot 1`} style={{ minHeight: 'clamp(120px, 14vw, 200px)' }}>
              <Label>Stack</Label>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#D7E2EA] sm:text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            </Tile>
            <Tile
              src={img2}
              alt={`${project.name} screenshot 2`}
              style={{
                minHeight: 'clamp(150px, 18vw, 280px)',
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              }}
              className="flex flex-col justify-between"
            >
              <Icon className="h-9 w-9 text-white sm:h-11 sm:w-11" strokeWidth={1.5} aria-hidden />
              <p className="mt-6 font-light leading-snug text-white" style={{ fontSize: 'clamp(0.85rem, 1.25vw, 1.1rem)' }}>
                {project.summary}
              </p>
            </Tile>
          </div>

          <Tile src={img3} alt={`${project.name} screenshot 3`} className="sm:w-[60%]">
            <Label>Highlights</Label>
            <ul className="mt-4 flex flex-col gap-4 sm:mt-6 sm:gap-6">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[#D7E2EA]" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.3rem)' }}>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#B600A8]" aria-hidden />
                  <span className="font-light leading-snug">{h}</span>
                </li>
              ))}
            </ul>
          </Tile>
        </div>
      </motion.article>
    </div>
  );
}

function Tile({
  src,
  alt,
  className = '',
  style,
  children,
}: {
  src?: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const shape = 'overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[44px]';
  if (src) {
    return (
      <div className={`${shape} ${className}`} style={{ ...style, background: undefined }}>
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      </div>
    );
  }
  return (
    <div className={`${shape} border border-white/10 bg-[#141416] p-5 sm:p-7 ${className}`} style={style}>
      {children}
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/50 sm:text-sm">{children}</p>;
}
