import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { createServer } from "http";
import { Server } from "socket.io";

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    }
  });

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Socket.IO logic for live odds
  const generateInitialEvents = () => {
    return [
      { id: "1", sport: "Soccer", team1: "Club America", team2: "Chivas", score1: 1, score2: 0, time: "45'", odds: { 1: 1.85, X: 3.20, 2: 4.50 } },
      { id: "2", sport: "Soccer", team1: "Cruz Azul", team2: "Pumas UNAM", score1: 0, score2: 0, time: "12'", odds: { 1: 2.10, X: 2.90, 2: 3.10 } },
      { id: "3", sport: "Basketball", team1: "Lakers", team2: "Warriors", score1: 102, score2: 98, time: "Q4 2:00", odds: { 1: 1.40, X: 0, 2: 2.80 } },
      { id: "4", sport: "Tennis", team1: "C. Alcaraz", team2: "N. Djokovic", score1: 2, score2: 1, time: "Set 4", odds: { 1: 1.65, X: 0, 2: 2.20 } }
    ];
  };

  let liveEvents = generateInitialEvents();

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
    socket.emit("initial_events", liveEvents);

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  // Simulate live odds changing every 2 seconds
  setInterval(() => {
    const updatedEvents = liveEvents.map(event => {
      // Randomly change odds slightly
      if (Math.random() > 0.5) {
        return event; // no change
      }
      
      const newOdds = { ...event.odds };
      const changeKey = Object.keys(newOdds)[Math.floor(Math.random() * Object.keys(newOdds).length)] as keyof typeof newOdds;
      
      if (newOdds[changeKey] > 0) {
          const delta = (Math.random() * 0.2) - 0.1; // -0.1 to +0.1
          const rawVal = newOdds[changeKey] + delta;
          newOdds[changeKey] = Number(rawVal.toFixed(2));
      }

      return { ...event, odds: newOdds };
    });
    
    liveEvents = updatedEvents;
    io.emit("odds_update", updatedEvents);
  }, 2000);


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Support SPA routing in Express 5 syntax:
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
