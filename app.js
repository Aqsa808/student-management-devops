const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [];
let nextId = 1;

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/students", (req, res) => res.json(students));

app.post("/api/students", (req, res) => {
  const { name, email, course } = req.body;
  if (!name || !email)
    return res.status(400).json({ error: "name and email required" });
    if (!/\S+@\S+\.\S+/.test(email)) return res.status(400).json({ error: 'invalid email format' });
  const student = { id: nextId++, name, email, course: course || "" };
  students.push(student);
  res.status(201).json(student);
});

app.put("/api/students/:id", (req, res) => {
  const s = students.find((x) => x.id === Number(req.params.id));
  if (!s) return res.status(404).json({ error: "not found" });
  Object.assign(s, req.body, { id: s.id });
  res.json(s);
});

app.delete("/api/students/:id", (req, res) => {
  const i = students.findIndex((x) => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ error: "not found" });
  students.splice(i, 1);
  res.status(204).end();
});

app.reset = () => {
  students = [];
  nextId = 1;
};
module.exports = app;
