-- CreateTable
CREATE TABLE "Habitat" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "climate" TEXT NOT NULL,
    "seed" TEXT NOT NULL,
    "currentStep" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "Creature" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "rarity" TEXT NOT NULL,
    "size" TEXT NOT NULL,
    "diet" TEXT NOT NULL,
    "habitatId" TEXT NOT NULL,
    "basePopulation" INTEGER NOT NULL,
    CONSTRAINT "Creature_habitatId_fkey" FOREIGN KEY ("habitatId") REFERENCES "Habitat" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Predation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "predatorId" TEXT NOT NULL,
    "preyId" TEXT NOT NULL,
    CONSTRAINT "Predation_predatorId_fkey" FOREIGN KEY ("predatorId") REFERENCES "Creature" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Predation_preyId_fkey" FOREIGN KEY ("preyId") REFERENCES "Creature" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "PopulationState" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "habitatId" TEXT NOT NULL,
    "creatureId" TEXT NOT NULL,
    "step" INTEGER NOT NULL,
    "population" INTEGER NOT NULL,
    CONSTRAINT "PopulationState_habitatId_fkey" FOREIGN KEY ("habitatId") REFERENCES "Habitat" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "PopulationState_creatureId_fkey" FOREIGN KEY ("creatureId") REFERENCES "Creature" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SimulationEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "habitatId" TEXT NOT NULL,
    "step" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "intensity" REAL NOT NULL,
    CONSTRAINT "SimulationEvent_habitatId_fkey" FOREIGN KEY ("habitatId") REFERENCES "Habitat" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Habitat_slug_key" ON "Habitat"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "PopulationState_habitatId_creatureId_step_key" ON "PopulationState"("habitatId", "creatureId", "step");
