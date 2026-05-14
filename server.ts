import express from "express";
import path from "path";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Robot simulation state
  let robotState = {
    battery: 85,
    cpuLoad: 24,
    temp: 42,
    signal: 98,
    status: "Operational",
    pos: { x: 0, y: 0, z: 0 },
    rotation: 0,
    activeTasks: ["Navigation Calibration"],
    logs: [
      { id: 1, type: "info", msg: "System initialized", time: new Date().toISOString() },
      { id: 2, type: "success", msg: "Neural link established", time: new Date().toISOString() },
    ],
  };

  // Simulate updates
  setInterval(() => {
    robotState.cpuLoad = Math.floor(20 + Math.random() * 15);
    robotState.battery = Math.max(0, robotState.battery - 0.01);
    robotState.temp = 40 + Math.random() * 5;
    
    io.emit("robot_status", robotState);
  }, 2000);

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
    socket.emit("robot_status", robotState);

    socket.on("move_command", (command) => {
      console.log("Movement command received:", command);
      const log = {
        id: Date.now(),
        type: "command",
        msg: `Executing movement: ${command.action}`,
        time: new Date().toISOString()
      };
      robotState.logs.unshift(log);
      if (robotState.logs.length > 50) robotState.logs.pop();
      io.emit("robot_log", log);
      io.emit("robot_status", robotState);
    });

    socket.on("voice_command", (text) => {
       const log = {
        id: Date.now(),
        type: "voice",
        msg: `Voice command matched: "${text}"`,
        time: new Date().toISOString()
      };
      robotState.logs.unshift(log);
      io.emit("robot_log", log);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
