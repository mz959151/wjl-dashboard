import React from 'react';

const UserInfo = ({ selectedClient }) => {
  return (
    <div className="user-info">
      <h3>User Info</h3>
      <div className="info-fields">
        <div className="info-field">
          <label>Name:</label>
          <span>{selectedClient ? selectedClient.name : 'N/A'}</span>
        </div>
        <div className="info-field">
          <label>Email:</label>
          <span>{selectedClient ? selectedClient.email : 'N/A'}</span>
        </div>
        <div className="info-field">
          <label>Phone:</label>
          <span>{selectedClient ? selectedClient.phone : 'N/A'}</span>
        </div>
        <div className="info-field">
          <label>Category:</label>
          <span>{selectedClient ? selectedClient.category : 'N/A'}</span>
        </div>
        <div className="info-field">
          <label>Status:</label>
          <span className={`status ${selectedClient ? selectedClient.status.toLowerCase() : 'inactive'}`}>
            {selectedClient ? selectedClient.status : 'Inactive'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;