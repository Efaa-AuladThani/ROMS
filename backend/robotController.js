// Fleet Controller: Manages multiple robots in a coordinated system.
// This structure is designed for easy MQTT integration with real robots.

const { addLog } = require('./logger');

// ============================================================================
// FLEET DATA
// ============================================================================

// Array of robot objects, each managing independent state
const robots = [
  {
    id: 'Robot-01',
    row: 1,
    battery: 87,
    progress: 75,
    status: 'Active',
    position: 40,
  },
  {
    id: 'Robot-02',
    row: 2,
    battery: 92,
    progress: 30,
    status: 'Active',
    position: 15,
  },
  {
    id: 'Robot-03',
    row: 3,
    battery: 45,
    progress: 60,
    status: 'Charging',
    position: 80,
  },
  {
    id: 'Robot-04',
    row: 4,
    battery: 100,
    progress: 0,
    status: 'Idle',
    position: 0,
  },
  {
    id: 'Robot-05',
    row: 5,
    battery: 15,
    progress: 90,
    status: 'Fault',
    position: 95,
  },
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Find a robot by its ID
const getRobotById = (robotId) => {
  return robots.find(robot => robot.id === robotId);
};

// ============================================================================
// ROBOT STATE MANAGEMENT
// ============================================================================

// Update a specific robot's battery and progress values.
// Future MQTT code can call this with real sensor values.
const updateRobotData = (robotId, { batteryChange = 0, progressChange = 0 }) => {
  const robot = getRobotById(robotId);
  if (robot) {
    robot.battery = Math.max(0, robot.battery + batteryChange);
    robot.progress = Math.min(100, robot.progress + progressChange);
  }
};

// Update a robot's position as it moves along its row (0-100).
// When position reaches 100, reset to 0 and increase progress.
const updateRobotPosition = (robotId, positionChange = 1) => {
  const robot = getRobotById(robotId);
  if (robot && robot.status === 'Active') {
    robot.position += positionChange;
    
    // Row completed: reset position and increase progress
    if (robot.position >= 100) {
      robot.position = 0;
      if (robot.progress < 100) {
        robot.progress = Math.min(100, robot.progress + 5);
        addLog(`${robotId} completed row ${robot.row}, progress: ${robot.progress}%`);
      }
    }
  }
};

// ============================================================================
// ROBOT MONITORING HELPERS
// ============================================================================

// Check if a robot's task is completed
const checkTaskCompletion = (robotId) => {
  const robot = getRobotById(robotId);
  if (robot && robot.progress >= 100) {
    robot.progress = 100;
    robot.status = 'Idle';
    addLog(`${robotId} task completed`);
    console.log(`${robotId} task completed`);
  }
};

// Check and handle low battery condition
const checkLowBattery = (robotId) => {
  const robot = getRobotById(robotId);
  if (robot && robot.battery < 20 && robot.battery > 0 && robot.status !== 'Charging') {
    addLog(`${robotId} low battery warning: ${robot.battery}% remaining`);
    robot.status = 'Charging';
    console.log(`${robotId} switching to Charging mode`);
  }
};

// Check if battery is completely depleted
const checkBatteryDepleted = (robotId) => {
  const robot = getRobotById(robotId);
  if (robot && robot.battery <= 0) {
    robot.status = 'Fault';
    addLog(`${robotId} stopped: Battery depleted`);
    console.log(`${robotId} stopped: Battery depleted!`);
  }
};

// ============================================================================
// INDIVIDUAL ROBOT CONTROL
// ============================================================================

// Start a specific robot
const startRobot = (robotId) => {
  const robot = getRobotById(robotId);
  if (robot) {
    robot.status = 'Active';
    addLog(`${robotId} started`);
    console.log(`${robotId} started`);
  }
};

// Pause a specific robot
const pauseRobot = (robotId) => {
  const robot = getRobotById(robotId);
  if (robot) {
    robot.status = 'Idle';
    addLog(`${robotId} paused`);
    console.log(`${robotId} paused`);
  }
};

// Reset a specific robot to initial state
const resetRobot = (robotId) => {
  const robot = getRobotById(robotId);
  if (robot) {
    robot.battery = 100;
    robot.progress = 0;
    robot.position = 0;
    robot.status = 'Idle';
    addLog(`${robotId} reset`);
    console.log(`${robotId} reset`);
  }
};

// ============================================================================
// FLEET-LEVEL CONTROL
// ============================================================================

// Start all robots in the fleet
const startAllRobots = () => {
  robots.forEach(robot => startRobot(robot.id));
  addLog('All robots started');
};

// Pause all robots in the fleet
const pauseAllRobots = () => {
  robots.forEach(robot => pauseRobot(robot.id));
  addLog('All robots paused');
};

// Reset all robots to initial state
const resetAllRobots = () => {
  robots.forEach(robot => resetRobot(robot.id));
  addLog('All robots reset');
};

// ============================================================================
// SIMULATION & UPDATES
// ============================================================================

// Update all robots independently in each simulation cycle.
// This function should be called periodically (e.g., every 500ms or 1s).
const updateAllRobots = () => {
  robots.forEach(robot => {
    if (robot.status === 'Active') {
      // Move robot along its row
      updateRobotPosition(robot.id);
      
      // Simulate battery drain during active work
      updateRobotData(robot.id, { batteryChange: -0.5 });
      
      // Check for low battery and switch to charging if needed
      checkLowBattery(robot.id);
      
      // Check if battery is depleted
      checkBatteryDepleted(robot.id);
      
      // Check if task is complete
      checkTaskCompletion(robot.id);
    } else if (robot.status === 'Charging') {
      // Simulate battery charging when idle
      updateRobotData(robot.id, { batteryChange: 2 });
      
      // Switch back to Active when charged
      if (robot.battery >= 90) {
        robot.status = 'Active';
        addLog(`${robot.id} charging complete, resuming work`);
      }
    }
    // Idle and Fault robots don't update position or battery
  });
};

// ============================================================================
// EXPORTS
// ============================================================================

module.exports = {
  // Fleet data
  robots,

  // Utility functions
  getRobotById,

  // State management
  updateRobotData,
  updateRobotPosition,

  // Monitoring helpers
  checkTaskCompletion,
  checkLowBattery,
  checkBatteryDepleted,

  // Individual robot control
  startRobot,
  pauseRobot,
  resetRobot,

  // Fleet control
  startAllRobots,
  pauseAllRobots,
  resetAllRobots,

  // Simulation
  updateAllRobots,
};
