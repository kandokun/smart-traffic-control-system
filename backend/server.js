import express from 'express';
import { WebSocketServer } from 'ws';
import http from 'http';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// Mock data: Traffic lights and their states
let trafficLights = [
  { id: 'Cairo Rd & Church Rd', lat: -15.4121, lng: 28.2818, state: 'green', overridden: false, status: 'online' },
  { id: 'Cairo Rd & Great East Rd', lat: -15.4056, lng: 28.2811, state: 'red', overridden: false, status: 'online' },
  { id: 'Indep. Ave & Nationalist Rd', lat: -15.4243, lng: 28.3005, state: 'yellow', overridden: false, status: 'online' },
  { id: 'Addis Ababa Dr & Great East', lat: -15.4087, lng: 28.3032, state: 'red', overridden: false, status: 'faulty' }
];

// Broadcast new state to all connected clients
function broadcastState() {
  const data = JSON.stringify({ type: 'UPDATE_LIGHTS', payload: trafficLights });
  wss.clients.forEach(client => {
    if (client.readyState === 1) { // OPEN
      client.send(data);
    }
  });
}

// Background simulation cycle
setInterval(() => {
  trafficLights = trafficLights.map(light => {
    if (light.overridden || light.status === 'faulty') return light; // Skip overridden or faulty lights

    // Basic cycle logic
    let nextState = light.state;
    if (light.state === 'green') nextState = 'yellow';
    else if (light.state === 'yellow') nextState = 'red';
    else if (light.state === 'red') nextState = 'green';

    return { ...light, state: nextState };
  });
  broadcastState();
}, 5000); // cycle every 5 seconds for simulation purposes

// REST API
app.get('/api/lights', (req, res) => {
  res.json(trafficLights);
});

app.post('/api/lights/:id/override', (req, res) => {
  const { id } = req.params;
  const { state } = req.body;
  
  const lightIndex = trafficLights.findIndex(tl => tl.id === id);
  if (lightIndex !== -1) {
    // If state is "auto", we remove override. Else, we apply the override.
    if (state === 'auto') {
      trafficLights[lightIndex].overridden = false;
    } else {
      trafficLights[lightIndex].overridden = true;
      trafficLights[lightIndex].state = state;
    }
    broadcastState();
    res.json({ success: true, light: trafficLights[lightIndex] });
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

// Auth Simulation
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  // Super naive simulation for demo
  if (username === 'admin' && password === 'admin') {
    res.json({ token: 'mock-jwt-admin-token', user: { username, role: 'Super Admin' } });
  } else if (username === 'operator' && password === 'admin') {
    res.json({ token: 'mock-jwt-operator-token', user: { username, role: 'Traffic Control Operator' } });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

wss.on('connection', ws => {
  console.log('Client connected');
  // Send current state instantly upon connection
  ws.send(JSON.stringify({ type: 'UPDATE_LIGHTS', payload: trafficLights }));
  
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Backend simulation server running on port ${PORT}`);
});
