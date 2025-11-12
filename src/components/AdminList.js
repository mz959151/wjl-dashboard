import React from 'react';

const AdminList = ({ admins }) => {
  return (
    <div className="admin-list">
      <h3>Admin List</h3>
      <div className="admins">
        {admins.map((admin) => (
          <div key={admin.id} className="admin-item">
            <div className="admin-info">
              <span className="admin-name">{admin.name}</span>
              <span className="admin-role">({admin.role})</span>
            </div>
            <span className={`status-dot ${admin.online ? 'online' : 'offline'}`}>●</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminList;