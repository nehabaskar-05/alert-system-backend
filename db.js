const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "alert_db",
  password: "9884138703",
  port: 5432,
});

module.exports = pool;