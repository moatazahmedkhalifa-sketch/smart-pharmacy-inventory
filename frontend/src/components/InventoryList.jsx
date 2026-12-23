const InventoryList = ({ inventory }) => {
  const getBadgeClass = (status) => {
    switch (status) {
      case 'In Stock': return 'badge safe';
      case 'Low Stock': return 'badge danger';
      case 'Slow-Moving': return 'badge warning';
      default: return 'badge';
    }
  };

  return (
    <div className="glass-panel animate-fade-in delay-1">
      <h2 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Pharmacy Inventory</h2>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Medicine</th>
              <th>Category</th>
              <th>Current Stock</th>
              <th>AI Predicted Demand (30 Days)</th>
              <th>Optimal Reorder</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {inventory && inventory.length > 0 ? (
              inventory.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 500 }}>{item.name}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{item.category}</td>
                  <td>
                    <span style={{ 
                      color: item.stock <= item.low_stock_threshold ? 'var(--danger)' : 'inherit',
                      fontWeight: item.stock <= item.low_stock_threshold ? 700 : 400
                    }}>
                      {item.stock} {item.unit}s
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--primary-accent)', fontWeight: 600 }}>{item.predicted_demand}</span>
                    </div>
                  </td>
                  <td>
                    {item.optimal_purchase > 0 ? (
                      <span style={{ color: 'var(--warning)', fontWeight: 600 }}>+ {item.optimal_purchase}</span>
                    ) : (
                      <span style={{ color: 'var(--text-secondary)' }}>Adequate</span>
                    )}
                  </td>
                  <td>
                    <span className={getBadgeClass(item.status)}>{item.status}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                  Loading inventory data from backend...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryList;
