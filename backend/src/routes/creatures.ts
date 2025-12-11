import { Router } from "express";
import {
  getCreatures,
  getCreatureById,
  getFoodChainForCreature
} from "../services/ecosystemService";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    // Leer y validar query params
    const rarity = req.query.rarity as string | undefined;
    const habitatId = req.query.habitatId as string | undefined;
    
    // Validar y normalizar paginación
    let page = 1;
    let pageSize = 10;
    
    if (req.query.page) {
      const pageParam = Number(req.query.page);
      if (!isNaN(pageParam) && pageParam >= 1) {
        page = Math.floor(pageParam);
      }
    }
    
    if (req.query.pageSize) {
      const pageSizeParam = Number(req.query.pageSize);
      if (!isNaN(pageSizeParam) && pageSizeParam >= 1) {
        pageSize = Math.min(Math.floor(pageSizeParam), 50); // Máximo 50
      }
    }

    // Construir filtros
    const filters: { rarity?: string; habitatId?: string } = {};
    if (rarity) {
      filters.rarity = rarity;
    }
    if (habitatId) {
      filters.habitatId = habitatId;
    }

    // Llamar al servicio con filtros y paginación
    const result = await getCreatures(
      Object.keys(filters).length > 0 ? filters : undefined,
      { page, pageSize }
    );

    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const creature = await getCreatureById(req.params.id);
    if (!creature) {
      return res.status(404).json({ error: { message: "Creature not found" } });
    }
    res.json(creature);
  } catch (err) {
    next(err);
  }
});

router.get("/:id/food-chain", async (req, res, next) => {
  try {
    const chain = await getFoodChainForCreature(req.params.id);
    if (!chain) {
      return res.status(404).json({ error: { message: "Creature not found" } });
    }
    res.json(chain);
  } catch (err) {
    next(err);
  }
});

export default router;
