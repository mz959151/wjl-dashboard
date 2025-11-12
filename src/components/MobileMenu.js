import React from 'react';

const MobileMenu = ({ activePanel, setActivePanel }) => {
  return (
    <div className="mobile-menu">
      <button 
        className={`mobile-menu-btn ${activePanel === 'admin' ? 'active' : ''}`}
        onClick={() => setActivePanel('admin')}
      >
        Admin Panel
      </button>
      <button 
        className={`mobile-menu-btn ${activePanel === 'chat' ? 'active' : ''}`}
        onClick={() => setActivePanel('chat')}
      >
        Chat Panel
      </button>
    </div>
  );
};

export default MobileMenu;