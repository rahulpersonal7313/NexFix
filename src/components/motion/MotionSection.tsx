import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { sectionVariants } from '../../lib/animations';

interface MotionSectionProps extends HTMLMotionProps<'section'> {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const MotionSection: React.FC<MotionSectionProps> = ({
  children,
  className = '',
  id,
  ...props
}) => {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-70px' }}
      variants={sectionVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
};
