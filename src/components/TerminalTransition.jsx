import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { sections } from '../data.js';

const responses = {
  help: [
    'Commands: help, whoami, hire greg, sudo hire greg, clear, skills, certs, contact, cv, coffee, nmap greg, threat hunt, soc drill, joke, fortune, ping, tea'
  ],
  whoami: ['visitor // recruiter access granted'],
  'hire greg': ['Recruiter signal received. Greg is ready for a SOC Tier 1 conversation.'],
  'sudo hire greg': ['privilege escalation accepted'],
  skills: ['SOC | SIEM | Python | Incident Response | GRC | IoT Security | Docker | Wireshark | Nmap'],
  certs: ['Security+ verified', 'CySA+ in progress'],
  contact: ['Open Secure Channel section for contact info'],
  cv: ['CV link ready in recruiter quick actions.'],
  coffee: ['Analyst fuel level restored.'],
  'nmap greg': ['PORT 22: github', 'PORT 80: portfolio', 'PORT 443: linkedin', 'PORT 587: email'],
  joke: ['why did the alert get promoted? it had excellent escalation potential.'],
  fortune: ['your next false positive will arrive with suspicious confidence.'],
  ping: ['pong // terminal latency stable'],
  tea: ['brew status: optional, but the analyst is already caffeinated']
};

const threatScenarios = [
  {
    prompt: 'mini-game armed: identify the suspicious host from the log trail',
    options: ['ws-17', 'printer-04', 'hr-laptop'],
    answer: '1',
    success: [
      'threat hunt complete: suspicious workstation confirmed',
      'evidence preserved: repeated auth failures, new host login, escalation note saved'
    ],
    failure: 'not the target host. try `1` for ws-17 or type `hint` for a clue.',
    hint: 'look for the workstation with the failed logins followed by a new host login.'
  },
  {
    prompt: 'log clue: one account logged in from toronto and singapore within 11 minutes.',
    options: ['impossible travel', 'printer spooler abuse', 'usb exfiltration'],
    answer: '1',
    success: ['correct: impossible travel stands out as the primary suspicious indicator.'],
    failure: 'that does not match the travel pattern. try again or type `hint`.',
    hint: 'think about account logins across two distant geographies in a short time.'
  },
  {
    prompt: 'proxy logs show a workstation hitting one domain every 60 seconds.',
    options: ['dns beaconing', 'fileless ransomware', 'help desk sync'],
    answer: '1',
    success: ['correct: periodic outbound requests are consistent with beaconing behavior.'],
    failure: 'that is not the pattern we are seeing. try again.',
    hint: 'regular timing is the key signal here.'
  },
  {
    prompt: 'endpoint log: powershell ran with an encoded command on HR-LAPTOP-04.',
    options: ['encoded PowerShell', 'printer maintenance', 'browser cache cleanup'],
    answer: '1',
    success: ['correct: encoded PowerShell is a classic hunt indicator.'],
    failure: 'that is not the suspicious process we want. try again.',
    hint: 'look for obfuscation in the command line.'
  },
  {
    prompt: 'office document spawned rundll32 before a user opened the file.',
    options: ['malicious macro chain', 'windows update', 'vpn reconnect'],
    answer: '1',
    success: ['correct: the parent-child chain suggests a malicious macro execution path.'],
    failure: 'that is not the suspicious chain. try again.',
    hint: 'the parent application matters more than the child process here.'
  },
  {
    prompt: 'logs show smb connections from finance-02 to dc-01 after hours.',
    options: ['lateral movement', 'time sync issue', 'printer discovery'],
    answer: '1',
    success: ['correct: unusual SMB activity between endpoints and a domain controller suggests movement.'],
    failure: 'that does not fit the pattern. try again.',
    hint: 'look at the destination and the timing.'
  },
  {
    prompt: 'scheduled task named update-check appears after the first alert.',
    options: ['persistence', 'driver install', 'keyboard layout change'],
    answer: '1',
    success: ['correct: a new scheduled task can indicate persistence.'],
    failure: 'that is not the likely technique. try again.',
    hint: 'this is a common way to survive reboot.'
  },
  {
    prompt: 'rdp attempts hit 12 accounts from one external ip in 4 minutes.',
    options: ['password spray', 'patch deployment', 'cloud backup'],
    answer: '1',
    success: ['correct: high-volume distributed login attempts point to spraying.'],
    failure: 'that is not the right pattern. try again.',
    hint: 'many accounts, one source, short window.'
  },
  {
    prompt: 'security tool flags new local admin group membership for a standard user.',
    options: ['privilege escalation', 'dns cache refresh', 'clock drift'],
    answer: '1',
    success: ['correct: unexpected admin membership is a privilege escalation indicator.'],
    failure: 'that is not the right interpretation. try again.',
    hint: 'watch for rights that should not have been granted.'
  },
  {
    prompt: 'edr sees lsass access followed by credential dump artifacts.',
    options: ['credential theft', 'disk defrag', 'browser update'],
    answer: '1',
    success: ['correct: lsass access is a strong credential-theft signal.'],
    failure: 'that is not the right behavior. try again.',
    hint: 'think about secrets stored in memory.'
  },
  {
    prompt: 'cloud logs show token reuse from two regions and one impossible device id.',
    options: ['session hijack', 'calendar sync', 'email archiving'],
    answer: '1',
    success: ['correct: token reuse across odd contexts can indicate session hijack.'],
    failure: 'that is not the likely issue. try again.',
    hint: 'the same token should not behave like this from two places.'
  },
  {
    prompt: 'a user uploaded a large encrypted archive to a paste site.',
    options: ['data exfiltration', 'media upload', 'software patch'],
    answer: '1',
    success: ['correct: the upload pattern is consistent with data exfiltration.'],
    failure: 'that is not the likely issue. try again.',
    hint: 'look at the destination and the file type.'
  },
  {
    prompt: 'mfa push notifications repeated 18 times in 5 minutes.',
    options: ['mfa fatigue attack', 'password reset', 'printer error'],
    answer: '1',
    success: ['correct: repeated pushes can be used to wear down a user.'],
    failure: 'that is not the right call. try again.',
    hint: 'the goal is often to get the user to approve by accident.'
  },
  {
    prompt: 'mail rules forwarded finance mail to an external address.',
    options: ['mailbox compromise', 'calendar invite', 'newsletter cleanup'],
    answer: '1',
    success: ['correct: forwarding rules to an external domain are suspicious.'],
    failure: 'that is not the right issue. try again.',
    hint: 'look for a rule that silently exports mail.'
  },
  {
    prompt: 'a usb device mounted right before an unusual file copy burst.',
    options: ['removable media exfiltration', 'driver install', 'time sync'],
    answer: '1',
    success: ['correct: removable media plus file copy burst is a strong exfil pattern.'],
    failure: 'that is not the best match. try again.',
    hint: 'watch the sequence: mount, then copy.'
  },
  {
    prompt: 'wmic.exe spawned powershell with remote host parameters.',
    options: ['wmi remote execution', 'desktop wallpaper change', 'backup rotation'],
    answer: '1',
    success: ['correct: WMI can be used for remote execution and lateral movement.'],
    failure: 'that does not match the process chain. try again.',
    hint: 'look at the parent process and remote parameters.'
  },
  {
    prompt: 'service creation used a random name and pointed to temp executable path.',
    options: ['service persistence', 'font install', 'browser sync'],
    answer: '1',
    success: ['correct: suspicious service creation often indicates persistence.'],
    failure: 'that is not the right technique. try again.',
    hint: 'check service name randomness and the path location.'
  },
  {
    prompt: 'dns queries stayed at exactly 60 seconds and one subdomain kept changing.',
    options: ['beaconing', 'certificate renewal', 'printer discovery'],
    answer: '1',
    success: ['correct: fixed-interval DNS queries are beacon-like behavior.'],
    failure: 'that is not the right read. try again.',
    hint: 'regular intervals are the tell.'
  },
  {
    prompt: 'service account logged in from a workstation it never used before.',
    options: ['credential abuse', 'scheduled patching', 'clock skew'],
    answer: '1',
    success: ['correct: service account use from a new system can indicate abuse.'],
    failure: 'that is not the likely explanation. try again.',
    hint: 'service accounts should be predictable about where they appear.'
  },
  {
    prompt: 'a certificate mismatch showed up in tls logs during a normal sensor flow.',
    options: ['possible interception', 'weather drift', 'disk cleanup'],
    answer: '1',
    success: ['correct: a certificate mismatch can point to interception or misconfiguration.'],
    failure: 'that is not the best match. try again.',
    hint: 'trust broke somewhere in the chain.'
  }
];

const socScenarios = [
  {
    prompt: 'soc drill: a user reports a phishing email from finance.',
    options: ['quarantine the message and preserve headers', 'ignore it', 'reply to the sender'],
    answer: '1',
    success: ['correct: quarantine first, preserve evidence, then investigate further.'],
    failure: 'that would not be the first containment step. try again.',
    hint: 'contain the mail and keep the metadata.'
  },
  {
    prompt: 'soc drill: impossible travel alert on a privileged account.',
    options: ['review sign-in logs and verify legitimacy', 'delete the account immediately', 'turn off the laptop only'],
    answer: '1',
    success: ['correct: confirm the login trail before taking heavier action.'],
    failure: 'that is not the right first move. try again.',
    hint: 'verify context before escalation decisions.'
  },
  {
    prompt: 'soc drill: edr flags obfuscated powershell on an endpoint.',
    options: ['isolate the host and collect triage data', 'close the alert with no notes', 'reboot the machine only'],
    answer: '1',
    success: ['correct: isolate first, then preserve the evidence path.'],
    failure: 'that is not the best containment step. try again.',
    hint: 'contain the machine and preserve context.'
  },
  {
    prompt: 'soc drill: repeated vpn password spray from one source.',
    options: ['lock or protect the account and check geo/context', 'ignore and wait for the next alert', 'change the firewall wallpaper'],
    answer: '1',
    success: ['correct: account protection plus context review is the right response.'],
    failure: 'that would not be the right response. try again.',
    hint: 'protect the account and confirm legitimacy.'
  },
  {
    prompt: 'soc drill: a new iam key was created outside the change window.',
    options: ['verify change request and revoke if unauthorized', 'keep it because new is good', 'email the key to the team'],
    answer: '1',
    success: ['correct: confirm authorization before allowing the key to remain.'],
    failure: 'that is not the correct control response. try again.',
    hint: 'compare the action against the change window.'
  },
  {
    prompt: 'soc drill: malware hash matched an IOC from threat intel.',
    options: ['isolate endpoint and block the hash', 'mark resolved with no follow-up', 'rename the file only'],
    answer: '1',
    success: ['correct: containment and blocking are the right first actions.'],
    failure: 'that is not sufficient response. try again.',
    hint: 'contain before cleanup.'
  },
  {
    prompt: 'soc drill: a suspicious login appeared from a new country.',
    options: ['check device posture and revoke tokens if needed', 'send the alert to finance', 'wait until next week'],
    answer: '1',
    success: ['correct: validate session and protect the account.'],
    failure: 'that is not the right response. try again.',
    hint: 'session and token health matter here.'
  },
  {
    prompt: 'soc drill: external upload volume spiked during business hours.',
    options: ['review DLP and block if exfiltration is confirmed', 'close the ticket because it is daytime', 'disable all laptops'],
    answer: '1',
    success: ['correct: DLP review plus evidence collection is the right path.'],
    failure: 'that would not answer the alert. try again.',
    hint: 'focus on data movement and policy.'
  },
  {
    prompt: 'soc drill: user mailbox received a forwarding rule to an external domain.',
    options: ['remove the rule and review mailbox audit logs', 'leave it because automation is useful', 'archive the mailbox immediately'],
    answer: '1',
    success: ['correct: remove the rule and inspect the mailbox history.'],
    failure: 'that is not the best response. try again.',
    hint: 'look for silent mail diversion.'
  },
  {
    prompt: 'soc drill: a workstation began beaconing to a strange domain.',
    options: ['block the domain and hunt for sibling hosts', 'only rename the alert', 'clear the browser cache'],
    answer: '1',
    success: ['correct: block and broaden the hunt to the rest of the fleet.'],
    failure: 'that is not enough. try again.',
    hint: 'contain then hunt for related activity.'
  },
  {
    prompt: 'soc drill: a standard user suddenly appeared in local admins.',
    options: ['verify the change request and roll back if unauthorized', 'assume it was intentional', 'upgrade the mouse driver'],
    answer: '1',
    success: ['correct: confirm authorization and revert the privilege change if needed.'],
    failure: 'that is not the right response. try again.',
    hint: 'privileges should map to approved change.'
  },
  {
    prompt: 'soc drill: endpoint logs show suspicious remote WMI use.',
    options: ['isolate the host and collect artifacts', 'delete the logs only', 'send a calendar invite'],
    answer: '1',
    success: ['correct: isolate first and preserve telemetry for the investigation.'],
    failure: 'that is not the proper response. try again.',
    hint: 'containment and evidence both matter.'
  },
  {
    prompt: 'soc drill: a log source stopped reporting to the SIEM.',
    options: ['verify agent health and note the monitoring gap', 'ignore because silence is golden', 'turn off all alerts'],
    answer: '1',
    success: ['correct: confirm telemetry health before assuming no events occurred.'],
    failure: 'that is not a safe response. try again.',
    hint: 'a blind spot is itself an incident detail.'
  },
  {
    prompt: 'soc drill: the help desk found a suspicious archive on a shared drive.',
    options: ['preserve the file and review access logs', 'download it to personal email', 'rename it and move on'],
    answer: '1',
    success: ['correct: preserve and trace access before touching the evidence more.'],
    failure: 'that is not the right handling. try again.',
    hint: 'treat the file like evidence first.'
  },
  {
    prompt: 'soc drill: multiple failed logins hit a service account overnight.',
    options: ['review the source and rotate credentials if abuse is likely', 'ignore because services do not get tired', 'disable the SIEM'],
    answer: '1',
    success: ['correct: investigate source and protect the account as needed.'],
    failure: 'that is not the correct response. try again.',
    hint: 'service accounts should be highly predictable.'
  },
  {
    prompt: 'soc drill: a suspicious email rule forwarded messages externally.',
    options: ['remove the rule and reset credentials if compromised', 'tell the user to keep using it', 'forward one more test email'],
    answer: '1',
    success: ['correct: remove the rule and verify account integrity.'],
    failure: 'that is not the correct response. try again.',
    hint: 'mailbox persistence is the issue.'
  },
  {
    prompt: 'soc drill: a phishing report came with matching sender lookalike domains.',
    options: ['block the domains and update the detection list', 'ignore because the logo looks fine', 'reply asking for more phishing'],
    answer: '1',
    success: ['correct: block and feed the new indicators into detection.'],
    failure: 'that is not a strong response. try again.',
    hint: 'treat lookalike domains as indicators.'
  },
  {
    prompt: 'soc drill: an endpoint showed signs of credential dumping.',
    options: ['isolate the host and force password review', 'keep it online for testing', 'hide the alert'],
    answer: '1',
    success: ['correct: contain the endpoint and protect accounts quickly.'],
    failure: 'that is not the right posture. try again.',
    hint: 'memory secrets can be compromised fast.'
  },
  {
    prompt: 'soc drill: suspicious cloud activity used a token from two places.',
    options: ['revoke the token and review auth logs', 'rename the cloud bucket', 'wait for it to self-correct'],
    answer: '1',
    success: ['correct: revoke the session and review auth events.'],
    failure: 'that is not the right response. try again.',
    hint: 'session invalidation is the immediate control.'
  },
  {
    prompt: 'soc drill: a laptop plugged in a usb device before file copying.',
    options: ['preserve evidence and check removable-media policy', 'approve the transfer automatically', 'rebuild the keyboard layout'],
    answer: '1',
    success: ['correct: document and investigate removable-media handling.'],
    failure: 'that is not the right response. try again.',
    hint: 'sequence matters: device attach then copy.'
  },
  {
    prompt: 'soc drill: a mailbox rule silently removed security alerts.',
    options: ['restore alert routing and inspect mailbox permissions', 'leave the rule to reduce noise', 'change the wallpaper'],
    answer: '1',
    success: ['correct: restore the alerts and check for mailbox abuse.'],
    failure: 'that is not the right response. try again.',
    hint: 'alert diversion is the key risk.'
  },
  {
    prompt: 'soc drill: a domain controller saw unusual admin logons.',
    options: ['trace the source host and review privilege use', 'close as expected behavior', 'block DNS entirely'],
    answer: '1',
    success: ['correct: trace the source and verify the admin activity.'],
    failure: 'that is not the correct response. try again.',
    hint: 'origin tracking is the first step.'
  }
];

function normalizeCommand(value) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function pickScenario(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export default function TerminalTransition({
  activeSection,
  expanded,
  onCommand,
  onToggleExpanded
}) {
  const section = sections.find((item) => item.id === activeSection);
  const [entry, setEntry] = useState('');
  const [history, setHistory] = useState([]);
  const [activeGame, setActiveGame] = useState(null);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const bottomRef = useRef(null);
  const currentRoute = section?.route || '/';
  const visibleHistory = useMemo(() => history.slice(-8), [history]);

  function pushHistory(command, output) {
    setHistory((items) => [...items, { command, output }].slice(-12));
  }

  function startGame(type, scenarios) {
    const scenario = pickScenario(scenarios);
    setActiveGame({ type, scenario });
    pushHistory(type === 'hunt' ? 'threat hunt' : 'soc drill', [
      scenario.prompt,
      ...scenario.options.map((option, index) => `${index + 1}) ${option}`),
      'type `hint` for a clue, or `clear` to exit'
    ]);
    setEntry('');
  }

  function submitCommand(rawCommand) {
    const command = normalizeCommand(rawCommand);
    if (!command) return;

    if (command === 'clear') {
      setHistory([]);
      setEntry('');
      setActiveGame(null);
      return;
    }

    if (activeGame) {
      const { scenario } = activeGame;

      if (command === 'hint') {
        pushHistory(rawCommand.trim(), [scenario.hint || 'no hint available']);
        setEntry('');
        return;
      }

      if (command === scenario.answer) {
        pushHistory(rawCommand.trim(), scenario.success);
        setActiveGame(null);
        setEntry('');
        return;
      }

      if (command === 'exit' || command === 'abort') {
        pushHistory(rawCommand.trim(), ['drill exited']);
        setActiveGame(null);
        setEntry('');
        return;
      }

      pushHistory(rawCommand.trim(), [scenario.failure]);
      setEntry('');
      return;
    }

    if (command === 'threat hunt' || command === 'hunt') {
      startGame('hunt', threatScenarios);
      return;
    }

    if (command === 'soc drill' || command === 'soc game' || command === 'drill') {
      startGame('soc', socScenarios);
      return;
    }

    const output = responses[command] || [`command not found: ${command}`];
    setHistory((items) => [...items, { command: rawCommand.trim(), output }].slice(-12));
    setEntry('');
    onCommand?.(command);
  }

  function handleSubmit(event) {
    event.preventDefault();
    submitCommand(entry);
  }

  useLayoutEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [history, activeGame, entry, expanded]);

  useEffect(() => {
    function handleGlobalKeyDown(event) {
      const target = event.target;
      const editing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;

      if (editing || event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === 'Enter') {
        inputRef.current?.focus();
        return;
      }

      if (event.key === 'Backspace') {
        setEntry((value) => value.slice(0, -1));
        inputRef.current?.focus();
        event.preventDefault();
        return;
      }

      if (event.key.length === 1) {
        setEntry((value) => `${value}${event.key}`);
        inputRef.current?.focus();
        event.preventDefault();
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <motion.div
      key={activeSection}
      className={`terminal-transition ${expanded ? 'terminal-transition-expanded' : ''}`}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
      onMouseDown={() => inputRef.current?.focus()}
    >
      <div className="terminal-topline">
        <div className="terminal-route">&gt; cd {currentRoute}</div>
        <button
          className="terminal-toggle"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleExpanded?.();
          }}
          aria-pressed={expanded}
        >
          {expanded ? '[ minimize ]' : '[ expand ]'}
        </button>
      </div>
      {activeGame && (
        <div className={`terminal-state terminal-state-${activeGame.type}`}>
          {activeGame.type === 'hunt' ? 'threat hunt active' : 'soc drill active'}
        </div>
      )}

      <div ref={bodyRef} className="terminal-body" aria-live="polite">
        {visibleHistory.length > 0 && (
          <div className="terminal-history">
            {visibleHistory.map((item, index) => (
              <div key={`${item.command}-${index}`} className="terminal-history-entry">
                <div>&gt; {item.command}</div>
                {item.output.map((line) => (
                  <div className="terminal-output" key={line}>
                    {line}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        <form className="terminal-command" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="portfolio-command">
            Portfolio command terminal
          </label>
          <span>&gt;</span>
          <input
            id="portfolio-command"
            ref={inputRef}
            value={entry}
            onChange={(event) => setEntry(event.target.value)}
            spellCheck="false"
            autoComplete="off"
            aria-label="Portfolio command terminal"
          />
          <span className="terminal-cursor">_</span>
        </form>
        <div ref={bottomRef} />
      </div>
    </motion.div>
  );
}
