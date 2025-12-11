import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getAllTeams() {
  return prisma.team.findMany({
    include: {
      creatures: {
        include: {
          creature: {
            select: {
              id: true,
              name: true,
              rarity: true,
              size: true,
              diet: true,
              imageUrl: true,
            },
          },
        },
      },
    },
    orderBy: {
      name: "asc",
    },
  });
}

export async function getTeamById(id: string) {
  return prisma.team.findUnique({
    where: { id },
    include: {
      creatures: {
        include: {
          creature: {
            include: {
              habitat: {
                select: {
                  id: true,
                  slug: true,
                  name: true,
                  climate: true,
                },
              },
            },
          },
        },
      },
    },
  });
}

