import { Package, AlertTriangle, TrendingDown, Zap } from 'lucide-react';

const Dashboard = ({ stats, alerts }) => {
  return (
    <div className="animate-fade-in">
      <div className="dashboard-grid delay-1">
        <div className="glass-panel stat-card">
          <div className="stat-icon blue">
            <Package size={24} />
          </div>
          <div className="stat-value">{stats.totalItems || 0}</div>
          <div className="stat-label">Total Unique Medicines</div>
        </div>
        
        <div className="glass-panel stat-card">
          <div className="stat-icon red">
            <AlertTriangle size={24} />
          </div>
          <div className="stat-value">{stats.lowStockAlerts || 0}</div>
          <div className="stat-label">Low Stock Alerts</div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon yellow">
            <TrendingDown size={24} />
          </div>
          <div className="stat-value">{stats.slowMovingAlerts || 0}</div>
          <div className="stat-label">Slow-Moving Items</div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon green">
            <Zap size={24} />
          </div>
          <div className="stat-value">{stats.aiEfficiencyScore || 94}%</div>
          <div className="stat-label">AI Prediction Accuracy</div>
        </div>
      </div>

      <div className="content-grid delay-2 animate-fade-in">
        <div className="glass-panel">
          <h2 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>System Overview</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            NeuroPharm AI is actively monitoring your inventory. Based on historical data
            and machine learning models, we have identified key areas for optimization.
            Current predicted trends suggest stocking up on antibiotics and painkillers 
            due to seasonal demand patterns.
          </p>
          <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(0, 242, 254, 0.05)', borderRadius: '12px', borderLeft: '4px solid var(--primary-accent)' }}>
            <h3 style={{ color: 'var(--primary-accent)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Zap size={18} />
              AI Recommendation
            </h3>
            <p>We recommend reordering Paracetamol and Amoxicillin within the next 48 hours to prevent stockouts based on the current sales velocity.</p>
          </div>
        </div>

        <div className="glass-panel">
          <h2 style={{ marginBottom: '1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <AlertTriangle size={20} color="var(--warning)" />
             Recent Alerts
          </h2>
          <div className="alerts-list">
            {alerts && alerts.slice(0, 3).map((alert, index) => (
              <div key={index} className={`alert-item ${alert.type}`}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.95rem', lineHeight: 1.4 }}>{alert.message}</p>
                </div>
              </div>
            ))}
            {(!alerts || alerts.length === 0) && (
              <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
                 No active alerts. System healthy.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
