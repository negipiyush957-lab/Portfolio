import { useState } from 'react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import { ContactButton } from '../components/Buttons';
import { profile } from '../data';

const navLinks = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
] as const;

export default function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" y={-20} aria-label="Main" className="relative z-20 flex justify-between px-6 pt-6 md:px-10 md:pt-8">
        {navLinks.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
          >
            {label}
          </a>
        ))}
      </FadeIn>

      {/* Sizes are tuned so "HI, I'M PIYUSH" (14 characters) spans the width. */}
      <div className="relative z-[5] overflow-hidden">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[12vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[12.6vw] md:-mt-5 md:text-[13.4vw] lg:text-[14.6vw]"
        >
          Hi, i’m {profile.firstName}
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
          style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
        >
          {profile.tagline}
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      <Portrait />
    </section>
  );
}

function Glow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl sm:w-[420px] md:w-[520px] lg:w-[600px]"
      style={{ background: 'radial-gradient(circle at 45% 45%, #B600A8 0%, #7621B0 35%, #BE4C00 60%, transparent 72%)' }}
    />
  );
}

function Portrait() {
  const [failed, setFailed] = useState(false);
  const hasPhoto = Boolean(profile.photo) && !failed;

  if (!hasPhoto) return <Glow />;

  // Cut-out photo (transparent background). On phones it floats mid-screen;
  // from sm up it rises from the bottom edge, below the heading.
  return (
    <>
      <Glow />
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[340px] sm:translate-y-0 md:w-[400px] lg:w-[460px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet padding={150} strength={3}>
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              draggable={false}
              onError={() => setFailed(true)}
              className="block w-full select-none"
              style={{
                // The photo was cropped at the bottom and right, leaving straight
                // edges through the hoodie; fade both into the background.
                maskImage: FADE_MASK,
                WebkitMaskImage: FADE_MASK,
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in',
              }}
            />
          </Magnet>
        </FadeIn>
      </div>
    </>
  );
}

const FADE_MASK =
  'linear-gradient(to bottom, #000 78%, transparent 100%), linear-gradient(to left, transparent 0%, #000 14%)';
