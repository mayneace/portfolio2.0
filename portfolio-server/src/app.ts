import compression from "compression";
import cors from "cors";
import mongoose from "mongoose";
import express, { type NextFunction, Response, Request } from "express";
import helmet from "helmet";
import { env } from "./config/keys.js";
import {
  appErrorHandler,
  createExpressLogger,
  ErrorResponse,
  notFoundRoutes,
} from "./middleware/error.middleware.js";
import { apiRateLimiter } from "./middleware/rateLimiter.js";
import contactRoute from "./routes/contact.route.js";
import projectsRoute from "./routes/projects.route.js";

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
// CLIENT_URL is a comma-separated list in .env, parsed into an array by keys.ts
const allowedOrigins: string[] = env.CLIENT_URL;

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new ErrorResponse("Not allowed by CORS", 403));
    }
  },
  credentials: true,
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
  optionsSuccessStatus: 200,
};

// Must be registered before the routes (and before the rate limiter) so
// preflight requests are answered and every response carries the CORS headers.
app.use(cors(corsOptions));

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
  res.status(200).json({
    status: "success",
    message: "Server is running",
    environment: env.NODE_ENV,
    timeStamp: req.requestTime,
    uptime: process.uptime(),
  });
});

app.use("/api", apiRateLimiter);
app.use("/api/contact", contactRoute);
app.use("/api/projects", projectsRoute);

app.use(notFoundRoutes);
app.use(appErrorHandler);

export default app;
