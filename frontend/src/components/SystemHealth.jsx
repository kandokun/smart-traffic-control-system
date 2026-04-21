import React from 'react';
import { Activity, Server, Cpu, Database } from 'lucide-react';

export default function SystemHealth() {
  return (
    <div style={{padding: '30px', height: '100%', overflowY: 'auto'}}>
      <h1 className="glow-text" style={{fontSize: '28px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px'}}>
        <Activity size={32} color="var(--accent)" /> SYSTEM DIAGNOSTICS
      </h1>
      
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px'}}>
        <HealthCard icon={<Server />} title="Main Server" status="OPERATIONAL" uptime="99.99%" latency="12ms" />
        <HealthCard icon={<Database />} title="Database" status="OPERATIONAL" uptime="99.98%" latency="4ms" />
        <HealthCard icon={<Cpu />} title="Edge Compute" status="DEGRADED" uptime="95.20%" latency="150ms" isWarning />
      </div>

      <div className="glass-panel" style={{padding: '20px'}}>
        <h2 style={{fontSize: '18px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px'}}>
          <Activity size={20} color="var(--traffic-red)" /> ACTIVE CRITICAL FAULTS
        </h2>
        <table style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-muted)'}}>
              <th style={{padding: '10px'}}>Node ID</th>
              <th style={{padding: '10px'}}>Location</th>
              <th style={{padding: '10px'}}>Fault Type</th>
              <th style={{padding: '10px'}}>Reported</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{padding: '15px 10px'}}>TL-04</td>
              <td>Addis Ababa Dr & Great East</td>
              <td style={{color: 'var(--traffic-red)'}}>Hardware Controller Disconnected</td>
              <td>12 mins ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function HealthCard({ icon, title, status, uptime, latency, isWarning }) {
  const color = isWarning ? 'var(--traffic-yellow)' : 'var(--traffic-green)';
  return (
    <div className="glass-panel" style={{padding: '20px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px', fontWeight: 'bold'}}>
          {React.cloneElement(icon, { color: 'var(--accent)' })} {title}
        </div>
        <span className="status-badge" style={{background: `rgba(${isWarning ? '234, 179, 8' : '34, 197, 94'}, 0.2)`, color}}>
          {status}
        </span>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '14px'}}>
        <span>Uptime: <strong style={{color: '#fff'}}>{uptime}</strong></span>
        <span>Latency: <strong style={{color: '#fff'}}>{latency}</strong></span>
      </div>
    </div>
  );
}
