import React from 'react';
import { BarChart2, TrendingUp, Download } from 'lucide-react';

export default function Analytics() {
  return (
    <div style={{padding: '30px', height: '100%', overflowY: 'auto'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px'}}>
        <h1 className="glow-text" style={{fontSize: '28px', display: 'flex', alignItems: 'center', gap: '15px'}}>
          <BarChart2 size={32} color="var(--accent)" /> TRAFFIC VOLUME ANALYTICS
        </h1>
        <button className="btn" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
          <Download size={16} /> EXPORT PDF
        </button>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'reaptea(2, 1fr)', gap: '20px'}}>
        <div className="glass-panel" style={{padding: '20px', gridColumn: 'span 2', height: '300px', display: 'flex', flexDirection: 'column'}}>
          <h3 style={{color: 'var(--text-muted)'}}>Peak Hour Vehicle Count (Lusaka Central)</h3>
          <div style={{flex: 1, display: 'flex', alignItems: 'flex-end', gap: '10px', marginTop: '20px'}}>
            {/* Mock Bar Chart */}
            {[40, 60, 35, 80, 100, 70, 50, 30].map((h, i) => (
              <div key={i} style={{flex: 1, background: `linear-gradient(to top, rgba(45, 212, 191, 0.2), var(--accent))`, height: `${h}%`, borderRadius: '4px 4px 0 0', position: 'relative'}}>
                <div style={{position: 'absolute', top: '-25px', width: '100%', textAlign: 'center', fontSize: '12px'}}>{h * 12}</div>
              </div>
            ))}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '12px', color: 'var(--text-muted)'}}>
            <span>06:00</span><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span><span>21:00</span>
          </div>
        </div>

        <div className="glass-panel" style={{padding: '20px'}}>
          <h3 style={{color: 'var(--text-muted)', marginBottom: '15px'}}><TrendingUp size={16} style={{verticalAlign: 'middle'}}/> Override Frequency</h3>
          <div style={{fontSize: '48px', color: 'var(--traffic-yellow)', fontWeight: 'bold'}}>14 <span style={{fontSize: '14px', color: 'var(--text-muted)'}}>Times / Week</span></div>
          <p style={{fontSize: '14px', color: 'var(--text-muted)', marginTop: '10px'}}>Most frequent override node: <strong>Cairo Rd & Great East Rd</strong></p>
        </div>
      </div>
    </div>
  );
}
