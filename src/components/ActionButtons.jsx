import React from 'react';
import './profile.css';

export default function ActionButtons({ onSave, onEdit }) {
  return (
    <div className="action-buttons">
      <button className="edit-btn" onClick={onEdit}>Edit</button>
      <button className="save-btn" onClick={onSave}>Save</button>
    </div>
  );
}
