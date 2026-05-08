import React from 'react';
import { motion } from 'framer-motion';

export default function Confetti({ active }) {
  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {Array.from({ length: 70 }).map((_, index) => (
        <motion.span
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          className="confetti-piece"
          style={{
            left: `${(index * 17) % 100}%`,
            background: index % 3 === 0 ? '#8fbf7f' : index % 3 === 1 ? '#7f9fce' : '#c9707f'
          }}
          initial={{ y: -40, rotate: 0, opacity: 1 }}
          animate={{ y: '110vh', rotate: 540, opacity: 0.95 }}
          transition={{ duration: 2 + (index % 8) * 0.12, delay: (index % 10) * 0.025 }}
        />
      ))}
    </div>
  );
}


