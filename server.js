const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "hannah";
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readStatus() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch {
    return { status: "okay", updatedAt: new Date().toISOString() };
  }
}

function saveStatus(status) {
  const data = { status, updatedAt: new Date().toISOString() };
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  return data;
}

app.get("/api/status", (req, res) => {
  res.json(readStatus());
});

app.post("/api/status", (req, res) => {
  const { password, status } = req.body || {};

  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Wrong password." });
  }

  if (!["bad", "okay", "good"].includes(status)) {
    return res.status(400).json({ error: "Invalid status." });
  }

  res.json(saveStatus(status));
});

app.listen(PORT, () => {
  console.log(`How Is Hannah Feeling? is running on port ${PORT}`);
});
