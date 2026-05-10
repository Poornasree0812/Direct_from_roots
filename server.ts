import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import rateLimit from "express-rate-limit";
import { createProxyMiddleware } from "http-proxy-middleware";

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100,
  message: { error: "Too many requests, please try again later." }
});

async function startServer() {
  const app = express();
  const PORT = 3000;
  const JAVA_BACKEND_URL = "http://localhost:8080";

  // Security Headers for Production/Pilot Readiness
  app.use((req, res, next) => {
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    // Updated CSP to allow localhost if needed (though usually not in prod)
    res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline' https://checkout.razorpay.com; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://generativelanguage.googleapis.com https://*.googleapis.com; frame-src https://checkout.razorpay.com");
    next();
  });

  // Proxy API requests to Java Spring Boot Backend
  app.use("/api", createProxyMiddleware({
    target: JAVA_BACKEND_URL,
    changeOrigin: true,
    on: {
      error: (err, req, res) => {
        console.warn("Java Backend not reachable, verify if Spring Boot is running on 8080");
      }
    }
  }));

  app.use(express.json());
  app.use("/api/", apiLimiter);

  // Health Check - Crucial for Cloud Run / Pilot Monitoring
  app.get("/api/health-status", (req, res) => {
    res.json({ 
      status: "proxy-active", 
      upstream: JAVA_BACKEND_URL
    });
  });

  // --- Vite Middleware for React Frontend ---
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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Development Server running on http://localhost:${PORT}`);
  });
}

startServer();
