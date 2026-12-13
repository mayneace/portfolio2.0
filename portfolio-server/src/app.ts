import compression from "compression";
import cors from "cors";
import mongoose from "mongoose";
import express, { type NextFunction, Response, Request } from "express";
import helmet from "helmet";
import { env } from "./config/keys.js";
import {
  appErrorHandler,
  createExpressLogger,
  notFoundRoutes,
} from "./middleware/error.middleware.js";
import { apiRateLimiter } from "./middleware/rateLimiter.js";
import contactRoute from "./routes/contact.route.js";

declare global {
  namespace Express {
    interface Request {
      requestTime?: string;
      rawBody?: Buffer;
    }
  }
}

const app = express();

// Behind a host's proxy (Render, Railway, etc.) so the rate limiter sees the
// visitor's real IP instead of the proxy's. Change the number if you have more proxies.
app.set("trust proxy", 1);

app.use(helmet());

//cors configuration
const allowedOrigins: string[] = [
  env.CLIENT_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
].filter(Boolean) as string[];

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  optionsSuccessStatus: 200,
};

app.use(compression());
app.use(createExpressLogger());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use((req: Request, res: Response, next: NextFunction) => {
  req.requestTime = new Date().toISOString();
  next();
});

app.get("/health", (_req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res
    .status(dbUp ? 200 : 503)
    .json({ status: dbUp ? "ok" : "database unavailable" });
});

// Used by hosting platforms and uptime pingers
app.get("/health", (req: Request, res: Response) => {
  res
    .status(200)
    .json({
      status: "success",
      message: "Server is running",
      environment: env.NODE_ENV,
      timeStamp: req.requestTime,
      uptime: process.uptime(),
    });
});

app.use("/api", apiRateLimiter);
app.use("/api/contact", contactRoute);

app.use(notFoundRoutes);
app.use(appErrorHandler);

export default app;
