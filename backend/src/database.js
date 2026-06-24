const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../chat_messages.db');
let db;
let dbReady = false;

// Initialize database with proper promise handling
const initializeDatabase = () => {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Error opening database:', err);
        reject(err);
      } else {
        console.log('Connected to SQLite database at:', dbPath);
        db.run(
          `CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            message TEXT NOT NULL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
          )`,
          (err) => {
            if (err) {
              console.error('Error creating table:', err);
              reject(err);
            } else {
              console.log('Messages table ready');
              dbReady = true;
              resolve();
            }
          }
        );
      }
    });
  });
};

// Initialize on module load
initializeDatabase().catch(err => {
  console.error('Failed to initialize database:', err);
});

// Insert a message
const saveMessage = (username, message) => {
  return new Promise((resolve, reject) => {
    if (!dbReady) {
      reject(new Error('Database not ready'));
      return;
    }
    db.run(
      'INSERT INTO messages (username, message) VALUES (?, ?)',
      [username, message],
      function(err) {
        if (err) {
          console.error('Error inserting message:', err);
          reject(err);
        } else {
          const msg = { id: this.lastID, username, message, timestamp: new Date().toISOString() };
          console.log('Message inserted:', msg);
          resolve(msg);
        }
      }
    );
  });
};

// Get message history
const getMessageHistory = (limit = 50) => {
  return new Promise((resolve, reject) => {
    if (!dbReady) {
      console.warn('Database not ready for history query');
      resolve([]);
      return;
    }
    db.all(
      'SELECT * FROM messages ORDER BY timestamp ASC LIMIT ?',
      [limit],
      (err, rows) => {
        if (err) {
          console.error('Error fetching message history:', err);
          reject(err);
        } else {
          console.log(`Retrieved ${rows ? rows.length : 0} messages from database`);
          resolve(rows || []);
        }
      }
    );
  });
};

// Clear all messages (optional)
const clearMessages = () => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM messages', (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};

module.exports = {
  db,
  saveMessage,
  getMessageHistory,
  clearMessages
};
