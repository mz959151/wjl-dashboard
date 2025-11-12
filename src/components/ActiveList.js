import React from 'react';

const ActiveList = ({ clients, onClientSelect, selectedClient }) => {
  return (
    <div className="active-list">
      <h3>Active List</h3>
      <div className="clients">
        {clients.map(client => (
          <div 
            key={client.id} 
            className={`client-item ${selectedClient?.id === client.id ? 'selected' : ''}`}
            onClick={() => onClientSelect(client)}
          >
            <div className="client-info">
              <span className="client-name">{client.name}</span>
              <span className="client-category">({client.category})</span>
            </div>
            <span className={`status ${client.status.toLowerCase()}`}>{client.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveList;