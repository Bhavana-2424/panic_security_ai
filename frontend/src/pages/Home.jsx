import React from 'react';
import { ShieldCheck, Server, Users, Activity } from 'lucide-react';

export default function Home() {
  const stats = [
    { label: 'System Status', value: 'Online', icon: ShieldCheck, color: '#10b981' },
    { label: 'Active Streams', value: '12', icon: Server, color: '#3b82f6' },
    { label: 'Monitored Users', value: '4,521', icon: Users, color: '#8b5cf6' },
    { label: 'Threats Blocked', value: '89', icon: Activity, color: '#f59e0b' },
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="page-title">Security Overview</h1>
      <p className="page-subtitle">Real-time system health and active monitoring status.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ backgroundColor: \`\${stat.color}20\`, padding: '16px', borderRadius: '12px' }}>
              <stat.icon size={28} color={stat.color} />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>{stat.label}</p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ minHeight: '300px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.2rem' }}>System Health Log</h3>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { time: '10:42 AM', msg: 'Core detection engine synced with central database', status: 'safe' },
            { time: '10:35 AM', msg: 'New threat signatures downloaded', status: 'safe' },
            { time: '09:12 AM', msg: 'High load detected on Stream 04 - Auto-scaling triggered', status: 'warning' },
          ].map((log, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <span style={{ minWidth: '80px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{log.time}</span>
              <span className={\`status-indicator status-\${log.status}\`}></span>
              <span style={{ fontSize: '0.95rem' }}>{log.msg}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
