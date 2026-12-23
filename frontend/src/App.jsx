import { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, PackageSearch, BarChart2, Bell } from 'lucide-react';
import Dashboard from './components/Dashboard';
import InventoryList from './components/InventoryList';
import Analytics from './components/Analytics';
import AlertsPanel from './components/AlertsPanel';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [inventory, setInventory] = useState([]);
  const [stats, setStats] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:8000/api';

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // We catch errors silently to allow falling back to mock UI if backend isn't ready
        const [invRes, statsRes, alertsRes] = await Promise.all([
          axios.get(`${API_URL}/inventory`).catch(() => ({ data: [] })),
          axios.get(`${API_URL}/dashboard-stats`).catch(() => ({ data: { totalItems: 0, totalValue: 0, lowStockAlerts: 0, slowMovingAlerts: 0, aiEfficiencyScore: 0 } })),
          axios.get(`${API_URL}/alerts`).catch(() => ({ data: [] }))
        ]);
        
        setInventory(invRes.data);
        setStats(statsRes.data);
        setAlerts(alertsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const renderContent = () => {
    if (loading) return <div className="loading-state animate-fade-in">Loading AI Intelligence...</div>;

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} alerts={alerts} />;
      case 'inventory':
        return <InventoryList inventory={inventory} />;
      case 'analytics':
        return <Analytics inventory={inventory} />;
      case 'alerts':
        return <AlertsPanel alerts={alerts} />;
      default:
        return <Dashboard stats={stats} alerts={alerts} />;
    }
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <Activity size={28} color="#00f2fe" />
          <span>NeuroPharm</span>
        </div>
        
        <nav className="nav-links">
          <div 
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Activity size={20} />
            Overview
          </div>
          <div 
            className={`nav-link ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => setActiveTab('inventory')}
          >
            <PackageSearch size={20} />
            Inventory
          </div>
          <div 
            className={`nav-link ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart2 size={20} />
            AI Analytics
          </div>
          <div 
            className={`nav-link ${activeTab === 'alerts' ? 'active' : ''}`}
            onClick={() => setActiveTab('alerts')}
          >
            <Bell size={20} />
            Smart Alerts {alerts.length > 0 && <span style={{background: 'var(--danger)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.75rem', marginLeft: 'auto'}}>{alerts.length}</span>}
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header animate-fade-in">
          <div>
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <p style={{color: 'var(--text-secondary)', marginTop: '0.5rem'}}>
              AI-Powered Pharmacy Intelligence System
            </p>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
             <div style={{textAlign: 'right'}}>
                <div style={{fontWeight: 600}}>System Status</div>
                <div style={{color: 'var(--success)', fontSize: '0.85rem'}}>AI Engine Online</div>
             </div>
             <Activity size={32} color="var(--success)" />
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
