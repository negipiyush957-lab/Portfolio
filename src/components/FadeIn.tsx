import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

// motion.create() turns any tag into an animatable component.
// Created once at module level: creating them during render would remount
// the element on every render.
const tags = {
  div: motion.create('div'),
  nav: motion.create('nav'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  p: motion.create('p'),
  li: motion.create('li'),
};

type FadeInProps = {
  as?: keyof typeof tags;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  id?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
};

export default function FadeIn({
  as = 'div',
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  ...rest
}: FadeInProps) {
  // Respect the OS "reduce motion" setting: fade only, no sliding.
  const reduce = useReducedMotion();
  const Comp = tags[as] as typeof tags.div;

  return (
    <Comp
      initial={{ opacity: 0, x: reduce ? 0 : x, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
