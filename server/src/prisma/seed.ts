import { GENRES } from "../schemas/movie.schema";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";
import { env } from "@/schemas/env.schema";

const connectionString = env.DATABASE_URL;

const adapter = new PrismaBetterSqlite3({ url: connectionString! });
const prisma = new PrismaClient({ adapter });

async function main() {
  for (const genreName of GENRES) {
    await prisma.genre.upsert({
      where: { name: genreName },
      update: {},
      create: { name: genreName },
    });
  }

  console.log("Genres seeded");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });