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

function Portrait() {
  const [failed, setFailed] = useState(false);
  const hasPhoto = Boolean(profile.photo) && !failed;

  return (
    <div
      className={`pointer-events-none absolute left-1/2 top-1/2 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px] ${
        hasPhoto ? 'z-10' : 'z-0'
      }`}
    >
      <FadeIn delay={0.6} y={30}>
        <Magnet padding={150} strength={3}>
          {hasPhoto ? (
            <img
              src={profile.photo}
              alt={profile.name}
              draggable={false}
              className="block w-full select-none"
              onError={() => setFailed(true)}
            />
          ) : (
            // Placeholder until a photo is added in data.ts.
            <div
              aria-hidden
              className="aspect-square w-full rounded-full opacity-50 blur-3xl"
              style={{ background: 'radial-gradient(circle at 45% 45%, #B600A8 0%, #7621B0 35%, #BE4C00 60%, transparent 72%)' }}
            />
          )}
        </Magnet>
      </FadeIn>
    </div>
  );
}
