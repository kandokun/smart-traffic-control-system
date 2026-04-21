import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Video, AlertTriangle, Play, Square, Settings2, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Custom Marker styling utilizing CSS variables
const createCustomIcon = (state, isFaulty) => {
  let color = 'var(--traffic-green)';
  if (isFaulty) color = 'var(--traffic-red)';
  else if (state === 'red') color = 'var(--traffic-red)';
  else if (state === 'yellow') color = 'var(--traffic-yellow)';

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div class="traffic-node-marker" style="background-color: ${color}; color: ${color}"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

export default function Dashboard() {
  const [lights, setLights] = useState([
    { id: 'Cairo Rd & Church Rd', lat: -15.4121, lng: 28.2818, state: 'green', overridden: false, status: 'online' },
    { id: 'Cairo Rd & Great East Rd', lat: -15.4056, lng: 28.2811, state: 'red', overridden: false, status: 'online' },
    { id: 'Indep. Ave & Nationalist Rd', lat: -15.4243, lng: 28.3005, state: 'yellow', overridden: false, status: 'online' },
    { id: 'Addis Ababa Dr & Great East', lat: -15.4087, lng: 28.3032, state: 'red', overridden: false, status: 'faulty' }
  ]);
  const [selectedLight, setSelectedLight] = useState(null);
  const { user } = useAuth();

  // Basic Simulation if Backend is not connected. This guarantees the UI looks alive.
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:3001');
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'UPDATE_LIGHTS') setLights(data.payload);
    };

    const sim = setInterval(() => {
      if (ws.readyState !== 1) { // Fallback simulator if WS not connected
        setLights(prev => prev.map(light => {
          if (light.overridden || light.status === 'faulty') return light;
          let nextState = light.state;
          if (light.state === 'green') nextState = 'yellow';
          else if (light.state === 'yellow') nextState = 'red';
          else if (light.state === 'red') nextState = 'green';
          return { ...light, state: nextState };
        }));
      }
    }, 5000);

    return () => { clearInterval(sim); ws.close(); };
  }, []);

  const handleOverride = (id, state) => {
    // In a full app, this fires an API request. Here we update local state or WS will do it.
    setLights(prev => prev.map(l => l.id === id ? { ...l, state, overridden: state !== 'auto' } : l));
  };

  const center = [-15.4168, 28.2833]; // Lusaka, Zambia

  return (
    <>
      <MapContainer center={center} zoom={14} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; Google Maps'
          url="http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
          subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
        />
        {lights.map(light => (
          <Marker 
            key={light.id} 
            position={[light.lat, light.lng]} 
            icon={createCustomIcon(light.state, light.status === 'faulty')}
            eventHandlers={{
              click: () => setSelectedLight(light)
            }}
          />
        ))}
      </MapContainer>

      {/* Control Panel Modal */}
      {selectedLight && (
        <div className="modal-overlay" onClick={() => setSelectedLight(null)}>
          <div className="glass-panel modal-content" onClick={e => e.stopPropagation()}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <h2 style={{fontSize: '20px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                Intersection: {selectedLight.id}
                <span className={`status-badge status-${selectedLight.status}`}>
                  {selectedLight.status}
                </span>
                {selectedLight.overridden && <span className="status-badge" style={{background: 'var(--traffic-yellow)', color: '#000'}}>MANUAL OVERRIDE</span>}
              </h2>
              <button onClick={() => setSelectedLight(null)} style={{background: 'none', border: 'none', color: '#fff', fontSize: '24px', cursor: 'pointer'}}>&times;</button>
            </div>

            <div className="camera-feed">
              <div className="camera-placeholder">
                <Video size={32} style={{marginBottom: '10px', opacity: 0.5}} />
                <span>LIVE FEED SIGNAL [RTSP://SECURE/NODE/40]</span>
                <span style={{fontSize: '10px', marginTop: '5px'}}>Object Detection: Active | Vehicular Flow: Normal</span>
              </div>
            </div>

            {user?.role !== 'Traffic Analyst' ? (
              <div style={{marginTop: '20px'}}>
                <h3 style={{fontSize: '14px', color: 'var(--text-muted)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px'}}>
                  <Settings2 size={16} /> EMERGENCY CONTROL PANEL
                </h3>
                <div className="controls-grid">
                  <button onClick={() => handleOverride(selectedLight.id, 'red')} className="btn btn-danger" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                    <Square size={16} /> FORCE RED
                  </button>
                  <button onClick={() => handleOverride(selectedLight.id, 'green')} className="btn" style={{borderColor: 'var(--traffic-green)', color: 'var(--traffic-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                    <Play size={16} /> FORCE GREEN
                  </button>
                  <button onClick={() => handleOverride(selectedLight.id, 'auto')} className="btn" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                    <Activity size={16} /> AUTO CYCLE
                  </button>
                </div>
              </div>
            ) : (
              <div style={{marginTop: '20px', padding: '15px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', color: 'var(--traffic-red)', display: 'flex', gap: '10px'}}>
                <AlertTriangle size={20} />
                <span style={{fontSize: '14px'}}>Your credential role (Traffic Analyst) does not have permission to execute overrides on live nodes.</span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
