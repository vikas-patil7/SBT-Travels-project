import { Router } from "express";
import { db } from "@workspace/db";
import { inquiriesTable } from "@workspace/db";
import { CreateInquiryBody } from "@workspace/api-zod";

const router = Router();

router.post("/inquiries", async (req, res) => {
  const parse = CreateInquiryBody.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ error: "Invalid inquiry data" });
    return;
  }
  try {
    const [inquiry] = await db.insert(inquiriesTable).values(parse.data).returning();
    res.status(201).json({
      ...inquiry,
      createdAt: inquiry.createdAt?.toISOString() ?? new Date().toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create inquiry");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
