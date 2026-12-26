import { runner as migrationRunner } from "node-pg-migrate";
import { join } from "path";

export default async function migrations(request, response) {
  const commonConfig = {
    databaseUrl: process.env.DATABASE_URL,
    dir: join("infra", "migrations"),
    direction: "up",
    verbose: true,
    migrationsTable: "pgmigrations",
    lockConfig: {
      mode: "template",
    },
  };

   if (request.method === "GET") {
    try {
      const pendingmigrations = await migrationRunner({
        ...commonConfig,
        dryRun: true,
      });
      return response.status(200).json(pendingmigrations);
    } catch (error) {
      console.error("Erro ao executar as migrações (GET):", error);
      return response.status(500).json({ error: error.message });
    }
  }
  if (request.method === "POST") {
    try {
  const migratedmigrations =  migrationRunner({
        ...commonConfig,
        dryRun: false,
      });
 return response.status(200).json(migratedmigrations);
} catch (error) {
      console.error("Erro ao executar as migrações (POST):", error);
      return response.status(500).json({ error: error.message });
    }
  }
  return response.status(405).json({ error: "Method Not Allowed" });
}

