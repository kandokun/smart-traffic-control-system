import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Activity, Map, Video, BarChart2, ShieldAlert, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div>
          <h2 className="glow-text" style={{color: 'var(--accent)', fontSize: '20px', marginBottom: '8px'}}>CITY MATRIX</h2>
          <p style={{fontSize: '12px', color: 'var(--text-muted)'}}>Smart Traffic Command Center</p>
        </div>
        
        <div className="glass-panel" style={{padding: '16px', marginTop: '20px'}}>
          <div style={{fontSize: '14px', marginBottom: '4px'}}>Operator: <strong style={{color: '#fff'}}>{user?.username}</strong></div>
          <div style={{fontSize: '12px', color: 'var(--accent)'}}>{user?.role}</div>
          <div style={{marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--traffic-green)'}}>
            <span style={{width: '8px', height: '8px', background: 'var(--traffic-green)', borderRadius: '50%', boxShadow: '0 0 8px var(--traffic-green)'}}></span> Active Session
          </div>
        </div>

        <nav style={{display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '30px', flex: 1}}>
          <NavButton icon={<Map size={18} />} label="Live Map" active={location.pathname === '/'} onClick={() => navigate('/')} />
          {user?.role !== 'Traffic Analyst' && (
            <NavButton icon={<Video size={18} />} label="Camera Feeds" active={location.pathname === '/cameras'} onClick={() => navigate('/cameras')} />
          )}
          <NavButton icon={<Activity size={18} />} label="System Health" active={location.pathname === '/health'} onClick={() => navigate('/health')} />
          <NavButton icon={<BarChart2 size={18} />} label="Analytics" active={location.pathname === '/analytics'} onClick={() => navigate('/analytics')} />
          {user?.role === 'Super Admin' && (
            <NavButton icon={<ShieldAlert size={18} />} label="Access Control" active={location.pathname === '/admin'} onClick={() => navigate('/admin')} />
          )}
        </nav>

        <button 
          onClick={logout}
          className="btn" 
          style={{display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', background: 'rgba(239, 68, 68, 0.1)', borderColor: 'var(--traffic-red)', color: 'var(--traffic-red)'}}
        >
          <LogOut size={16} /> Disconnect
        </button>
      </aside>
      
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

function NavButton({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: active ? 'var(--accent)' : 'transparent',
        color: active ? '#000' : 'var(--text-main)', border: 'none', borderRadius: '8px', cursor: 'pointer', textAlign: 'left',
        fontSize: '14px', fontWeight: active ? '600' : '400', transition: 'all 0.2s', boxShadow: active ? '0 0 15px var(--accent-glow)' : 'none'
      }}
    >
      {icon} {label}
    </button>
  );
}
