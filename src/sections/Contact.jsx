import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { directLinks } from '../data.js';

export default function Contact({ setMiiAction }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    setMiiAction('celebrate');
  }

  return (
    <section className="content-section">
      <div className="section-kicker">secure channel</div>
      <h1>encrypted transmission terminal</h1>

      <motion.form
        className="contact-terminal"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2>secure channel established - end-to-end encrypted</h2>
        <label>
          &gt; sender identification:
          <input required name="name" autoComplete="name" />
        </label>
        <label>
          &gt; transmission source:
          <input required type="email" name="email" autoComplete="email" />
        </label>
        <label>
          &gt; message payload:
          <textarea required name="message" rows="7" />
        </label>
        <label>
          &gt; subject override:
          <input readOnly value="[SECURE TRANSMISSION] - Opportunity for Analyst Pierre" />
        </label>
        <button className="primary-button" type="submit">
          transmit message
        </button>
        {sent && (
          <motion.div className="transmission-ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            transmission received - analyst pierre will respond within 24 hours
          </motion.div>
        )}
      </motion.form>

      <div className="terminal-links">
        <a href={directLinks.cv} target="_blank" rel="noreferrer">
          &gt; connect --cv -&gt; open Pierre Greg Resume.pdf
        </a>
        <a href={directLinks.linkedin} target="_blank" rel="noreferrer">
          &gt; connect --linkedin -&gt; https://www.linkedin.com/in/pierregreg/
        </a>
        <a href={directLinks.github} target="_blank" rel="noreferrer">
          &gt; connect --github -&gt; https://github.com/gregpierre
        </a>
        <a href={directLinks.email}>
          &gt; connect --email -&gt; pierregreg0827@gmail.com
        </a>
      </div>
    </section>
  );
}
