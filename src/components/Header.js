import React from 'react';

const Header = ({ onMenuToggle }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onMenuToggle}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="site-info">
          <h2>Site Name - Dashboard Theme</h2>
          <div className="chat-status">
            <span>Admin Chat</span>
            <span className="active-chat">Active Chat</span>
          </div>
        </div>
      </div>
      
      <div className="language-selector">
        <select>
          <option>English</option>
          <option>Arabic</option>
        </select>
      </div>
    </header>
  );
};

export default Header;