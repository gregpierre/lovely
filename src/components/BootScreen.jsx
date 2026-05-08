import React from 'react';
import { motion } from 'framer-motion';

const bootLines = [
  '[boot@triage ~]$ startup',
  '> initializing analyst workspace...',
  '> loading telemetry feeds...',
  '> syncing SIEM channels...',
  '> validating detection rules...',
  '> mounting secure archive...',
  '> rendering interface...',
  '> welcome back, greg'
];

export default function BootScreen({ onComplete }) {
  return (
    <motion.div
      className="boot-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <motion.div
        className="boot-panel"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="boot-lines">
          {bootLines.map((line, index) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 + index * 0.28, duration: 0.2 }}
            >
              {line}
            </motion.div>
          ))}
          <span className="boot-cursor" />
        </div>

        <div className="boot-progress" aria-hidden="true">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 3.15, ease: 'easeInOut' }}
            onAnimationComplete={onComplete}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
