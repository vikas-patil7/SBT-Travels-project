import { Router, type IRouter } from "express";
import healthRouter from "./health";
import busesRouter from "./buses";
import parcelsRouter from "./parcels";
import toursRouter from "./tours";
import inquiriesRouter from "./inquiries";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(busesRouter);
router.use(parcelsRouter);
router.use(toursRouter);
router.use(inquiriesRouter);
router.use(statsRouter);

export default router;
