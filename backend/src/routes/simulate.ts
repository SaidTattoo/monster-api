import { Router } from "express";
import { z } from "zod";
import { simulateEvent } from "../services/simulationService";

const router = Router();

const simulateEventSchema = z.object({
  type: z.enum(["DROUGHT", "PLAGUE"]),
  intensity: z.number().int().min(1).max(10).optional(),
  steps: z.number().int().min(1).max(10).optional()
});

// POST /simulate - Calcula el impacto de un evento sin persistir
router.post("/", async (req, res, next) => {
  try {
    const parsed = simulateEventSchema.parse(req.body);
    const result = await simulateEvent(parsed);
    res.json(result);
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ 
        error: { 
          message: "Invalid request body", 
          details: err.errors 
        } 
      });
    }
    next(err);
  }
});

export default router;

