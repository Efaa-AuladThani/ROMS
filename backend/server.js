// Import Express - a framework that helps us create web servers
const express = require('express');
const cors = require('cors');
const {
  robots,
  getRobotById,
  startRobot,
  pauseRobot,
  resetRobot,
  startAllRobots,
  pauseAllRobots,
  resetAllRobots,
} = require('./robotController');
const { robotLogs, loadLogsFromDatabase } = require('./logger');
const { startSimulation } = require('./simulator');
const { initializeDatabase } = require('./database');

// Create an Express app (this is our server)
const app = express();

// Enable CORS so the frontend can fetch data from a different port
app.use(cors());

// Middleware to parse incoming JSON data from requests
app.use(express.json());

// Define the port where our server will listen
const PORT = 3001;

// Initialize SQLite database and create tables
initializeDatabase();

// Load existing logs from the database into memory
loadLogsFromDatabase();

// Start simulated robot updates
startSimulation();


// ============================================
// ROUTES - These are the endpoints for fleet management
// ============================================

// GET /robots - Returns all robots in the fleet
app.get('/robots', (request, response) => {
  // Send all robots back to the client as JSON
  response.json(robots);
});

// GET /robots/:id - Returns a specific robot by ID
app.get('/robots/:id', (request, response) => {
  const robotId = request.params.id;
  const robot = getRobotById(robotId);

  // If robot not found, return a 404 error
  if (!robot) {
    return response.status(404).json({ error: `Robot ${robotId} not found` });
  }

  response.json(robot);
});

// POST /robots/:id/command - Send commands to control a specific robot
app.post('/robots/:id/command', (request, response) => {
  const robotId = request.params.id;
  const command = request.body.command;

  // Verify the robot exists
  const robot = getRobotById(robotId);
  if (!robot) {
    return response.status(404).json({ error: `Robot ${robotId} not found` });
  }

  // Execute the command
  if (command === 'start') {
    startRobot(robotId);
  } else if (command === 'pause') {
    pauseRobot(robotId);
  } else if (command === 'reset') {
    resetRobot(robotId);
  } else {
    // Invalid command
    return response.status(400).json({
      error: 'Invalid command. Use: start, pause, or reset',
    });
  }

  // Return the updated robot data as confirmation
  response.json({ success: true, robot: getRobotById(robotId) });
});

// GET /fleet/stats - Returns fleet statistics and status overview
app.get('/fleet/stats', (request, response) => {
  // Calculate fleet statistics
  const stats = {
    totalRobots: robots.length,
    active: robots.filter(r => r.status === 'Active').length,
    charging: robots.filter(r => r.status === 'Charging').length,
    idle: robots.filter(r => r.status === 'Idle').length,
    fault: robots.filter(r => r.status === 'Fault').length,
    timestamp: new Date().toISOString(),
  };

  response.json(stats);
});

// GET /robot-logs - Returns the activity logs (kept for backward compatibility)
app.get('/robot-logs', (request, response) => {
  response.json(robotLogs);
});

// GET / - Welcome message with API documentation
app.get('/', (request, response) => {
  response.send(`
    <h1>Solar Panel Cleaning Robot Fleet Management System</h1>
    <h2>Available Endpoints:</h2>
    <h3>Fleet Data:</h3>
    <ul>
      <li>GET  /robots              - Get all robots in the fleet</li>
      <li>GET  /robots/:id          - Get a specific robot by ID</li>
      <li>POST /robots/:id/command  - Control a robot (start, pause, reset)</li>
      <li>GET  /fleet/stats         - Get fleet statistics</li>
    </ul>
    <h3>Logs:</h3>
    <ul>
      <li>GET  /robot-logs          - Get activity logs</li>
    </ul>
  `);
});

// ============================================
// START THE SERVER
// ============================================
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`📡 Fleet Management API available at http://localhost:${PORT}/robots`);
  console.log(`📊 Fleet statistics available at http://localhost:${PORT}/fleet/stats`);
  console.log(`📝 Activity logs available at http://localhost:${PORT}/robot-logs`);
});
