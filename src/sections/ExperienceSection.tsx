import FadeIn from '../components/FadeIn';
import { experience } from '../data';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(2.6rem, 12vw, 160px)' }}
      >
        Experience
      </FadeIn>

      <ol className="mx-auto max-w-5xl">
        {experience.map((item, i) => (
          <FadeIn
            as="li"
            key={item.title}
            delay={i * 0.1}
            className="flex items-start gap-5 py-8 text-[#0C0C0C] sm:gap-10 sm:py-10 md:gap-14 md:py-12"
            style={i > 0 ? { borderTop: '1px solid rgba(12, 12, 12, 0.15)' } : undefined}
          >
            {/* Fixed width (in em, so it scales with the font) keeps the text column aligned. */}
            <span className="w-[1.3em] shrink-0 font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-2 pt-1 sm:pt-3">
              <h3 className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {item.title}
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#0C0C0C]/50 sm:text-sm">
                {item.org}
                {item.when && ` · ${item.when}`}
              </p>
              <p className="max-w-2xl font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>
                {item.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </ol>
    </section>
  );
}
