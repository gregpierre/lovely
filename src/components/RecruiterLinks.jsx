import React from 'react';
import { directLinks } from '../data.js';

export default function RecruiterLinks({ className = '' }) {
  return (
    <div className={`recruiter-links ${className}`} aria-label="Recruiter quick links">
      <a href={directLinks.cv} target="_blank" rel="noreferrer">
        [ cv ]
      </a>
      <a href={directLinks.github} target="_blank" rel="noreferrer">
        [ github ]
      </a>
      <a href={directLinks.linkedin} target="_blank" rel="noreferrer">
        [ linkedin ]
      </a>
    </div>
  );
}
