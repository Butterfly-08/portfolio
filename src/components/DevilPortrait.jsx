import React from 'react';
import './DevilPortrait.css';

const DevilPortrait = () => {
  return (
    <div className="devil-portrait-wrapper">
      <div className="devil-portrait-glow-ring"></div>
      <div className="devil-portrait-frame">
        <img 
          src="https://github.com/Butterfly-08.png" 
          alt="Pratheepan N" 
          style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} 
        />
      </div>
    </div>
  );
};

export default DevilPortrait;
