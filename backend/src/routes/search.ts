import { Router } from "express";
import { searchCreatures } from "../services/searchService";

const router = Router();

// GET /search/creatures - Advanced search with filters and sorting
router.get("/creatures", async (req, res, next) => {
  try {
    // Extract and validate query parameters
    const filters = {
      q: req.query.q as string | undefined,
      rarity: req.query.rarity as string | undefined,
      size: req.query.size as string | undefined,
      diet: req.query.diet as string | undefined,
      habitatSlug: req.query.habitatSlug as string | undefined,
      sortBy: req.query.sortBy as string | undefined,
      order: req.query.order as string | undefined,
      page: req.query.page ? Number(req.query.page) : undefined,
      pageSize: req.query.pageSize ? Number(req.query.pageSize) : undefined,
    };

    // Validate page and pageSize
    if (filters.page !== undefined && (isNaN(filters.page) || filters.page < 1)) {
      return res.status(400).json({
        error: { message: "page must be a positive integer" },
      });
    }

    if (
      filters.pageSize !== undefined &&
      (isNaN(filters.pageSize) || filters.pageSize < 1)
    ) {
      return res.status(400).json({
        error: { message: "pageSize must be a positive integer" },
      });
    }

    // Validate sortBy
    if (
      filters.sortBy &&
      !["name", "rarity", "basePopulation"].includes(filters.sortBy)
    ) {
      return res.status(400).json({
        error: {
          message: "sortBy must be one of: name, rarity, basePopulation",
        },
      });
    }

    // Validate order
    if (filters.order && !["asc", "desc"].includes(filters.order)) {
      return res.status(400).json({
        error: { message: "order must be 'asc' or 'desc'" },
      });
    }

    const result = await searchCreatures(filters);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;

