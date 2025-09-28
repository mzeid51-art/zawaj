import React from 'react';
import './profile.css';

export default function Interests({ interests }) {
  return (
    <div className="interests">
      {interests.map((interest, index) => (
        <span key={index} className="interest-card">{interest}</span>
      ))}
    </div>
  );
}
