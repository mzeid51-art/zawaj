import React from 'react';
import './profile.css';

export default function ProfilePicture({ imageUrl, onChange }) {
  return (
    <div className="profile-picture-wrapper">
      <img src={imageUrl} alt="Profile" className="profile-picture"/>
      <input type="file" onChange={onChange} className="upload-btn"/>
    </div>
  );
}
