import { Router } from "express";
import {
  getHabitats,
  getHabitatBySlug,
  getHabitatCreatures
} from "../services/ecosystemService";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const habitats = await getHabitats();
    res.json(habitats);
  } catch (err) {
    next(err);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const habitat = await getHabitatBySlug(req.params.slug);
    if (!habitat) {
      return res.status(404).json({ error: { message: "Habitat not found" } });
    }
    res.json(habitat);
  } catch (err) {
    next(err);
  }
});

router.get("/:slug/creatures", async (req, res, next) => {
  try {
    const habitat = await getHabitatCreatures(req.params.slug);
    if (!habitat) {
      return res.status(404).json({ error: { message: "Habitat not found" } });
    }
    res.json(habitat.creatures);
  } catch (err) {
    next(err);
  }
});

export default router;