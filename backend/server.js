const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// koneksi database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // sesuaikan
  password: "",      // sesuaikan
  database: "todo_app"
});

// ambil semua todos
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) return res.json({ error: err });
    res.json(result);
  });
});

// tambah todo
app.post("/todos", (req, res) => {
  const { title } = req.body;
  db.query("INSERT INTO todos (title, done) VALUES (?, ?)", [title, false], (err, result) => {
    if (err) return res.json({ error: err });
    res.json({ id: result.insertId, title, done: false });
  });
});

// update toggle selesai/belum
app.put("/todos/:id", (req, res) => {
  const { id } = req.params;
  const { done } = req.body;
  db.query("UPDATE todos SET done = ? WHERE id = ?", [done, id], (err) => {
    if (err) return res.json({ error: err });
    res.json({ success: true });
  });
});

// hapus todo
app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM todos WHERE id = ?", [id], (err) => {
    if (err) return res.json({ error: err });
    res.json({ success: true });
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
