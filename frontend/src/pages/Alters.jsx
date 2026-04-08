import React from 'react';
import { ShieldAlert, Info, AlertTriangle } from 'lucide-react';

export default function Alters() {
  const alerts = [
    { id: 'ALT-992', type: 'critical', msg: 'Multiple panic keywords detected in Stream A9', time: '2 mins ago', source: 'NLP Engine' },
    { id: 'ALT-991', type: 'warning', msg: 'Suspicious volume spike in local chat', time: '15 mins ago', source: 'Audio Analyst' },
    { id: 'ALT-990', type: 'info', msg: 'Routine security scan completed', time: '1 hour ago', source: 'System' },
    { id: 'ALT-989', type: 'critical', msg: 'Unauthorized API access attempt', time: '2 hours ago', source: 'Firewall' },
    { id: 'ALT-988', type: 'warning', msg: 'Camera feed 3 disconnected', time: '4 hours ago', source: 'Hardware Monitor' },
  ];

  const getIcon = (type) => {
    switch(type) {
      case 'critical': return <ShieldAlert size={20} color="var(--danger-color)" />;
      case 'warning': return <AlertTriangle size={20} color="var(--warning-color)" />;
      default: return <Info size={20} color="var(--accent-color)" />;
    }
  };

  const getBadgeStyle = (type) => {
    switch(type) {
      case 'critical': return { bg: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger-color)' };
      case 'warning': return { bg: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning-color)' };
      default: return { bg: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-color)' };
    }
  };

  return (
    <div className="animate-fade-in">
      <h1 className="page-title">Alert Logs</h1>
      <p className="page-subtitle">Historical records of detected anomalies and system events.</p>

      <div className="glass-panel" style={{ padding: '0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 120px 150px', padding: '16px 24px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>
          <div>Level</div>
          <div>Description</div>
          <div>Source</div>
          <div style={{ textAlign: 'right' }}>Time</div>
        </div>
        
        {alerts.map((alert, idx) => (
          <div key={alert.id} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 120px 150px', padding: '16px 24px', borderBottom: idx !== alerts.length - 1 ? '1px solid var(--border-color)' : 'none', alignItems: 'center', transition: 'background 0.2s ease' }} className="alert-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {getIcon(alert.type)}
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: alert.type === 'critical' ? '600' : '400' }}>
              {alert.msg}
            </div>
            <div>
              <span style={{ padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem', backgroundColor: getBadgeStyle(alert.type).bg, color: getBadgeStyle(alert.type).color, fontWeight: '500' }}>
                {alert.source}
              </span>
            </div>
            <div style={{ textAlign: 'right', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              {alert.time}
            </div>
          </div>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{__html: \`
        .alert-row:hover { background: rgba(255, 255, 255, 0.03); }
      \`}} />
    </div>
  );
}
