const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));


let todos = [];

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  todos.push(req.body);
  res.json({ ok: true });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

app.use((req, res, next) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  req.ClientIP = ip;
  next();
});

let todosByIP = {};

app.get("/todos", (req, res) => {
  const ip = req.ClientIP;
  res.json(todosByIP[ip] || [])
});

app.post("/todos", (req, res) => {
  const ip = req.clientIp;
  if (!todosByIp[ip]) todosByIp[ip] = [];
  todosByIp[ip].push(req.body);
  res.json({ ok: true });
});