import React from 'react';

export default function KpiCard({ title, value, unit = '', color = '#6366f1', icon }) {
  return (
    <div className="kpi-card glass-panel" style={{
      borderLeft: `6px solid ${color}`,
      background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
      padding: '16px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
    }}>
      <i className={icon} style={{ fontSize: '24px', color }}></i>
      <div>
        <div style={{ fontSize: '1.2rem', fontWeight: 600, color: '#111827' }}>
          {value}{unit && <span style={{ fontSize: '0.8rem', marginLeft: '4px' }}>{unit}</span>}
        </div>
        <div style={{ fontSize: '0.85rem', color: '#6b7280' }}>{title}</div>
      </div>
    </div>
  );
}
