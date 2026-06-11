// Database setup and operations for SQLite
// This file handles all database-related functionality

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create a database file in the backend folder
const dbPath = path.join(__dirname, 'robot_logs.db');

// Create a new database connection
// The 'verbose()' mode helps with debugging by logging all SQL queries
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Error opening database:', err.message);
  } else {
    console.log('✅ Connected to SQLite database at:', dbPath);
  }
});

// Initialize the database - create the logs table if it doesn't exist
const initializeDatabase = () => {
  db.run(
    `CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp TEXT NOT NULL,
      message TEXT NOT NULL
    )`,
    (err) => {
      if (err) {
        console.error('❌ Error creating logs table:', err.message);
      } else {
        console.log('✅ Logs table ready');
      }
    }
  );
};

// Add a new log entry to the database
// Parameters: message (string), callback function (optional)
const addLogToDatabase = (message, callback) => {
  const timestamp = new Date().toISOString();
  
  db.run(
    'INSERT INTO logs (timestamp, message) VALUES (?, ?)',
    [timestamp, message],
    function(err) {
      if (err) {
        console.error('❌ Error inserting log:', err.message);
        if (callback) callback(err);
      } else {
        console.log('📝 Log added to database:', message);
        if (callback) callback(null, { id: this.lastID, timestamp, message });
      }
    }
  );
};

// Get all logs from the database
// Parameters: callback function
const getLogsFromDatabase = (callback) => {
  db.all(
    'SELECT id, timestamp, message FROM logs ORDER BY id ASC',
    (err, rows) => {
      if (err) {
        console.error('❌ Error reading logs:', err.message);
        callback(err, []);
      } else {
        // Format logs to match the original in-memory format
        const formattedLogs = rows.map(row => ({
          timestamp: row.timestamp,
          message: row.message
        }));
        callback(null, formattedLogs);
      }
    }
  );
};

// Close the database connection (call this on server shutdown)
const closeDatabase = () => {
  db.close((err) => {
    if (err) {
      console.error('❌ Error closing database:', err.message);
    } else {
      console.log('✅ Database connection closed');
    }
  });
};

// Export the functions so other files can use them
module.exports = {
  initializeDatabase,
  addLogToDatabase,
  getLogsFromDatabase,
  closeDatabase,
  db // Export the database connection if needed for advanced operations
};
