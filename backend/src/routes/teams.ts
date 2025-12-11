import { Router } from "express";
import { getAllTeams, getTeamById } from "../services/teamService";

const router = Router();

// GET /teams - List all teams with their creatures
router.get("/", async (_req, res, next) => {
  try {
    const teams = await getAllTeams();
    res.json(teams);
  } catch (err) {
    next(err);
  }
});

// GET /teams/:id - Get a single team by ID with its creatures
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const team = await getTeamById(id);

    if (!team) {
      return res.status(404).json({
        error: { message: "Team not found" },
      });
    }

    res.json(team);
  } catch (err) {
    next(err);
  }
});

export default router;

