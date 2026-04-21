import React from 'react';
import { Video, Maximize2 } from 'lucide-react';

export default function CameraFeeds() {
  const feeds = [
    { id: 'CAM-01', location: 'Cairo Rd & Church Rd', status: 'LIVE' },
    { id: 'CAM-02', location: 'Cairo Rd & Great East Rd', status: 'LIVE' },
    { id: 'CAM-03', location: 'Indep. Ave & Nationalist Rd', status: 'BUFFERING' },
    { id: 'CAM-04', location: 'Addis Ababa Dr & Great East', status: 'OFFLINE' }
  ];

  return (
    <div style={{padding: '30px', height: '100%', overflowY: 'auto'}}>
      <h1 className="glow-text" style={{fontSize: '28px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '15px'}}>
        <Video size={32} color="var(--accent)" /> NETWORK CAMERA FEEDS
      </h1>
      
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
        {feeds.map(feed => (
          <div key={feed.id} className="glass-panel" style={{position: 'relative', overflow: 'hidden', height: '350px', display: 'flex', flexDirection: 'column'}}>
            <div style={{padding: '10px 15px', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
              <span style={{fontSize: '14px', fontWeight: 'bold'}}>{feed.location} ({feed.id})</span>
              <span className={`status-badge ${feed.status === 'LIVE' ? 'status-online' : feed.status === 'OFFLINE' ? 'status-faulty' : ''}`} style={{background: feed.status === 'BUFFERING' ? 'rgba(234, 179, 8, 0.2)' : undefined, color: feed.status === 'BUFFERING' ? 'var(--traffic-yellow)' : undefined}}>
                {feed.status}
              </span>
            </div>
            
            <div style={{flex: 1, backgroundColor: '#050505', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
              {feed.status === 'LIVE' ? (
                <div className="camera-placeholder" style={{background: 'none'}}>
                  <Video size={48} style={{opacity: 0.1, marginBottom: '10px'}} />
                  <span style={{color: 'rgba(255,255,255,0.2)'}}>SECURE FEED ESTABLISHED</span>
                </div>
              ) : feed.status === 'BUFFERING' ? (
                <span className="glow-text" style={{color: 'var(--traffic-yellow)'}}>CONNECTING...</span>
              ) : (
                <span style={{color: 'var(--traffic-red)'}}>NO SIGNAL</span>
              )}
              
              <button style={{position: 'absolute', bottom: '10px', right: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '5px', borderRadius: '4px', cursor: 'pointer'}}>
                <Maximize2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
