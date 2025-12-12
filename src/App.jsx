import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import './styles/layout.css'; // We'll create this next

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'expenses' && <div className="placeholder-view">Expenses View</div>}
        {activeTab === 'analytics' && <div className="placeholder-view">Analytics View</div>}
      </main>
    </div>
  );
}

export default App;
