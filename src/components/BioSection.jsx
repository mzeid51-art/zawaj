import React from 'react';
import './profile.css';

export default function BioSection({ bio }) {
  return (
    <div className="bio-section">
      <h3>About Me</h3>
      <p>{bio}</p>
    </div>
  );
}
