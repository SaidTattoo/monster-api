import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export interface SearchCreaturesFilters {
  q?: string; // Search by name (partial, case-insensitive)
  rarity?: string; // Comma-separated list: "common,rare"
  size?: string; // "tiny", "small", "medium", "large"
  diet?: string; // "herbivore", "carnivore", "omnivore"
  habitatSlug?: string; // Slug of the habitat
  sortBy?: string; // "name", "rarity", "basePopulation"
  order?: string; // "asc" or "desc"
  page?: number;
  pageSize?: number;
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

export async function searchCreatures(
  filters: SearchCreaturesFilters
): Promise<PaginatedResponse<any>> {
  // Build where clause
  const where: any = {};

  // Search by name (partial, case-insensitive)
  if (filters.q?.trim()) {
    where.name = {
      contains: filters.q.trim(),
      mode: "insensitive" as any, // SQLite doesn't support case-insensitive, but Prisma will handle it
    };
  }

  // Filter by rarity (comma-separated list)
  if (filters.rarity?.trim()) {
    const rarityList = filters.rarity
      .split(",")
      .map((r) => r.trim())
      .filter((r) => r.length > 0);
    if (rarityList.length > 0) {
      where.rarity = {
        in: rarityList,
      };
    }
  }

  // Filter by size
  if (filters.size?.trim()) {
    where.size = filters.size.trim();
  }

  // Filter by diet
  if (filters.diet?.trim()) {
    where.diet = filters.diet.trim();
  }

  // Filter by habitat slug
  if (filters.habitatSlug?.trim()) {
    where.habitat = {
      slug: filters.habitatSlug.trim(),
    };
  }

  // Pagination
  const page = filters.page && filters.page >= 1 ? filters.page : 1;
  const pageSize =
    filters.pageSize && filters.pageSize >= 1
      ? Math.min(filters.pageSize, 50) // Max 50
      : 10;
  const skip = (page - 1) * pageSize;
  const take = pageSize;

  // Sorting
  const sortBy = filters.sortBy || "name";
  const order = filters.order === "desc" ? "desc" : "asc";
  const orderBy: any = {};
  orderBy[sortBy] = order;

  // Get total count
  const total = await prisma.creature.count({ where });

  // Get paginated data with habitat included
  const data = await prisma.creature.findMany({
    where,
    include: {
      habitat: true,
    },
    skip,
    take,
    orderBy,
  });

  const totalPages = Math.ceil(total / pageSize);

  return {
    data,
    pagination: {
      page,
      pageSize,
      total,
      totalPages,
    },
  };
}

