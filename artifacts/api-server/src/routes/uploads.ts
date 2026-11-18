import { Router, type IRouter } from "express";
import { RequestUploadUrlBody, RequestUploadUrlResponse } from "@workspace/api-zod";
import { ObjectStorageService } from "../lib/objectStorage";

const router: IRouter = Router();
const storage = new ObjectStorageService();
const requestsByIp = new Map<string, { count: number; expiresAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_URLS_PER_WINDOW = 6;

router.post("/storage/uploads/request-url", async (req, res): Promise<void> => {
  const parsed = RequestUploadUrlBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Choose a JPG, PNG or WebP photo under 8 MB." });
    return;
  }

  const ip = req.ip ?? "unknown";
  const now = Date.now();
  for (const [key, value] of requestsByIp) {
    if (value.expiresAt <= now) requestsByIp.delete(key);
  }
  const rate = requestsByIp.get(ip);
  if (rate && rate.count >= MAX_URLS_PER_WINDOW && rate.expiresAt > now) {
    res.status(429).json({ error: "Too many photo uploads. Please try again later." });
    return;
  }
  requestsByIp.set(ip, rate && rate.expiresAt > now
    ? { ...rate, count: rate.count + 1 }
    : { count: 1, expiresAt: now + WINDOW_MS });

  try {
    const uploadURL = await storage.getObjectEntityUploadURL();
    const objectPath = storage.normalizeObjectEntityPath(uploadURL);
    res.json(RequestUploadUrlResponse.parse({ uploadURL, objectPath }));
  } catch (error) {
    req.log.error({ err: error }, "Unable to create quote photo upload URL");
    res.status(503).json({ error: "Photo upload is temporarily unavailable." });
  }
});

export default router;
