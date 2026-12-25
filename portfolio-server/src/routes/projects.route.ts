import { Router } from "express";
import { projects } from "../data/projects.js";
import { sendSuccessResponse } from "../libs/response-handler.js";

const router = Router();

router.get("/", (_req, res) => {
  res.setHeader(
    "Cache-Control",
    "public, max-age=300, stale-while-revalidate=600",
  );
  sendSuccessResponse(res, 200, "Projects retrieved successfully.", projects);
});

export default router;
