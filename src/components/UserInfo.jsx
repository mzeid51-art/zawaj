import React from 'react';
import './profile.css';

export default function UserInfo({ name, age, city }) {
  return (
    <div className="user-info">
      <h2>{name}</h2>
      <p>{age} years • {city}</p>
    </div>
  );
}
