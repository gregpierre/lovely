import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { directLinks, incidents } from '../data.js';
import ModalShell from '../components/ModalShell.jsx';

export default function Experience({ selectedIncident, setSelectedIncident, setMiiAction, setThreatLevel }) {
  return (
    <section className="content-section">
      <div className="section-kicker">threat intel</div>
      <h1>experience / incident queue</h1>
      <p className="section-copy">
        Practical SOC Tier 1 preparation, GRC work, IoT security testing, and incident response experience
        organized for quick recruiter review.
      </p>

      <div className="cert-row experience-cert-row">
        <a href={directLinks.credly} target="_blank" rel="noreferrer" className="cert-card">
          <strong>Security+</strong>
          <span>verified</span>
        </a>
        <div className="cert-card">
          <strong>CySA+</strong>
          <span>in progress</span>
          <div className="progress-shell">
            <div style={{ width: '30%' }} />
          </div>
        </div>
      </div>

      <div className="incident-table">
        {incidents.map((incident, index) => (
          <motion.button
            key={incident.id}
            className="incident-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            onMouseEnter={() => setThreatLevel('ELEVATED')}
            onMouseLeave={() => setThreatLevel('LOW')}
            onClick={() => {
              setSelectedIncident(incident);
              setMiiAction('file');
            }}
          >
            <span>{incident.id}</span>
            <strong>{incident.role}</strong>
            <span>{incident.org}</span>
            <span className={`severity severity-${incident.severity.toLowerCase().replace(' ', '-')}`}>
              SEVERITY: {incident.severity}
            </span>
            <span>STATUS: {incident.status}</span>
            <span>{incident.duration}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedIncident && (
          <ModalShell
            title={`${selectedIncident.id} INCIDENT REPORT`}
            closeLabel="CLOSE TICKET"
            onClose={() => setSelectedIncident(null)}
          >
            <div className="field-grid">
              <span>INCIDENT ID:</span>
              <strong>{selectedIncident.id}</strong>
              <span>ASSIGNED ANALYST:</span>
              <strong>{selectedIncident.analyst}</strong>
              <span>ORGANIZATION:</span>
              <strong>{selectedIncident.org}</strong>
              <span>DURATION:</span>
              <strong>{selectedIncident.duration}</strong>
              <span>SEVERITY:</span>
              <strong>{selectedIncident.severity}</strong>
              <span>STATUS:</span>
              <strong>{selectedIncident.status}</strong>
            </div>

            <h3 className="modal-subhead">ACTIONS TAKEN:</h3>
            <ol className="numbered-actions">
              {selectedIncident.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ol>
          </ModalShell>
        )}
      </AnimatePresence>
    </section>
  );
}
