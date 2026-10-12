import { Variants, Transition } from 'framer-motion';

/**
 * Standard cubic-bezier easing curve for smooth, luxury interface settling.
 */
export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;
export const EASE_BOUNCE = [0.34, 1.56, 0.64, 1] as const;

export const TRANSITION_SMOOTH: Transition = {
  duration: 0.65,
  ease: EASE_PREMIUM,
};

export const TRANSITION_FAST: Transition = {
  duration: 0.35,
  ease: EASE_PREMIUM,
};

/**
 * Container variant that staggers child elements sequentially.
 */
export const staggerContainer = (staggerDelay = 0.08, delayChildren = 0.05): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});

/**
 * Section container variant with subtle vertical offset.
 */
export const sectionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_PREMIUM,
      when: 'beforeChildren',
      staggerChildren: 0.1,
    },
  },
};

/**
 * Standard upward fade for section headings and paragraphs.
 */
export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Standard downward fade.
 */
export const fadeDown: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Lateral slide from left.
 */
export const fadeInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Lateral slide from right.
 */
export const fadeInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Scale and fade for interactive cards and bento grid elements.
 */
export const scaleUp: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 16,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Child item variant for cards inside staggered grids.
 */
export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Mask reveal variant for prominent titles.
 */
export const maskReveal: Variants = {
  hidden: {
    clipPath: 'inset(100% 0% 0% 0%)',
    opacity: 0,
    y: 20,
  },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Subtle pulse animation for status beacons and glowing nodes.
 */
export const pulseBeacon: Variants = {
  hidden: { scale: 0.9, opacity: 0.6 },
  visible: {
    scale: [0.95, 1.05, 0.95],
    opacity: [0.6, 1, 0.6],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};
