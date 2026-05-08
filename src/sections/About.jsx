import React from 'react';
import { motion } from 'framer-motion';
const arsenal = [
  'SOC Tier 1',
  'SIEM Workflows',
  'Incident Response',
  'GRC',
  'IoT Security',
  'Python',
  'Bash',
  'SQL',
  'Nmap',
  'Wireshark',
  'Scapy',
  'Docker',
  'Git',
  'TLS/PKI',
  'MQTT',
  'Linux',
  'Windows',
  'STRIDE Threat Modeling',
  'ISO 27001',
  'SOC 2 Controls',
  'NIST',
  'SSAE 18'
];

const coreFit = [
  'SOC Tier 1',
  'Security+',
  'CySA+ in progress',
  'SIEM',
  'Incident Response',
  'Python',
  'Wireshark',
  'Nmap'
];

const profileFacts = [
  ['role target', 'SOC Tier 1 analyst'],
  ['location', 'Orlando, FL'],
  ['certs', 'Security+ | CySA+ in progress']
];

const socWorkflow = ['detect', 'triage', 'investigate', 'document', 'escalate'];

const learningStack = [
  { name: 'CySA+', note: 'exam prep' },
  { name: 'TryHackMe', note: 'hands-on labs' },
  { name: 'Blue Team Labs', note: 'defensive practice' },
  { name: 'Splunk/ELK', note: 'siem workflow' },
  { name: 'Security Onion', note: 'network monitoring' }
];

export default function About() {
  return (
    <section className="content-section about-section">
      <div className="section-kicker">analyst dossier</div>
      <p className="value-statement">
        Security+ certified aspiring SOC Tier 1 analyst focused on alert triage, documentation,
        and practical security operations work.
      </p>
      <p className="availability-line">
        seeking SOC Tier 1, cybersecurity analyst, and security operations internship or entry-level roles.
      </p>
      <p className="tooling-depth">
        tooling depth: Splunk/ELK searches, Security Onion review, TryHackMe labs, and blue-team practice built
        around evidence collection and escalation.
      </p>

      <div className="core-fit-panel" aria-label="Core recruiter fit">
        <span>core fit:</span>
        {coreFit.map((item) => (
          <strong key={item}>{item}</strong>
        ))}
      </div>

      <div className="soc-workflow" aria-label="SOC workflow">
        <span>soc workflow:</span>
        {socWorkflow.map((step, index) => (
          <React.Fragment key={step}>
            <strong>{step}</strong>
            {index < socWorkflow.length - 1 && <em aria-hidden="true">-&gt;</em>}
          </React.Fragment>
        ))}
      </div>

      <div className="dossier-layout">
        <motion.div
          className="analyst-photo"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="photo-silhouette">GP</div>
          <div className="profile-snapshot">
            {profileFacts.map(([label, value]) => (
              <p key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="dossier-fields"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="mission-briefing">
            <h2>professional summary:</h2>
            <p>
              Greg Pierre is building toward SOC Tier 1 work with hands-on experience across incident
              response, GRC, IoT security, Python, Docker, Wireshark, Nmap, and STRIDE threat modeling.
            </p>
          </div>

          <div className="focus-grid">
            <div>
              <span>specializations:</span>
              <strong>SOC operations, IoT security, GRC, compliance</strong>
            </div>
          </div>

          <div className="arsenal-panel">
            <div className="learning-stack" aria-label="Currently learning">
              <span>currently learning:</span>
              {learningStack.map((item) => (
                <div className="learning-item" key={item.name}>
                  <strong>{item.name}</strong>
                  <small>{item.note}</small>
                </div>
              ))}
            </div>
            <h2>technical toolkit:</h2>
            <div className="arsenal-tags">
              {arsenal.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
