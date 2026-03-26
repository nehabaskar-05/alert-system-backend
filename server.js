const express = require("express");
const cors = require("cors");
const pool = require("./db");
// Feature branch update
const app = express();

app.use(cors());
app.use(express.json());

/* TEST ROUTE */
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* CREATE ALERT */
app.post("/alerts", async (req, res) => {
  try {
    const { pan, file_key } = req.body;

    const result = await pool.query(
      "INSERT INTO alerts (pan, file_key) VALUES ($1, $2) RETURNING *",
      [pan, file_key]
    );

    res.status(201).json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* READ ALERT BY PAN */
app.get("/alerts/:pan", async (req, res) => {
  try {
    const { pan } = req.params;

    const result = await pool.query(
      "SELECT * FROM alerts WHERE pan = $1",
      [pan]
    );

    res.json(result.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* UPDATE ALERT */
app.put("/alerts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { pan, file_key } = req.body;

    const result = await pool.query(
      "UPDATE alerts SET pan=$1, file_key=$2 WHERE id=$3 RETURNING *",
      [pan, file_key, id]
    );

    res.json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* DELETE ALERT*/
app.delete("/alerts/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM alerts WHERE id=$1", [id]);

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running");
});