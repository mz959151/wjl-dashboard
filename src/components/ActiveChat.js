import React from 'react';

const ActiveChat = ({ selectedClient }) => {
  const chatActions = [
    'Transfer To Admin',
    'Reply Later',
    'Block',
    'End Chat'
  ];

  return (
    <div className="active-chat">
      <h3>Active Chat</h3>
      <div className="chat-interface">
        <div className="chat-header">
          <span>For Admin use :</span>
          {selectedClient ? (
            <span>{selectedClient.name} - {selectedClient.category} - Info - Show Answer Q&A - Logs</span>
          ) : (
            <span>Client Name - Category - Info - Show Answer Q&A - Logs</span>
          )}
        </div>
        
        <div className="chat-messages">
          {selectedClient ? (
            <div className="message-area">
              <div className="message received">
                <p>Hello, I need help with my account.</p>
                <span className="message-time">11:05 AM</span>
              </div>
              <div className="message sent">
                <p>Sure, I'd be happy to help you with that.</p>
                <span className="message-time">11:06 AM</span>
              </div>
            </div>
          ) : (
            <div className="no-chat-selected">
              <p>Select a client from the Active List to start chatting</p>
            </div>
          )}
        </div>
        
        <div className="chat-actions">
          {chatActions.map((action, index) => (
            <button key={index} className="chat-action-btn">
              {action}
            </button>
          ))}
        </div>
        
        <div className="message-input">
          <input 
            type="text" 
            placeholder="Type your message..." 
            disabled={!selectedClient}
          />
          <button disabled={!selectedClient}>Send</button>
        </div>
        
        <div className="service-list">
          <h4>Service List:</h4>
          <div className="services">
            <span className="service-tag">Technical Support</span>
            <span className="service-tag">Sales Inquiry</span>
            <span className="service-tag">General Questions</span>
            <span className="service-tag">Billing Issues</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveChat;