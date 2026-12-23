import { AlertTriangle, Info, BellRing } from 'lucide-react';

const AlertsPanel = ({ alerts }) => {
  return (
    <div className="glass-panel animate-fade-in delay-1" style={{ maxWidth: '800px' }}>
      <h2 style={{ marginBottom: '1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
         <BellRing size={24} color="var(--primary-accent)" />
         Actionable Insights
      </h2>
      
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
         Review these AI-generated alerts to optimize your pharmacy's inventory. 
         These recommendations are based on your historical sales velocity, predicted demand, 
         and current stock levels.
      </p>

      <div className="alerts-list">
        {alerts && alerts.length > 0 ? (
          alerts.map((alert, index) => (
            <div key={index} className={`alert-item ${alert.type} animate-fade-in`} style={{ animationDelay: `${index * 0.1}s`, padding: '1.5rem' }}>
              <div style={{ marginRight: '1rem' }}>
                {alert.type === 'warning' ? (
                   <AlertTriangle size={24} color="var(--danger)" />
                ) : (
                   <Info size={24} color="var(--warning)" />
                )}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ 
                  fontSize: '1.1rem', 
                  fontWeight: 600, 
                  marginBottom: '0.5rem',
                  color: alert.type === 'warning' ? 'var(--danger)' : 'var(--warning)'
                }}>
                  {alert.type === 'warning' ? 'Low Stock Critical' : 'Slow-Moving Inventory'}
                </h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.5, color: 'var(--text-primary)' }}>
                  {alert.message}
                </p>
                
                <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                   {alert.type === 'warning' ? (
                      <button style={{ 
                        background: 'var(--danger)', 
                        color: '#fff', 
                        border: 'none', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 500,
                        fontFamily: 'var(--font-main)'
                      }}>
                        Generate Purchase Order
                      </button>
                   ) : (
                      <button style={{ 
                        background: 'transparent', 
                        color: 'var(--text-primary)', 
                        border: '1px solid var(--panel-border)', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 500,
                        fontFamily: 'var(--font-main)'
                      }}>
                        Review Pricing
                      </button>
                   )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div style={{ 
             textAlign: 'center', 
             padding: '4rem 2rem', 
             background: 'rgba(255, 255, 255, 0.02)', 
             borderRadius: '12px',
             border: '1px dashed var(--panel-border)'
          }}>
             <BellRing size={48} color="var(--text-secondary)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
             <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>No Actionable Alerts</h3>
             <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Your inventory is perfectly balanced according to current AI predictions.
             </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;
