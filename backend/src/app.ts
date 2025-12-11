import express from "express";
import cors from "cors";
import path from "path";
import habitatsRouter from "./routes/habitats";
import creaturesRouter from "./routes/creatures";
import simulationRouter from "./routes/simulation";
import simulateRouter from "./routes/simulate";
import searchRouter from "./routes/search";
import teamsRouter from "./routes/teams";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();

app.use(cors());
app.use(express.json());

// Serve static files (images)
app.use("/images", express.static(path.join(__dirname, "../public/images")));

app.get("/", (_req, res) => {
  res.json({
    name: "Multiverse Creatures API",
    version: "1.0.0",
    docs: "https://TU-FRONTEND-URL/docs"
  });
});

app.use("/habitats", habitatsRouter);
app.use("/creatures", creaturesRouter);
app.use("/simulation", simulationRouter);
app.use("/simulate", simulateRouter);
app.use("/search", searchRouter);
app.use("/teams", teamsRouter);

// Middleware de errores al final
app.use(errorHandler);