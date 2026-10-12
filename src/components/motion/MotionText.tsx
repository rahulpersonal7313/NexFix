import React from 'react';
import { motion, Variants } from 'framer-motion';
import { EASE_PREMIUM } from '../../lib/animations';

interface MotionTextProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClass?: string;
}

export const MotionText: React.FC<MotionTextProps> = ({
  text,
  className = '',
  highlightWords = [],
  highlightClass = 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-violet-400',
}) => {
  const words = text.split(' ');

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.08,
      },
    },
  };

  const child: Variants = {
    hidden: {
      opacity: 0,
      y: 18,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.55,
        ease: EASE_PREMIUM,
      },
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="visible"
      className={`inline-block ${className}`}
    >
      {words.map((word, index) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '');
        const isHighlighted = highlightWords.some(
          (hw) => hw.toLowerCase() === cleanWord.toLowerCase()
        );

        return (
          <motion.span
            key={index}
            variants={child}
            className={`inline-block mr-[0.28em] ${isHighlighted ? highlightClass : ''}`}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.span>
  );
};
