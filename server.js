const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Off2Online Backend is Running 🚀");
});


const USERS_FILE = "./users.json";
const ORDERS_FILE = "./orders.json";

/* Utility Functions */
function readData(file) {
  return JSON.parse(fs.readFileSync(file));
}

function writeData(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

/* ================= SIGNUP ================= */
app.post("/signup", (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.json({ success: false, message: "All fields required" });
  }

  const users = readData(USERS_FILE);

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.json({ success: false, message: "User already exists" });
  }

  users.push({ name, email, password, role });
  writeData(USERS_FILE, users);

  res.json({ success: true });
});

app.post("/signup", (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.json({ success: false });
  }

  res.json({ success: true });
});


/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const users = readData(USERS_FILE);

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.json({ success: false });
  }

  res.json({ success: true, role: user.role });
});

/* ================= CREATE ORDER ================= */
app.post("/order", (req, res) => {
  const orders = readData(ORDERS_FILE);
  orders.push(req.body);
  writeData(ORDERS_FILE, orders);

  res.json({ success: true });
});

/* ================= GET ORDERS ================= */
app.get("/orders", (req, res) => {
  const orders = readData(ORDERS_FILE);
  res.json(orders);
});

/* ================= START SERVER ================= */
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const users = readData("users.json");
  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.json({ success: false });
  }

  res.json({
    success: true,
    role: user.role
  });
});
