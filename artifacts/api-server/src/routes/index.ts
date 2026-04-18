import { Router, type IRouter } from "express";
import healthRouter from "./health";
import signalsRouter from "./signals";
import watchlistRouter from "./watchlist";
import marketRouter from "./market";
import sessionsRouter from "./sessions";

const router: IRouter = Router();

router.use(healthRouter);
router.use(signalsRouter);
router.use(watchlistRouter);
router.use(marketRouter);
router.use(sessionsRouter);

export default router;
