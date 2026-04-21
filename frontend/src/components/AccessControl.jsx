import React from 'react';
import { ShieldAlert, UserPlus, Lock } from 'lucide-react';

export default function AccessControl() {
  const users = [
    { id: '1', name: 'James Banda', role: 'Super Admin', status: 'ACTIVE' },
    { id: '2', name: 'Sarah Musonda', role: 'Traffic Control Operator', status: 'ACTIVE' },
    { id: '3', name: 'David Phiri', role: 'Traffic Analyst', status: 'ACTIVE' },
    { id: '4', name: 'Chanda Mulenga', role: 'Maintenance Engineer', status: 'OFFLINE' }
  ];

  return (
    <div style={{padding: '30px', height: '100%', overflowY: 'auto'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px'}}>
        <h1 className="glow-text" style={{fontSize: '28px', display: 'flex', alignItems: 'center', gap: '15px', color: 'var(--traffic-red)'}}>
          <ShieldAlert size={32} /> ACCESS CONTROL
        </h1>
        <button className="btn" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
          <UserPlus size={16} /> ADD PERSONNEL
        </button>
      </div>

      <div className="glass-panel" style={{padding: '20px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: 'var(--traffic-yellow)'}}>
          <Lock size={18} />
          <span style={{fontSize: '14px'}}>Super Admin restrictions active. Only users listed below can authenticate into the system.</span>
        </div>

        <table style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-muted)'}}>
              <th style={{padding: '10px'}}>Name</th>
              <th style={{padding: '10px'}}>Role</th>
              <th style={{padding: '10px'}}>Status</th>
              <th style={{padding: '10px'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                <td style={{padding: '15px 10px', fontWeight: 'bold'}}>{u.name}</td>
                <td>{u.role}</td>
                <td>
                  <span className={`status-badge ${u.status === 'ACTIVE' ? 'status-online' : ''}`} style={{background: u.status === 'OFFLINE' ? 'rgba(255,255,255,0.1)' : undefined}}>
                    {u.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-danger" style={{padding: '5px 10px', fontSize: '12px'}}>REVOKE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
