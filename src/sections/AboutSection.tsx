import { Code2, Database, Network, Trophy, type LucideIcon } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import { ContactButton } from '../components/Buttons';
import { profile } from '../data';

// Corner decorations: 3D-looking icon tiles that match your work
// (code, databases, graphs, problem solving).
const decor: { Icon: LucideIcon; className: string; delay: number; x: number; rotate: number }[] = [
  { Icon: Code2, className: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]', delay: 0.1, x: -80, rotate: -10 },
  { Icon: Database, className: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]', delay: 0.25, x: -80, rotate: 8 },
  { Icon: Network, className: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]', delay: 0.15, x: 80, rotate: 10 },
  { Icon: Trophy, className: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]', delay: 0.3, x: 80, rotate: -8 },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center gap-16 px-5 py-20 sm:gap-20 sm:px-8 md:gap-24 md:px-10"
    >
      {decor.map(({ Icon, className, delay, x, rotate }, i) => (
        <FadeIn key={i} aria-hidden delay={delay} x={x} y={0} duration={0.9} className={`absolute ${className}`}>
          <div
            className="grid aspect-square w-full place-items-center rounded-[28%]"
            style={{
              transform: `rotate(${rotate}deg)`,
              background: 'linear-gradient(145deg, #2B2B31 0%, #141416 55%, #0E0E10 100%)',
              boxShadow:
                'inset 3px 3px 8px rgba(255,255,255,0.08), inset -8px -8px 20px rgba(0,0,0,0.6), 0 24px 48px rgba(0,0,0,0.55)',
            }}
          >
            <Icon
              className="h-1/2 w-1/2 text-[#BBCCD7]"
              strokeWidth={1.25}
              style={{ filter: 'drop-shadow(0 0 18px rgba(182, 0, 168, 0.6))' }}
            />
          </div>
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn
          as="h2"
          y={40}
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          About me
        </FadeIn>
        <AnimatedText
          text={profile.about}
          className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />
      </div>

      <FadeIn className="relative z-10">
        <ContactButton />
      </FadeIn>
    </section>
  );
}
