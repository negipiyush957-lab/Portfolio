import FadeIn from '../components/FadeIn';
import { ContactButton, GhostButton } from '../components/Buttons';
import { profile, socials } from '../data';

export default function ContactSection() {
  const links = socials.filter((s) => s.href);

  return (
    <footer id="contact" className="relative z-10 bg-[#0C0C0C] px-5 pb-10 pt-24 sm:px-8 md:px-10 md:pt-32">
      <div className="flex flex-col items-center gap-8 text-center sm:gap-10">
        <FadeIn
          as="h2"
          y={40}
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Let’s talk
        </FadeIn>
        <FadeIn
          as="p"
          delay={0.1}
          className="max-w-[560px] font-light leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        >
          {profile.lookingFor}
        </FadeIn>
        <FadeIn delay={0.2} className="flex flex-col items-center gap-4">
          <ContactButton href={`mailto:${profile.email}`} label="Email Me" />
          <a href={`mailto:${profile.email}`} className="text-sm text-[#D7E2EA]/60 transition-opacity hover:opacity-70 sm:text-base">
            {profile.email}
          </a>
        </FadeIn>
        {links.length > 0 && (
          <FadeIn delay={0.3} className="flex flex-wrap justify-center gap-3">
            {links.map((l) => (
              <GhostButton key={l.label} href={l.href} label={l.label} />
            ))}
          </FadeIn>
        )}
      </div>
      <p className="mt-24 text-center text-xs uppercase tracking-widest text-[#D7E2EA]/40">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
