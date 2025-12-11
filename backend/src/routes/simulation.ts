import { Router } from "express";
import { z } from "zod";
import {
  getSimulationHistory,
  simulateStep
} from "../services/ecosystemService";
import { simulateEvent } from "../services/simulationService";

const router = Router();

const simulationSchema = z.object({
  event: z.enum(["drought", "predator_invasion", "plague", "climate_shift"]),
  intensity: z.number().min(0).max(1)
});

const simulateEventSchema = z.object({
  type: z.enum(["DROUGHT", "PLAGUE"]),
  intensity: z.number().int().min(1).max(10).optional()
});

// POST /simulate - Calcula el impacto de un evento sin persistir
router.post("/simulate", async (req, res, next) => {
  try {
    const parsed = simulateEventSchema.parse(req.body);
    const result = await simulateEvent(parsed);
    res.json(result);
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: { message: "Invalid request body", details: err.errors } });
    }
    next(err);
  }
});

router.get("/:slug/history", async (req, res, next) => {
  try {
    const steps = req.query.steps ? Number(req.query.steps) : 10;
    const history = await getSimulationHistory(req.params.slug, steps);
    res.json(history);
  } catch (err) {
    next(err);
  }
});

router.post("/:slug/step", async (req, res, next) => {
  try {
    const parsed = simulationSchema.parse(req.body);
    const result = await simulateStep(req.params.slug, parsed);
    res.json(result);
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors });
    }
    next(err);
  }
});

export default router;