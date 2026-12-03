import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

type ElementTag =
  | 'div'
  | 'section'
  | 'header'
  | 'nav'
  | 'h1'
  | 'h2'
  | 'p'
  | 'span'
  | 'article'
  | 'footer';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: ElementTag;
  className?: string;
  style?: React.CSSProperties;
}

const MOTION_ELEMENTS = {
  div: motion.create('div'),
  section: motion.create('section'),
  header: motion.create('header'),
  nav: motion.create('nav'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  p: motion.create('p'),
  span: motion.create('span'),
  article: motion.create('article'),
  footer: motion.create('footer'),
} as const;

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  style,
}) => {
  const MotionTag = useMemo(() => MOTION_ELEMENTS[as], [as]);

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionTag>
  );
};
