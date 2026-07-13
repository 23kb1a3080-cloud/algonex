require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const rateLimit = require("express-rate-limit");
const path = require("path");
const { createProxyMiddleware } = require("http-proxy-middleware");

const userRoutes = require("./routes/userRoutes");
const courseRoutes = require("./routes/courseRoutes");
const challengeRoutes = require("./routes/challengeRoutes");
const hackathonRoutes = require("./routes/hackathonRoutes");
const certificateRoutes = require("./routes/certificateRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const NEXT_PORT = process.env.NEXT_PORT || 3000;

// Security (relaxed CSP so proxied Next.js assets load fine)
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());

// CORS
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: "Too many requests, please try again later." },
});
app.use("/api", limiter);

// Body parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Logging (dev only)
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Health check
app.get("/health", (req, res) =>
  res.json({ status: "ok", env: process.env.NODE_ENV, timestamp: new Date() })
);

// API routes
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/hackathons", hackathonRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

// Admin panel — serve the Vite build from admin/dist
const adminDist = path.join(__dirname, "../../admin/dist");
app.use("/admin", express.static(adminDist));
// SPA fallback for client-side routing inside admin
app.get("/admin/*", (req, res) => {
  res.sendFile(path.join(adminDist, "index.html"));
});

// Client (Next.js) — proxy all remaining requests to Next.js on port 3000
app.use(
  "/",
  createProxyMiddleware({
    target: `http://localhost:${NEXT_PORT}`,
    changeOrigin: true,
    ws: true,
    on: {
      error: (err, req, res) => {
        if (res && typeof res.status === "function") {
          res.status(502).json({
            error:
              "Client app is not running. Start it with: cd client && npm run dev",
          });
        }
      },
    },
  })
);

app.listen(PORT, () => {
  console.log(`\n🚀 Algonexz — all services on http://localhost:${PORT}`);
  console.log(`   Client  →  http://localhost:${PORT}/`);
  console.log(`   Admin   →  http://localhost:${PORT}/admin/`);
  console.log(`   API     →  http://localhost:${PORT}/api/`);
  console.log(`   Health  →  http://localhost:${PORT}/health\n`);
});

module.exports = app;
