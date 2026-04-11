const { pool } = require("../config/db");

const initializeDatabase = async () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS schools (
      id         INT AUTO_INCREMENT PRIMARY KEY,
      name       VARCHAR(255)  NOT NULL,
      address    VARCHAR(500)  NOT NULL,
      latitude   FLOAT         NOT NULL,
      longitude  FLOAT         NOT NULL,
      created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;

  try {
    await pool.query(createTableQuery);
    console.log("✅ Schools table ready");
  } catch (err) {
    console.error("❌ Failed to initialize database schema:", err.message);
    throw err;
  }
};

module.exports = initializeDatabase;