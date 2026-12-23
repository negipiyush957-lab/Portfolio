import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { skillRows, type Skill } from '../data';

export default function MarqueeSection() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };
    // Throttle to one update per animation frame.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  // Each row is tripled and starts shifted left by one copy (-33.333%), so
  // there's always tiles on both sides whichever way it moves.
  const shift = offset - 200;

  return (
    <section ref={ref} id="skills" aria-labelledby="skills-heading" className="bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <h2 id="skills-heading" className="sr-only">
        Skills
      </h2>
      <ul className="sr-only">
        {skillRows.flat().map((s) => (
          <li key={s.name}>{s.name}</li>
        ))}
      </ul>

      <div aria-hidden className="flex flex-col gap-3">
        <Row skills={skillRows[0]} transform={`translateX(calc(-33.333% + ${shift}px))`} />
        <Row skills={skillRows[1]} transform={`translateX(calc(-33.333% - ${shift}px))`} />
      </div>
    </section>
  );
}

function Row({ skills, transform }: { skills: Skill[]; transform: string }) {
  const tripled = [...skills, ...skills, ...skills];
  return (
    <div className="flex w-max gap-3" style={{ transform, willChange: 'transform' }}>
      {tripled.map((skill, i) => (
        <SkillTile key={i} skill={skill} />
      ))}
    </div>
  );
}

function SkillTile({ skill }: { skill: Skill }) {
  const Icon = skill.icon;
  return (
    <div className="flex h-[96px] shrink-0 items-center gap-4 rounded-2xl border border-white/10 bg-[#141416] px-7 sm:h-[130px] sm:gap-5 sm:px-10">
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl sm:h-14 sm:w-14"
        style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)' }}
      >
        <Icon className="h-5 w-5 text-white sm:h-7 sm:w-7" strokeWidth={1.75} />
      </span>
      <span className="whitespace-nowrap text-lg font-medium uppercase tracking-wide text-[#D7E2EA] sm:text-3xl">
        {skill.name}
      </span>
    </div>
  );
}
