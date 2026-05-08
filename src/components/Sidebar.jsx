import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import MiiStage from './MiiStage.jsx';
import { sections } from '../data.js';
import { formatUptime } from '../utils/time.js';

const logLines = [
  '[INFO] Visitor connected...',
  '[ALERT] New talent detected...',
  '[SYS] Monitoring active...',
  '[TRACE] Portfolio session live...',
  '[OK] Analyst profile loaded...'
];

function formatSystemTime(date) {
  return date.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

function SidebarClock() {
  const [uptime, setUptime] = useState(0);
  const [systemTime, setSystemTime] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setUptime((value) => value + 1);
      setSystemTime(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <div className="mt-2 text-xs text-soc-green/70">
        STATUS: ONLINE | UPTIME: {formatUptime(uptime)}
      </div>
      <div className="mt-1 text-xs text-soc-green/70">[SYS TIME: {formatSystemTime(systemTime)}]</div>
    </>
  );
}

export default function Sidebar({ activeSection, onNavigate, miiAction, threatLevel }) {
  return (
    <aside className="soc-sidebar">
      <div className="border-b border-soc-green/20 p-5">
        <div className="text-xl font-bold tracking-[0.12em] text-soc-green">[sys] triages.dev</div>
        <SidebarClock />
        <div className={`threat-level threat-level-${threatLevel.toLowerCase()}`}>
          THREAT LEVEL: {threatLevel}
        </div>
      </div>

      <nav className="space-y-3 p-4">
        {sections.map((section) => {
          const Icon = section.icon;
          const active = activeSection === section.id;
          return (
            <button
              className={`nav-module ${active ? 'nav-module-active' : ''}`}
              key={section.id}
              onClick={() => onNavigate(section.id)}
            >
              <Icon size={18} />
              <span>
                <strong>{section.label}</strong>
                <small>{section.subtitle}</small>
              </span>
            </button>
          );
        })}
      </nav>

      <motion.div
        className="mii-console"
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <MiiStage action={miiAction} />
      </motion.div>

      <div className="mx-4 mb-4 mt-auto overflow-hidden border border-soc-green/20 bg-black/40 p-3">
        <div className="log-feed">
          <motion.div
            animate={{ y: ['0%', '-50%'] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          >
            {[...logLines, ...logLines].map((line, index) => (
              <div key={`${line}-${index}`}>{line}</div>
            ))}
          </motion.div>
        </div>
      </div>
    </aside>
  );
}
