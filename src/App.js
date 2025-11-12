import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AdminList from './components/AdminList';
import ActiveList from './components/ActiveList';
import ActiveChat from './components/ActiveChat';
import UserInfo from './components/UserInfo';
import MobileMenu from './components/MobileMenu';
import './styles/Dashboard.css';

function App() {
  const [selectedClient, setSelectedClient] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePanel, setActivePanel] = useState('chat'); // 'chat' or 'admin'

  const clients = [
    { id: 1, name: 'ABC1', category: 'Sales', status: 'Active', email: 'abc1@example.com', phone: '+1-555-0001' },
    { id: 2, name: 'ABC2', category: 'General', status: 'Waiting', email: 'abc2@example.com', phone: '+1-555-0002' },
    { id: 3, name: 'ABC3', category: 'Tech', status: 'Waiting', email: 'abc3@example.com', phone: '+1-555-0003' }
  ];

  const admins = [
    { id: 1, name: 'Admin(Sales) A', role: 'Sales', online: true },
    { id: 2, name: 'Admin(General) B', role: 'General', online: true },
    { id: 3, name: 'Admin C(Tech)', role: 'Tech', online: true },
    { id: 4, name: 'Admin B(Tech)', role: 'Tech', online: true }
  ];

  const handleClientSelect = (client) => {
    setSelectedClient(client);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="dashboard">
      <div className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`} 
           onClick={() => setSidebarOpen(false)}></div>
      
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="main-content">
        <Header onMenuToggle={toggleSidebar} />
        
        <MobileMenu 
          activePanel={activePanel} 
          setActivePanel={setActivePanel} 
        />
        
        <div className="dashboard-content">
          {/* Left Panel - Visible on desktop, controlled by mobile menu on mobile */}
          <div className={`left-panel ${activePanel === 'admin' ? 'mobile-active' : ''}`}>
            <AdminList admins={admins} />
            <ActiveList 
              clients={clients} 
              onClientSelect={handleClientSelect}
              selectedClient={selectedClient}
            />
          </div>
          
          {/* Right Panel - Visible on desktop, controlled by mobile menu on mobile */}
          <div className={`right-panel ${activePanel === 'chat' ? 'mobile-active' : ''}`}>
            <ActiveChat selectedClient={selectedClient} />
            <UserInfo selectedClient={selectedClient} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;