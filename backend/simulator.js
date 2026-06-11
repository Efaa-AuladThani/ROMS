// Fleet Simulator: Simulates robot movements and state changes for all robots in the fleet.
// In production, MQTT will replace this simulator with real robot data.

const { robots, updateAllRobots } = require('./robotController');

// ============================================================================
// SIMULATION CYCLE
// ============================================================================

// Update all robots in the fleet and display their current status
const simulateFleetUpdate = () => {
  // Update all robots independently (battery, position, status, etc.)
  updateAllRobots();

  // Display the status of each robot in the fleet
  console.log('\n📊 Fleet Update Cycle:');
  console.log('─────────────────────────────────────────────────────────────');

  robots.forEach(robot => {
    console.log(
      `${robot.id} | Status: ${robot.status.padEnd(8)} | Battery: ${String(
        robot.battery.toFixed(0)
      ).padStart(3)}% | Progress: ${String(robot.progress).padStart(3)}% | Position: ${String(
        robot.position
      ).padStart(3)}`
    );
  });

  console.log('─────────────────────────────────────────────────────────────\n');
};

// ============================================================================
// START SIMULATION
// ============================================================================

// Start the fleet simulation: update all robots every 1 second
const startSimulation = () => {
  // Initial log
  console.log('🤖 Fleet Simulation Started - Updating every 1 second\n');

  // Run simulation cycle every 1 second
  setInterval(simulateFleetUpdate, 1000);
};

// ============================================================================
// EXPORTS
// ============================================================================

module.exports = {
  startSimulation,
};