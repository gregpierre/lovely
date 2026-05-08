import { BriefcaseBusiness, FolderKanban, LockKeyhole, Radar } from 'lucide-react';

export const sections = [
  {
    id: 'about',
    label: 'analyst dossier',
    route: '/analyst-dossier',
    subtitle: 'about me',
    icon: BriefcaseBusiness
  },
  {
    id: 'experience',
    label: 'threat intel',
    route: '/threat-intel',
    subtitle: 'experience',
    icon: Radar
  },
  {
    id: 'projects',
    label: 'case files',
    route: '/case-files',
    subtitle: 'projects',
    icon: FolderKanban
  },
  {
    id: 'contact',
    label: 'secure channel',
    route: '/secure-channel',
    subtitle: 'contact',
    icon: LockKeyhole
  }
];

export const incidents = [
  {
    id: 'INC-001',
    role: 'GRC INTERN',
    org: 'THE ASCEND COLLECTIVE',
    severity: 'HIGH',
    status: 'RESOLVED',
    duration: 'MAY 2025 - AUG 2025',
    analyst: 'Greg Pierre',
    actions: [
      'Reviewed platform risk, access control, encryption, and data protection gaps, building the control awareness useful for SOC Tier 1 alert triage and escalation',
      'Mapped security requirements to GDPR, FERPA, COPPA, ISO 27001, and SOC 2 controls, strengthening understanding of compliance-driven detection and evidence needs',
      'Documented incident response and breach notification workflows, including escalation paths and communication steps relevant to SOC operations',
      'Evaluated security controls across systems and processes, practicing risk-based prioritization for findings that would require monitoring, investigation, or remediation'
    ]
  },
  {
    id: 'INC-002',
    role: 'IOT CYBER DEFENSE INTERN',
    org: 'HYDROFICIENT SYSTEMS LTD',
    severity: 'CRITICAL',
    status: 'RESOLVED',
    duration: 'SEP 2025 - APR 2026',
    analyst: 'Greg Pierre',
    actions: [
      'Performed STRIDE threat modeling and simulated replay, spoofing, and MITM attack paths to identify events a SOC Tier 1 analyst would need to recognize and escalate',
      'Built a secure MQTT IoT data pipeline using Python, Docker, TLS 1.2+, and X.509 certificates, gaining hands-on visibility into authenticated sensor-to-cloud telemetry',
      'Validated detection and control behavior against simulated attacks, connecting IoT security events to investigation notes, control gaps, and audit-ready documentation'
    ]
  }
];

export const cases = [
  {
    id: 'CASE-001',
    title: 'SOC 2 CONTINUOUS COMPLIANCE MONITORING & AUTOMATED EVIDENCE PLATFORM',
    stamp: 'CASE CLOSED',
    outcome: 'Outcome: built a Python/SIEM workflow that maps security logs to SOC 2 controls and produces audit-ready evidence.',
    scope: 'cloud + endpoint logs | SOC 2 TSC | SSAE 18',
    problem: 'Manual SOC 2 evidence collection slows audit readiness and makes control monitoring harder to repeat.',
    result: 'Centralized security logs, mapped events to controls, and produced repeatable evidence outputs.',
    socRelevance: 'Shows alert context, log review, documentation, and evidence handling used in SOC Tier 1 workflows.',
    artifact: {
      type: 'sample triage note',
      lines: [
        'alert: repeated authentication failures followed by privileged group change',
        'triage: reviewed source, user, timestamp, event type, and related endpoint activity',
        'action: mapped evidence to access control requirements and marked for escalation review'
      ]
    },
    summary: 'Automated compliance monitoring and audit-ready evidence generation for simulated MSSP reporting.',
    tools: ['SOC 1', 'SOC 2', 'SIEM', 'Python', 'Dashboards', 'Audit Evidence'],
    bullets: [
      'Built an end-to-end SOC 1 / SOC 2 compliance automation pipeline simulating a multi-client MSSP environment with centralized log ingestion and monitoring',
      'Integrated cloud and endpoint security logs (authentication, privilege changes, system events) into a SIEM-based workflow for continuous compliance tracking',
      'Mapped security telemetry to SOC 2 Trust Services Criteria (Security, Availability, Confidentiality) and SSAE 18 SOC 1 controls, enabling automated audit readiness validation',
      'Developed a compliance dashboard and automated evidence generation system producing audit-ready outputs for simulated SOC reporting'
    ]
  },
  {
    id: 'CASE-002',
    title: 'SOC 1 SCOPING & CONTROL MAPPING FRAMEWORK (SSAE 18 ALIGNED)',
    stamp: 'CASE CLOSED',
    outcome: 'Outcome: built an SSAE 18-aligned control mapping model to speed SOC 1 onboarding, scoping, and gap review.',
    scope: 'access control | change management | processing integrity',
    problem: 'New client environments need clear scoping before controls, risks, and monitoring gaps can be reviewed.',
    result: 'Created a structured control matrix and risk model for faster onboarding and gap identification.',
    socRelevance: 'Connects system context, control gaps, and escalation notes to the way analysts document findings.',
    artifact: {
      type: 'sample control note',
      lines: [
        'scope: access control, change management, processing integrity',
        'triage: reviewed system process, control owner, evidence source, and missing proof',
        'action: documented gap severity and recommended follow-up evidence request'
      ]
    },
    summary: 'SOC 1 scoping, control mapping, and risk analysis framework for MSSP client onboarding.',
    tools: ['SSAE 18', 'SOC 1', 'Control Matrix', 'Risk Modeling', 'Audit Readiness'],
    bullets: [
      'Designed a SOC 1 audit scoping framework simulating MSSP client onboarding under SSAE 18 compliance requirements',
      'Built a control matrix mapping system processes to Access Control, Change Management, and Processing Integrity requirements',
      'Created a SOC-ready system description and risk model, including architecture, data flows, and third-party dependencies',
      'Performed risk-based control gap analysis aligned with SOC engagement planning and audit readiness workflows'
    ]
  },
  {
    id: 'EVID-001',
    title: 'SANITIZED ALERT TRIAGE NOTE',
    stamp: 'EVIDENCE',
    outcome: 'Outcome: captured a compact alert review flow that shows how a SOC Tier 1 analyst documents and escalates.',
    scope: 'authentication spike | endpoint review | escalation note',
    problem: 'Alert context is often lost when triage notes are too vague or too long.',
    result: 'Reduced the review to source, user, timestamp, and related activity before escalation.',
    socRelevance: 'Shows the exact style of note-taking and evidence handling a recruiter can ask about in an interview.',
    artifact: {
      type: 'sample evidence block',
      lines: [
        'alert: multiple failed logins followed by a successful login from a new host',
        'triage: checked source IP, account, time window, and endpoint activity',
        'action: documented pattern, preserved context, and marked for escalation'
      ]
    },
    summary: 'A short, sanitized evidence example formatted like a case file for recruiter review.',
    tools: ['Alert Triage', 'Documentation', 'Escalation', 'SOC Notes'],
    bullets: [
      'Reviewed an authentication event pattern and reduced it to the details needed for analyst handoff',
      'Captured source, account, time window, and endpoint context in a concise triage note',
      'Documented the action path in a way that matches real SOC evidence handling and escalation habits'
    ]
  },
  {
    id: 'TRIAGE-001',
    title: 'PUBLIC TRIAGE PROCESS WALKTHROUGH',
    stamp: 'TRIAGE',
    outcome: 'Outcome: showed a repeatable analyst workflow for reviewing, validating, and escalating an alert.',
    scope: 'alert validation | context gathering | escalation decision',
    problem: 'A clean triage process is what keeps a SOC from either missing a real issue or over-escalating noise.',
    result: 'Collected the minimum evidence needed to make a defendable decision and documented the next step.',
    socRelevance: 'This is the exact structure a Tier 1 analyst uses to separate signal from noise.',
    artifact: {
      type: 'sample triage flow',
      lines: [
        '1. confirm alert source, host, user, and timestamp',
        '2. check related events in the same window for supporting or contradicting context',
        '3. decide whether to close, monitor, or escalate with a note'
      ]
    },
    summary: 'A public triage walkthrough that matches the same case-file format as the rest of the project section.',
    tools: ['Triage', 'Alert Review', 'Documentation', 'Escalation'],
    bullets: [
      'Validated the source, account, time window, and related endpoint activity before taking action',
      'Looked for supporting telemetry that would either confirm the alert or reduce it to noise',
      'Recorded a short decision path that a recruiter can use as a discussion point in interview screening'
    ]
  },
  {
    id: 'QUERY-001',
    title: 'PUBLIC SIEM QUERY SAMPLE',
    stamp: 'QUERY',
    outcome: 'Outcome: shared a compact query example that shows how a SOC analyst would isolate suspicious authentication patterns.',
    scope: 'siem search | auth spikes | source review',
    problem: 'A useful query should be simple enough to explain but specific enough to surface suspicious patterns quickly.',
    result: 'Used a focused search pattern to review failed logins, new hosts, and the related time window together.',
    socRelevance: 'This is the kind of query logic a Tier 1 analyst can explain while triaging an alert.',
    artifact: {
      type: 'sample siem query',
      lines: [
        'search index=auth sourcetype=logon_event status=failure | stats count by user, src_ip, host',
        'where count > 5 | sort - count',
        'triage: compare the source, user, and host against other events in the same time window'
      ]
    },
    summary: 'A short, public SIEM query example kept in the same case-file format as the rest of the project section.',
    tools: ['SIEM', 'Query Logic', 'Authentication Review', 'Triage'],
    bullets: [
      'Reviewed failed authentication activity with a short query that surfaces repeated attempts by user and source',
      'Kept the search focused on the fields needed for analyst review instead of overcomplicating the output',
      'Linked the query logic to the same triage process used elsewhere in the portfolio so it stays interview-ready'
    ]
  }
];

export const directLinks = {
  linkedin: 'https://www.linkedin.com/in/pierregreg/',
  github: 'https://github.com/gregpierre',
  email: 'mailto:pierregreg0827@gmail.com',
  cv: '/Pierre%20Greg%20Resume.pdf',
  credly: 'https://www.credly.com/badges/d226423e-d342-4d4b-8d45-fa137d145730/'
};
