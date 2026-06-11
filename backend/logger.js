// Log storage for robot activity.
// Now saves logs to SQLite database for persistence, while keeping an in-memory cache for fast access.

const { addLogToDatabase, getLogsFromDatabase } = require('./database');

// In-memory cache of logs (same as before, for backward compatibility)
const robotLogs = [];

// Load existing logs from database on startup
const loadLogsFromDatabase = () => {
  getLogsFromDatabase((err, logs) => {
    if (!err && logs.length > 0) {
      robotLogs.push(...logs);
      console.log(`✅ Loaded ${logs.length} existing logs from database`);
    }
  });
};

// addLog(message): add a new log entry with a timestamp.
// Saves to both in-memory array and SQLite database
const addLog = (message) => {
  const timestamp = new Date().toISOString();
  
  // Add to in-memory array (for fast access)
  robotLogs.push({ timestamp, message });
  
  // Also save to database (for persistence)
  addLogToDatabase(message);
};

module.exports = {
  robotLogs,
  addLog,
  loadLogsFromDatabase,
};
