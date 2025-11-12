import React from 'react';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    'Site Config And Roles',
    'Online Admin',
    'Online Chat',
    'Q&A List',
    'Email Board',
    'Waiting to Reply',
    'Chat Themes',
    'Chat logs',
    'Statments',
    'Annoument Board',
    'Blocked Client'
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <button className="close-sidebar" onClick={onClose}>×</button>
        <div className="date">Date: 11/11/2025</div>
        <div className="logout-status">
          <div>Auto Logout</div>
          <div className="status-online">Status : Online</div>
        </div>
        <div className="admin-name">Admin Name</div>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              <a href="#!" className="nav-link">{item}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;