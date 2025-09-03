import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors"

const app = express();
const server = http.createServer(app);

app.use(cors())

// setup socket.io server
const io = new Server(server, {
  cors: {
    origin: "*", // allow all origins (configure in prod)
    methods: ["GET", "POST"],
  },
});

// listen for client connections
io.on("connection", (socket) => {
  console.log("✅ New client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

// simple route for admin trigger
app.get("/admin-refresh", (req, res) => {
  io.emit("refresh_products"); // 🔥 notify all clients
  res.send("Triggered refresh for all users!");
});

server.listen(4000, () => {
  console.log("🚀 Server running on http://localhost:4000");
});
