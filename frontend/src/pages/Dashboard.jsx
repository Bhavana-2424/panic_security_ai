import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [panicScore, setPanicScore] = useState(12);

  // Simulate real-time data
  useEffect(() => {
    const initialData = Array.from({ length: 20 }, (_, i) => ({
      time: \`-\${20 - i}s\`,
      threatLevel: Math.floor(Math.random() * 30),
      panic: Math.floor(Math.random() * 20),
    }));
    setData(initialData);

    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1)];
        const newScore = Math.floor(Math.random() * 40) + 10;
        setPanicScore(newScore);
        newData.push({
          time: 'Now',
          threatLevel: newScore + Math.floor(Math.random() * 20),
          panic: newScore,
        });
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Live Dashboard</h1>
          <p className="page-subtitle">Real-time threat analysis and panic level monitoring.</p>
        </div>
        <div className="glass-panel" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px', borderColor: panicScore > 40 ? 'var(--danger-color)' : 'var(--border-color)' }}>
          <AlertCircle color={panicScore > 40 ? 'var(--danger-color)' : 'var(--accent-color)'} />
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Current Panic Score</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: panicScore > 40 ? 'var(--danger-color)' : 'var(--text-primary)' }}>
              {panicScore}/100
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ height: '400px', marginTop: '24px' }}>
        <h3 style={{ marginBottom: '24px' }}>Threat & Panic Timeline</h3>
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorThreat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--danger-color)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="var(--danger-color)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPanic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-color)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="var(--accent-color)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="time" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--text-primary)' }}
            />
            <Area type="monotone" dataKey="threatLevel" stroke="var(--danger-color)" fillOpacity={1} fill="url(#colorThreat)" />
            <Area type="monotone" dataKey="panic" stroke="var(--accent-color)" fillOpacity={1} fill="url(#colorPanic)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
