import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export type SimulationEventType = "DROUGHT" | "PLAGUE";

export interface SimulationRequest {
  type: SimulationEventType;
  intensity?: number; // 1-10, opcional, default 5
  steps?: number; // Número de pasos en la timeline, opcional, default 3
}

export interface AffectedCreature {
  id: string;
  name: string;
  rarity: string;
  size: string;
  habitatName: string;
  impactScore: number; // 0-100
  description: string;
}

export interface AffectedHabitat {
  id: string;
  name: string;
  climate: string;
  impactScore: number; // 0-100
  description: string;
}

export interface SimulationStep {
  step: number;
  description: string;
  habitats: AffectedHabitat[];
  creatures: AffectedCreature[];
}

export interface SimulationResult {
  event: {
    type: SimulationEventType;
    intensity: number;
    steps: number;
  };
  steps: SimulationStep[];
}

/**
 * Calcula el impacto de un evento de simulación sin persistir nada.
 * Solo realiza cálculos en memoria basados en las reglas definidas.
 */
export async function simulateEvent(
  request: SimulationRequest
): Promise<SimulationResult> {
  // Normalizar intensity (default 5, entre 1-10)
  const intensity = Math.max(1, Math.min(10, request.intensity || 5));
  const intensityMultiplier = intensity / 10; // Convierte 1-10 a 0.1-1.0
  const steps = Math.max(1, Math.min(10, request.steps || 3)); // Default 3, máximo 10

  // Leer todos los hábitats y criaturas desde Prisma
  const habitats = await prisma.habitat.findMany({
    include: {
      creatures: true
    }
  });

  const allCreatures = await prisma.creature.findMany({
    include: {
      habitat: true
    }
  });

  const timelineSteps: SimulationStep[] = [];

  // Step 0: Estado inicial
  const initialHabitats = await prisma.habitat.findMany({
    include: { creatures: true }
  });
  
  const initialStep: SimulationStep = {
    step: 0,
    description: request.type === "DROUGHT" 
      ? "Initial state: All habitats and creatures are in their normal conditions."
      : "Initial state: All habitats and creatures are healthy and stable.",
    habitats: initialHabitats.map(h => ({
      id: h.id,
      name: h.name,
      climate: h.climate,
      impactScore: 0,
      description: `${h.name} is in normal condition.`
    })),
    creatures: initialHabitats.flatMap(h => 
      h.creatures.map(c => ({
        id: c.id,
        name: c.name,
        rarity: c.rarity,
        size: c.size,
        habitatName: h.name,
        impactScore: 0,
        description: `${c.name} is in normal condition.`
      }))
    )
  };
  timelineSteps.push(initialStep);

  // Aplicar reglas según el tipo de evento y generar steps
  if (request.type === "DROUGHT") {
    // DROUGHT: hábitats con climate="arid" o "desert", o que contengan "desert" en el nombre se ven más afectados
    // Generar steps progresivos
    for (let stepNum = 1; stepNum <= steps; stepNum++) {
      const stepProgress = stepNum / steps; // 0.33, 0.66, 1.0 para 3 steps
      const affectedHabitats: AffectedHabitat[] = [];
      const affectedCreatures: AffectedCreature[] = [];
      let stepDescription = "";

      for (const habitat of habitats) {
        const isDesertLike = 
          habitat.climate === "arid" || 
          habitat.climate === "desert" ||
          habitat.name.toLowerCase().includes("desert");

        let baseImpact = 0;
        let description = "";

        if (isDesertLike) {
          baseImpact = 80;
          description = stepNum === 1 
            ? `${habitat.name} begins to experience water scarcity.`
            : stepNum === steps
            ? `${habitat.name} suffers severe drought. Water resources are critically depleted.`
            : `${habitat.name} continues to experience worsening drought conditions.`;
        } else if (habitat.climate === "temperate") {
          baseImpact = 40;
          description = stepNum === 1
            ? `${habitat.name} starts showing signs of reduced water availability.`
            : stepNum === steps
            ? `${habitat.name} is moderately affected by drought, with reduced water availability.`
            : `${habitat.name} experiences increasing drought stress.`;
        } else {
          baseImpact = 15;
          description = stepNum === steps
            ? `${habitat.name} experiences mild drought, with minimal ecosystem impact.`
            : `${habitat.name} shows early signs of drought.`;
        }

        const impactScore = Math.round(baseImpact * intensityMultiplier * stepProgress);

        affectedHabitats.push({
          id: habitat.id,
          name: habitat.name,
          climate: habitat.climate,
          impactScore,
          description
        });

        // Calcular impacto en criaturas de este hábitat
        for (const creature of habitat.creatures) {
          let creatureImpact = impactScore;
          let creatureDescription = "";

          // Herbívoros se ven más afectados por sequías (dependen de plantas)
          if (creature.diet === "herbivore") {
            creatureImpact = Math.min(100, Math.round((baseImpact + 20) * intensityMultiplier * stepProgress));
            creatureDescription = stepNum === 1
              ? `${creature.name} begins to struggle with reduced vegetation.`
              : stepNum === steps
              ? `${creature.name} suffers from lack of vegetation. Population may decline significantly.`
              : `${creature.name} continues to face food scarcity.`;
          } else if (creature.diet === "carnivore") {
            // Carnívoros se ven menos afectados directamente, pero indirectamente por falta de presas
            creatureImpact = Math.max(0, Math.round((baseImpact - 20) * intensityMultiplier * stepProgress));
            creatureDescription = stepNum === 1
              ? `${creature.name} notices a decrease in available prey.`
              : stepNum === steps
              ? `${creature.name} is indirectly affected by reduced prey availability.`
              : `${creature.name} struggles due to lack of prey.`;
          } else {
            creatureImpact = Math.round(baseImpact * intensityMultiplier * stepProgress);
            creatureDescription = stepNum === steps
              ? `${creature.name} experiences moderate impact from the drought.`
              : `${creature.name} shows early signs of drought impact.`;
          }

          affectedCreatures.push({
            id: creature.id,
            name: creature.name,
            rarity: creature.rarity,
            size: creature.size,
            habitatName: habitat.name,
            impactScore: creatureImpact,
            description: creatureDescription
          });
        }
      }

      // Generar descripción narrativa del step
      if (stepNum === 1) {
        stepDescription = "Drought begins to spread across the multiverse. Herbivore populations start to decline as vegetation becomes scarce.";
      } else if (stepNum === steps) {
        const highImpactCount = affectedHabitats.filter(h => h.impactScore >= 70).length;
        stepDescription = `Drought reaches its peak intensity. ${highImpactCount} habitat${highImpactCount !== 1 ? 's' : ''} suffer severe impacts, especially those with arid or desert climates. Herbivores are the most vulnerable.`;
      } else {
        stepDescription = "Drought conditions worsen. Predators struggle due to lack of prey. Ecosystem balance is disrupted.";
      }

      timelineSteps.push({
        step: stepNum,
        description: stepDescription,
        habitats: affectedHabitats,
        creatures: affectedCreatures
      });
    }
  } else if (request.type === "PLAGUE") {
    // PLAGUE: criaturas con rarity="common" se ven más afectadas
    const habitats = await prisma.habitat.findMany({
      include: { creatures: true }
    });

    // Generar steps progresivos
    for (let stepNum = 1; stepNum <= steps; stepNum++) {
      const stepProgress = stepNum / steps;
      const affectedHabitats: AffectedHabitat[] = [];
      const affectedCreatures: AffectedCreature[] = [];
      let stepDescription = "";

      for (const habitat of habitats) {
        const commonCreatures = habitat.creatures.filter(
          (c) => c.rarity === "common"
        );

        let baseImpact = 30;
        let description = "";

        // Si hay muchas criaturas comunes, el hábitat se ve más afectado
        if (commonCreatures.length > habitat.creatures.length * 0.6) {
          baseImpact = 60;
          description = stepNum === 1
            ? `Plague begins to spread in ${habitat.name}, primarily affecting common species.`
            : stepNum === steps
            ? `A devastating plague spreads through ${habitat.name}, primarily affecting common species.`
            : `Plague continues to spread in ${habitat.name}, with increasing impact on common species.`;
        } else if (commonCreatures.length > 0) {
          baseImpact = 40;
          description = stepNum === 1
            ? `${habitat.name} shows early signs of plague affecting common species.`
            : stepNum === steps
            ? `A moderate plague affects ${habitat.name}, with greater impact on common species.`
            : `Plague intensifies in ${habitat.name}.`;
        } else {
          baseImpact = 10;
          description = stepNum === steps
            ? `${habitat.name} experiences mild plague, with minimal impact due to low common species population.`
            : `${habitat.name} shows minimal plague symptoms.`;
        }

        const impactScore = Math.round(baseImpact * intensityMultiplier * stepProgress);

        affectedHabitats.push({
          id: habitat.id,
          name: habitat.name,
          climate: habitat.climate,
          impactScore,
          description
        });

        // Calcular impacto en criaturas
        for (const creature of habitat.creatures) {
          let creatureImpact = 0;
          let creatureDescription = "";

          if (creature.rarity === "common") {
            creatureImpact = Math.round(75 * intensityMultiplier * stepProgress);
            creatureDescription = stepNum === 1
              ? `${creature.name} begins to show vulnerability to the plague.`
              : stepNum === steps
              ? `${creature.name} is highly vulnerable to the plague due to its common nature. Population may be drastically reduced.`
              : `${creature.name} continues to suffer from plague effects.`;
          } else if (creature.rarity === "rare") {
            creatureImpact = Math.round(35 * intensityMultiplier * stepProgress);
            creatureDescription = stepNum === steps
              ? `${creature.name} suffers moderate impact. Its rarity provides some resistance.`
              : `${creature.name} shows moderate plague symptoms.`;
          } else if (creature.rarity === "legendary") {
            creatureImpact = Math.round(10 * intensityMultiplier * stepProgress);
            creatureDescription = stepNum === steps
              ? `${creature.name} shows notable resistance to the plague thanks to its legendary nature.`
              : `${creature.name} shows minimal plague effects.`;
          } else {
            creatureImpact = Math.round(50 * intensityMultiplier * stepProgress);
            creatureDescription = stepNum === steps
              ? `${creature.name} experiences moderate impact from the plague.`
              : `${creature.name} shows early plague symptoms.`;
          }

          affectedCreatures.push({
            id: creature.id,
            name: creature.name,
            rarity: creature.rarity,
            size: creature.size,
            habitatName: habitat.name,
            impactScore: creatureImpact,
            description: creatureDescription
          });
        }
      }

      // Generar descripción narrativa del step
      if (stepNum === 1) {
        stepDescription = "Plague begins to spread across the multiverse. Common creatures start showing symptoms and vulnerability.";
      } else if (stepNum === steps) {
        const highImpactCount = affectedCreatures.filter(c => c.impactScore >= 70).length;
        stepDescription = `Plague reaches its peak intensity. Common creatures are the most vulnerable, while legendary species show greater resistance. ${highImpactCount} creature${highImpactCount !== 1 ? 's' : ''} suffer${highImpactCount !== 1 ? '' : 's'} severe impacts.`;
      } else {
        stepDescription = "Plague continues to spread. Common species populations decline, while rare and legendary creatures show resilience.";
      }

      timelineSteps.push({
        step: stepNum,
        description: stepDescription,
        habitats: affectedHabitats,
        creatures: affectedCreatures
      });
    }
  }

  return {
    event: {
      type: request.type,
      intensity,
      steps
    },
    steps: timelineSteps
  };
}

