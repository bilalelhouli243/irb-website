import { Router, type IRouter } from "express";
import { db, enquiriesTable } from "@workspace/db";
import { CreateEnquiryBody, CreateEnquiryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/enquiries", async (req, res): Promise<void> => {
  const input = req.body && typeof req.body === "object"
    ? Object.fromEntries(Object.entries(req.body).map(([key, value]) => [
        key, typeof value === "string" ? value.trim() : value,
      ]))
    : req.body;
  const parsed = CreateEnquiryBody.safeParse(input);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check your contact details and job description." });
    return;
  }
  if (parsed.data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parsed.data.email)) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }
  if (!/^[+\d\s()-]{8,30}$/.test(parsed.data.phone)) {
    res.status(400).json({ error: "Please enter a valid phone number." });
    return;
  }
  if (parsed.data.photoPath && !/^\/objects\/uploads\/[0-9a-f-]{36}$/i.test(parsed.data.photoPath)) {
    res.status(400).json({ error: "Please upload a valid job photo." });
    return;
  }
  try {
    const [enquiry] = await db.insert(enquiriesTable).values(parsed.data).returning({ id: enquiriesTable.id });
    res.status(201).json(CreateEnquiryResponse.parse({
      reference: `IRB-${enquiry.id.toUpperCase()}`,
      message: "Your job enquiry has been recorded. Keep your reference for your records. This is an enquiry, not a confirmed booking.",
    }));
  } catch (error) {
    req.log.error({ err: error }, "Unable to record job enquiry");
    res.status(503).json({ error: "Your enquiry could not be saved. Please try again shortly." });
  }
});

export default router;
