import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Elimina datos previos
  await prisma.teamCreature.deleteMany();
  await prisma.team.deleteMany();
  await prisma.predation.deleteMany();
  await prisma.populationState.deleteMany();
  await prisma.simulationEvent.deleteMany();
  await prisma.creature.deleteMany();
  await prisma.habitat.deleteMany();

  // Crea dos hábitats de ejemplo
  const forest = await prisma.habitat.create({
    data: {
      slug: "forest-aurora",
      name: "Bosque de Aurora",
      climate: "temperate",
      seed: "aurora-123"
    }
  });

  const desert = await prisma.habitat.create({
    data: {
      slug: "crimson-dunes",
      name: "Dunas Carmesí",
      climate: "desert",
      seed: "crimson-77"
    }
  });

  // Criaturas en el bosque
  const lunamoth = await prisma.creature.create({
    data: {
      name: "Lunamoth",
      rarity: "uncommon",
      size: "small",
      diet: "herbivore",
      imageUrl: "/images/creatures/lunamoth.png",
      habitatId: forest.id,
      basePopulation: 150
    }
  });

  const gloomfang = await prisma.creature.create({
    data: {
      name: "Gloomfang",
      rarity: "rare",
      size: "medium",
      diet: "carnivore",
      imageUrl: "/images/creatures/gloomfang.png",
      habitatId: forest.id,
      basePopulation: 25
    }
  });

  const mossling = await prisma.creature.create({
    data: {
      name: "Mossling",
      rarity: "common",
      size: "tiny",
      diet: "herbivore",
      imageUrl: "/images/creatures/mossling.png",
      habitatId: forest.id,
      basePopulation: 300
    }
  });

  // Relación depredador-presa
  await prisma.predation.createMany({
    data: [
      { predatorId: gloomfang.id, preyId: lunamoth.id },
      { predatorId: gloomfang.id, preyId: mossling.id }
    ]
  });

  // Poblaciones iniciales (step 0)
  await prisma.populationState.createMany({
    data: [
      {
        habitatId: forest.id,
        creatureId: lunamoth.id,
        step: 0,
        population: lunamoth.basePopulation
      },
      {
        habitatId: forest.id,
        creatureId: gloomfang.id,
        step: 0,
        population: gloomfang.basePopulation
      },
      {
        habitatId: forest.id,
        creatureId: mossling.id,
        step: 0,
        population: mossling.basePopulation
      }
    ]
  });

  // Hábitat desértico con una criatura
  const sandwraith = await prisma.creature.create({
    data: {
      name: "Sandwraith",
      rarity: "rare",
      size: "large",
      diet: "carnivore",
      imageUrl: "/images/creatures/sandwraith.png",
      habitatId: desert.id,
      basePopulation: 10
    }
  });

  await prisma.populationState.create({
    data: {
      habitatId: desert.id,
      creatureId: sandwraith.id,
      step: 0,
      population: sandwraith.basePopulation
    }
  });

  // Crear equipos (teams)
  const auroraScouts = await prisma.team.create({
    data: {
      name: "Aurora Scouts",
      description: "Equipo de exploración especializado en el Bosque de Aurora",
      focus: "exploration",
    },
  });

  const crimsonHunters = await prisma.team.create({
    data: {
      name: "Crimson Hunters",
      description: "Cazadores expertos de las Dunas Carmesí",
      focus: "hunting",
    },
  });

  const forestGuardians = await prisma.team.create({
    data: {
      name: "Forest Guardians",
      description: "Equipo de defensa del ecosistema forestal",
      focus: "defense",
    },
  });

  // Asignar criaturas a los equipos
  await prisma.teamCreature.createMany({
    data: [
      // Aurora Scouts
      {
        teamId: auroraScouts.id,
        creatureId: lunamoth.id,
        role: "scout",
      },
      {
        teamId: auroraScouts.id,
        creatureId: mossling.id,
        role: "support",
      },
      {
        teamId: auroraScouts.id,
        creatureId: gloomfang.id,
        role: "tank",
      },
      // Crimson Hunters
      {
        teamId: crimsonHunters.id,
        creatureId: sandwraith.id,
        role: "dps",
      },
      {
        teamId: crimsonHunters.id,
        creatureId: gloomfang.id,
        role: "scout",
      },
      // Forest Guardians
      {
        teamId: forestGuardians.id,
        creatureId: gloomfang.id,
        role: "tank",
      },
      {
        teamId: forestGuardians.id,
        creatureId: lunamoth.id,
        role: "support",
      },
      {
        teamId: forestGuardians.id,
        creatureId: mossling.id,
        role: "scout",
      },
    ],
  });

  console.log("Seed completado.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });