import { Router } from "express";
import { db } from "@workspace/db";
import { toursTable } from "@workspace/db";

const router = Router();

router.get("/tours", async (req, res) => {
  try {
    const tours = await db.select().from(toursTable);
    res.json(tours.map(t => ({
      ...t,
      highlights: t.highlights ?? [],
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to get tours");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
