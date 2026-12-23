import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts';
import { useState, useMemo } from 'react';

const Analytics = ({ inventory }) => {
  const [selectedItem, setSelectedItem] = useState(inventory[0]?.id || 1);

  const chartData = useMemo(() => {
    const item = inventory.find(i => i.id === selectedItem);
    if (!item || !item.past_sales) return [];

    const months = ['Month -5', 'Month -4', 'Month -3', 'Month -2', 'Month -1', 'Current'];
    
    const data = item.past_sales.map((sales, index) => ({
      name: months[index],
      sales: sales,
      // We only have the predicted demand for the upcoming month, but we can visualize the trend
    }));

    // Add prediction for next month
    data.push({
      name: 'Next Month (Predicted)',
      predicted: item.predicted_demand
    });

    return data;
  }, [inventory, selectedItem]);

  const selectedItemData = inventory.find(i => i.id === selectedItem);

  return (
    <div className="animate-fade-in delay-1">
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontWeight: 600 }}>Demand Prediction Analytics</h2>
          <select 
            style={{ 
              padding: '0.5rem 1rem', 
              background: 'rgba(255, 255, 255, 0.05)', 
              border: '1px solid var(--panel-border)',
              color: 'var(--text-primary)',
              borderRadius: '8px',
              fontFamily: 'var(--font-main)'
            }}
            value={selectedItem}
            onChange={(e) => setSelectedItem(parseInt(e.target.value))}
          >
            {inventory.map(item => (
              <option key={item.id} value={item.id} style={{ background: 'var(--bg-dark)' }}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {selectedItemData && (
           <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
             <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Current Stock</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>{selectedItemData.stock}</p>
             </div>
             <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>AI Predicted Demand</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--primary-accent)' }}>{selectedItemData.predicted_demand}</p>
             </div>
             <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Optimal Reorder</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--warning)' }}>{selectedItemData.optimal_purchase}</p>
             </div>
           </div>
        )}

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} />
              <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} />
              <Tooltip 
                contentStyle={{ background: 'var(--bg-dark)', border: '1px solid var(--panel-border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--text-primary)' }}
              />
              <Legend />
              <Line type="monotone" dataKey="sales" name="Actual Sales" stroke="var(--secondary-accent)" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
              <Line type="monotone" strokeDasharray="5 5" dataKey="predicted" name="AI Prediction" stroke="var(--primary-accent)" strokeWidth={3} dot={{ r: 6, fill: 'var(--primary-accent)' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
