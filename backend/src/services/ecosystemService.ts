import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export type SimulationEventType =
  | "drought"
  | "predator_invasion"
  | "plague"
  | "climate_shift";

export interface SimulationInput {
  event: SimulationEventType;
  intensity: number; // 0.0 - 1.0
}

export async function getHabitats() {
  return prisma.habitat.findMany();
}

export async function getHabitatBySlug(slug: string) {
  return prisma.habitat.findUnique({
    where: { slug }
  });
}

export async function getHabitatCreatures(slug: string) {
  const habitat = await prisma.habitat.findUnique({
    where: { slug },
    include: { creatures: true }
  });
  return habitat;
}

export interface GetCreaturesFilters {
  rarity?: string;
  habitatId?: string;
}

export interface GetCreaturesPagination {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export async function getCreatures(
  filters?: GetCreaturesFilters,
  pagination?: GetCreaturesPagination
): Promise<PaginatedResponse<any>> {
  // Construir el where clause para filtros
  const where: any = {};
  
  if (filters?.rarity) {
    where.rarity = filters.rarity;
  }
  
  if (filters?.habitatId) {
    where.habitatId = filters.habitatId;
  }

  // Valores por defecto de paginación
  const page = pagination?.page ?? 1;
  const pageSize = pagination?.pageSize ?? 10;
  const skip = (page - 1) * pageSize;
  const take = pageSize;

  // Obtener el total de registros que cumplen los filtros
  const total = await prisma.creature.count({ where });

  // Obtener los datos paginados
  const data = await prisma.creature.findMany({
    where,
    include: { habitat: true },
    skip,
    take,
    orderBy: { name: "asc" } // Ordenar por nombre para consistencia
  });

  const totalPages = Math.ceil(total / pageSize);

  return {
    data,
    pagination: {
      page,
      pageSize,
      total,
      totalPages
    }
  };
}

export async function getCreatureById(id: string) {
  return prisma.creature.findUnique({
    where: { id },
    include: {
      habitat: true
    }
  });
}

export async function getFoodChainForCreature(id: string) {
  const creature = await prisma.creature.findUnique({
    where: { id },
    include: {
      predationPredator: {
        include: { prey: true }
      },
      predationPrey: {
        include: { predator: true }
      }
    }
  });

  if (!creature) return null;

  const predators = creature.predationPrey.map(( p: any) => p.predator);
  const prey = creature.predationPredator.map(( p: any) => p.prey);

  return {
    creatureId: creature.id,
    creatureName: creature.name,
    predators,
    prey
  };
}

export async function getSimulationHistory(habitatSlug: string, steps = 10) {
  const habitat = await prisma.habitat.findUnique({
    where: { slug: habitatSlug }
  });

  if (!habitat) {
    const err: any = new Error("Habitat not found");
    err.status = 404;
    throw err;
  }

  const maxStep = habitat.currentStep;
  const minStep = Math.max(0, maxStep - steps + 1);

  const populations = await prisma.populationState.findMany({
    where: {
      habitatId: habitat.id,
      step: { gte: minStep, lte: maxStep }
    },
    include: {
      creature: true
    },
    orderBy: { step: "asc" }
  });

  const events = await prisma.simulationEvent.findMany({
    where: {
      habitatId: habitat.id,
      step: { gte: minStep, lte: maxStep }
    },
    orderBy: { step: "asc" }
  });

  return {
    habitat,
    events,
    populations
  };
}

/**
 * Lógica simple de simulación:
 * - Sequía (drought): reduce herbívoros y, en cadena, depredadores.
 * - Invasión de depredadores (predator_invasion): aumenta depredadores, baja presas.
 * - Plaga (plague): reduce todos según intensidad.
 * - Cambio climático (climate_shift): afecta según tipo de dieta.
 */
export async function simulateStep(
  habitatSlug: string,
  input: SimulationInput
) {
  if (input.intensity < 0 || input.intensity > 1) {
    const err: any = new Error("Intensity must be between 0 and 1");
    err.status = 400;
    throw err;
  }

  const habitat = await prisma.habitat.findUnique({
    where: { slug: habitatSlug },
    include: {
      creatures: {
        include: {
          populations: {
            where: { step: { equals: undefined as any } }
          }
        }
      }
    }
  });

  if (!habitat) {
    const err: any = new Error("Habitat not found");
    err.status = 404;
    throw err;
  }

  // Paso actual = currentStep + 1
  const nextStep = habitat.currentStep + 1;

  const latestPopulations = await prisma.populationState.findMany({
    where: { habitatId: habitat.id, step: habitat.currentStep },
    include: { creature: true }
  });

  // Si no hay poblaciones en el paso actual, usamos basePopulation
  const creatures =
    latestPopulations.length > 0
      ? latestPopulations.map((p: any) => ({
          creature: p.creature,
          population: p.population
        }))
      : await (async () => {
          const allCreatures = await prisma.creature.findMany({
            where: { habitatId: habitat.id }
          });
          return allCreatures.map((c: any) => ({
            creature: c,
            population: c.basePopulation
          }));
        })();

  const newPopulationsData: {
    habitatId: string;
    creatureId: string;
    step: number;
    population: number;
  }[] = [];

  const speciesDeclining: string[] = [];
  const speciesRising: string[] = [];
  const extinctionRisk: string[] = [];

  for (const { creature, population } of creatures) {
    let factor = 1;

    switch (input.event) {
      case "drought":
        if (creature.diet === "herbivore") {
          factor -= 0.5 * input.intensity;
        } else if (creature.diet === "carnivore") {
          factor -= 0.2 * input.intensity;
        }
        break;
      case "predator_invasion":
        if (creature.diet === "carnivore") {
          factor += 0.5 * input.intensity;
        } else {
          factor -= 0.4 * input.intensity;
        }
        break;
      case "plague":
        factor -= 0.6 * input.intensity;
        break;
      case "climate_shift":
        // Ejemplo simple
        factor -= 0.3 * input.intensity;
        break;
    }

    let newPop = Math.round(population * factor);
    if (newPop < 0) newPop = 0;

    newPopulationsData.push({
      habitatId: habitat.id,
      creatureId: creature.id,
      step: nextStep,
      population: newPop
    });

    if (newPop < population) {
      speciesDeclining.push(creature.name);
    } else if (newPop > population) {
      speciesRising.push(creature.name);
    }

    if (newPop <= 3) {
      extinctionRisk.push(creature.name);
    }
  }

  const [_, createdPopulations, createdEvent, updatedHabitat] =
    await prisma.$transaction([
      prisma.populationState.createMany({
        data: newPopulationsData
      }),
      prisma.populationState.findMany({
        where: { habitatId: habitat.id, step: nextStep },
        include: { creature: true }
      }),
      prisma.simulationEvent.create({
        data: {
          habitatId: habitat.id,
          step: nextStep,
          type: input.event,
          intensity: input.intensity
        }
      }),
      prisma.habitat.update({
        where: { id: habitat.id },
        data: { currentStep: nextStep }
      })
    ]);

  return {
    habitat: updatedHabitat,
    step: nextStep,
    event: createdEvent,
    summary: {
      species_declining: speciesDeclining,
      species_rising: speciesRising,
      extinction_risk: extinctionRisk
    },
    populations: createdPopulations.map((p: any) => ({
      creatureId: p.creatureId,
      creatureName: p.creature.name,
      population: p.population
    }))
  };
}