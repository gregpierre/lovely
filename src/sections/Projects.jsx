import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cases, directLinks } from '../data.js';
import ModalShell from '../components/ModalShell.jsx';

export default function Projects({ selectedCase, setSelectedCase, setMiiAction, setThreatLevel }) {
  return (
    <section className="content-section">
      <div className="section-kicker">case files</div>
      <h1>projects / case archive</h1>
      <p className="section-copy">
        SIEM workflows, compliance automation, control mapping, and audit-ready monitoring projects.
      </p>

      <div className="case-grid">
        {cases.map((caseFile, index) => (
          <motion.button
            className="case-card"
            key={caseFile.id}
            initial={{ opacity: 0, rotateX: -12, y: 24 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onMouseEnter={() => {
              setMiiAction('inspect');
              setThreatLevel('ELEVATED');
            }}
            onMouseLeave={() => {
              setMiiAction('active');
              setThreatLevel('LOW');
            }}
            onClick={() => {
              setSelectedCase(caseFile);
              setMiiAction('inspect');
            }}
          >
            <span className="folder-tab">{caseFile.id}</span>
            <span className={`classification classification-${caseFile.stamp.toLowerCase()}`}>{caseFile.stamp}</span>
            <strong>{caseFile.title}</strong>
            <div className="case-scan">
              <p>
                <span>scope</span>
                {caseFile.scope}
              </p>
              <p>
                <span>problem</span>
                {caseFile.problem}
              </p>
              <p>
                <span>result</span>
                {caseFile.result}
              </p>
              <p>
                <span>soc relevance</span>
                {caseFile.socRelevance}
              </p>
            </div>
            <span className="case-outcome">{caseFile.outcome}</span>
            <span>{caseFile.summary}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedCase && (
          <ModalShell
            title={`${selectedCase.id} CASE FILE`}
            closeLabel="CLOSE FILE"
            onClose={() => setSelectedCase(null)}
          >
            <motion.div
              initial={{ rotateX: -18, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <div className="field-grid">
                <span>CLASSIFICATION:</span>
                <strong>INTERNAL</strong>
                <span>TOOLS USED:</span>
                <div className="tag-row">
                  {selectedCase.tools.map((tool) => (
                    <span className="tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="modal-subhead">CASE SUMMARY:</h3>
              <ul className="case-bullets">
                {selectedCase.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <h3 className="modal-subhead">SAMPLE ARTIFACT:</h3>
              <div className="sample-artifact">
                <span>{selectedCase.artifact.type}</span>
                {selectedCase.artifact.lines.map((line) => (
                  <code key={line}>{line}</code>
                ))}
              </div>

              <h3 className="modal-subhead">EVIDENCE:</h3>
              <a className="primary-button inline-flex" href={directLinks.github} target="_blank" rel="noreferrer">
                OPEN GITHUB
              </a>
            </motion.div>
          </ModalShell>
        )}
      </AnimatePresence>
    </section>
  );
}
