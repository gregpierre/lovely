import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BootScreen from './components/BootScreen.jsx';
import Confetti from './components/Confetti.jsx';
import CrosshairCursor from './components/CrosshairCursor.jsx';
import RecruiterLinks from './components/RecruiterLinks.jsx';
import Sidebar from './components/Sidebar.jsx';
import TerminalTransition from './components/TerminalTransition.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';

const sectionComponents = {
  about: About,
  experience: Experience,
  projects: Projects,
  contact: Contact
};

export default function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [miiAction, setMiiActionState] = useState('wave');
  const [threatLevel, setThreatLevel] = useState('LOW');
  const [terminalExpanded, setTerminalExpanded] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [selectedCase, setSelectedCase] = useState(null);
  const [hireAlert, setHireAlert] = useState(false);
  const lastMouse = useRef({ x: 0, y: 0, at: Date.now() });
  const lastMotionAction = useRef(0);
  const miiActionRef = useRef('wave');
  const mainRef = useRef(null);
  const actionTimeout = useRef(null);

  const setMiiAction = useCallback((value) => {
    setMiiActionState((current) => {
      const next = typeof value === 'function' ? value(current) : value;
      miiActionRef.current = next;
      return current === next ? current : next;
    });
  }, []);

  function setTemporaryMiiAction(action, duration = 1200, fallback = 'active') {
    window.clearTimeout(actionTimeout.current);
    setMiiAction(action);
    actionTimeout.current = window.setTimeout(() => setMiiAction(fallback), duration);
  }

  function playUnlockCue() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(520, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.08);
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.16);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.17);
      oscillator.onended = () => context.close();
    } catch {
      // Browsers can block Web Audio until the visitor interacts with the page.
    }
  }

  useEffect(() => () => window.clearTimeout(actionTimeout.current), []);

  useEffect(() => {
    const idleCheck = window.setInterval(() => {
      if (Date.now() - lastMouse.current.at > 5000 && miiActionRef.current !== 'idle') {
        setMiiAction('idle');
      }
    }, 1200);
    return () => window.clearInterval(idleCheck);
  }, []);

  useEffect(() => {
    function onMouseMove(event) {
      const dx = event.clientX - lastMouse.current.x;
      const dy = event.clientY - lastMouse.current.y;
      const distance = Math.hypot(dx, dy);
      const elapsed = Math.max(Date.now() - lastMouse.current.at, 1);
      lastMouse.current = { x: event.clientX, y: event.clientY, at: Date.now() };

      if (distance / elapsed > 1.6 && Date.now() - lastMotionAction.current > 500) {
        lastMotionAction.current = Date.now();
        setTemporaryMiiAction('fast', 900);
      } else {
        setMiiAction((current) => (current === 'idle' ? 'active' : current));
      }
    }

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  function triggerHireSequence() {
    setHireAlert(true);
    setTemporaryMiiAction('celebrate', 3000, 'wave');
    setActiveSection('contact');
    window.setTimeout(() => {
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
    window.setTimeout(() => setHireAlert(false), 3000);
  }

  function handleTerminalCommand(command) {
    if (command === 'sudo hire greg') {
      triggerHireSequence();
      return;
    }

    if (command === 'contact' || command === 'cv') {
      navigate('contact');
    }
  }

  function navigate(sectionId) {
    setActiveSection(sectionId);
    setTemporaryMiiAction(sectionId === 'contact' ? 'wave' : 'point', 1300);
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function finishBoot() {
    setTemporaryMiiAction('celebrate', 1700, 'wave');
    window.setTimeout(() => {
      setBootComplete(true);
      playUnlockCue();
    }, 650);
    window.setTimeout(() => setMiiAction('active'), 2400);
  }

  const ActiveSection = sectionComponents[activeSection];

  return (
    <div className="app-shell">
      <div className="grid-overlay" />
      <div className="scanline-overlay" />
      <CrosshairCursor />
      <Confetti active={hireAlert} />

      <AnimatePresence>{!bootComplete && <BootScreen onComplete={finishBoot} />}</AnimatePresence>

      {hireAlert && (
        <motion.div
          className="critical-banner"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
        >
          CRITICAL ALERT: TALENT ACQUIRED - INITIATING HIRE SEQUENCE
        </motion.div>
      )}

      <Sidebar
        activeSection={activeSection}
        onNavigate={navigate}
        miiAction={miiAction}
        threatLevel={threatLevel}
      />

      <main ref={mainRef} className="main-console">
        <header className="main-header">
          <RecruiterLinks />
        </header>
        <TerminalTransition
          activeSection={activeSection}
          expanded={terminalExpanded}
          onCommand={handleTerminalCommand}
          onToggleExpanded={() => setTerminalExpanded((value) => !value)}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
            transition={{ duration: 0.35 }}
          >
            <ActiveSection
              selectedIncident={selectedIncident}
              setSelectedIncident={setSelectedIncident}
              selectedCase={selectedCase}
              setSelectedCase={setSelectedCase}
              setMiiAction={setMiiAction}
              setThreatLevel={setThreatLevel}
            />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
