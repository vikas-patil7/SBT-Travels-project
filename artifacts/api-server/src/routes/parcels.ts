import { Router } from "express";
import { db } from "@workspace/db";
import { parcelsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/parcels/:trackingId", async (req, res) => {
  const { trackingId } = req.params;
  try {
    const [parcel] = await db.select().from(parcelsTable).where(eq(parcelsTable.trackingId, trackingId.toUpperCase()));
    if (!parcel) {
      res.status(404).json({ error: "Parcel not found" });
      return;
    }
    res.json({
      ...parcel,
      timeline: parcel.timeline as object[],
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get parcel");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
