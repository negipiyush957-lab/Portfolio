import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Fragment, useRef, type CSSProperties } from 'react';

type Props = { text: string; className?: string; style?: CSSProperties };

/**
 * Reveals text character by character as the paragraph scrolls through the
 * viewport: each character fades from 0.2 to 1 over its own slice of the
 * scroll progress.
 */
export default function AnimatedText({ text, className, style }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });

  if (reduce) {
    return (
      <p ref={ref} className={className} style={style}>
        {text}
      </p>
    );
  }

  const words = text.split(' ');
  const total = text.length;
  let index = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {/* Screen readers get the sentence once, not 300 separate letters. */}
      <span className="sr-only">{text}</span>
      {words.map((word, wi) => {
        const start = index;
        index += word.length + 1; // +1 for the space
        return (
          <Fragment key={wi}>
            {/* Each word is unbreakable, so lines wrap between words only. */}
            <span aria-hidden className="inline-block whitespace-nowrap">
              {word.split('').map((char, ci) => {
                const i = start + ci;
                return (
                  <Char key={ci} char={char} progress={scrollYProgress} range={[i / total, (i + 1) / total]} />
                );
              })}
            </span>
            {wi < words.length - 1 && ' '}
          </Fragment>
        );
      })}
    </p>
  );
}

function Char({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{char}</motion.span>;
}
