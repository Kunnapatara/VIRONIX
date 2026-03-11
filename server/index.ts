import "dotenv/config";
import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import { startDatabaseLifecycle } from "./db/connection";
import { startTopicScheduler } from "./modules/topic_scheduler";

const app = express();
const httpServer = createServer(app);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}

app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (req.path.startsWith("/api")) {
      log(`${req.method} ${req.path} ${res.statusCode} in ${duration}ms`);
    }
  });
  next();
});

(async () => {
  try {
    console.log("[INIT] environment loaded");

    // 1. Register API Routes (Routes should handle DB unavailability gracefully)
    await registerRoutes(httpServer, app);

    // 2. Error Handling Middleware
    app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      console.error("[SERVER] ❌ Error:", err);
      if (!res.headersSent) {
        res.status(status).json({ message });
      }
    });

    // 3. Setup Vite or Static Assets
    if (process.env.NODE_ENV === "production") {
      serveStatic(app);
    } else {
      const { setupVite } = await import("./vite");
      await setupVite(httpServer, app);
    }

    // 4. Start Server immediately
    const port = parseInt(process.env.PORT || "32110", 10);
    httpServer.listen(port, "0.0.0.0", () => {
      console.log(`[SERVER] running on port ${port}`);
      
      // 5. Start Database Lifecycle in the background
      startDatabaseLifecycle().catch(err => {
        console.error("[INIT] ❌ Background database initialization failed:", err);
      });

      // 6. Start Topic Scheduler
      startTopicScheduler();
    });
  } catch (error) {
    console.error("[SERVER] ❌ CRITICAL: Failed to start server:", error instanceof Error ? error.message : error);
    process.exit(1);
  }
})();