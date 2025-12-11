/*
  Warnings:

  - Added the required column `imageUrl` to the `Creature` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Creature" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "rarity" TEXT NOT NULL,
    "size" TEXT NOT NULL,
    "diet" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "habitatId" TEXT NOT NULL,
    "basePopulation" INTEGER NOT NULL,
    CONSTRAINT "Creature_habitatId_fkey" FOREIGN KEY ("habitatId") REFERENCES "Habitat" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Creature" ("basePopulation", "diet", "habitatId", "id", "name", "rarity", "size", "imageUrl") 
SELECT 
  "basePopulation", 
  "diet", 
  "habitatId", 
  "id", 
  "name", 
  "rarity", 
  "size",
  CASE 
    WHEN name = 'Lunamoth' THEN '/images/creatures/lunamoth.png'
    WHEN name = 'Gloomfang' THEN '/images/creatures/gloomfang.png'
    WHEN name = 'Mossling' THEN '/images/creatures/mossling.png'
    WHEN name = 'Sandwraith' THEN '/images/creatures/sandwraith.png'
    ELSE '/images/creatures/placeholder.png'
  END as "imageUrl"
FROM "Creature";
DROP TABLE "Creature";
ALTER TABLE "new_Creature" RENAME TO "Creature";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
