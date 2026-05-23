import { Router } from "express";

const router = Router();

router.get("/stats", async (_req, res) => {
  res.json({
    happyCustomers: 12500,
    routes: 280,
    supportHours: "24/7",
    parcelsDelivered: 45000,
    yearsOfService: 15,
  });
});

export default router;
