

import database from "infra/database.js";

async function status(request, response) {
  try {
  const updateAt = new Date().toISOString();



    const databaseVersionResult = await database.query("SHOW server_version;");
    const databaseMaxConnectionsResult = await database.query("SHOW max_connections;");
    const databaseOpenedConnectionsResult = await database.query(
      "SELECT count(*)::int FROM pg_stat_activity;"
    );
    const databaseVersionValue = databaseVersionResult.rows[0].server_version;
    const databaseMaxConnectionsValue = parseInt(databaseMaxConnectionsResult.rows[0].max_connections);
    const databaseOpenedConnectionsValue = databaseOpenedConnectionsResult.rows[0].count;

 response.status(200).json({
    updated_at: updateAt,
    dependencies: {
      database: {
        version: databaseVersionValue,


          max_connections: databaseMaxConnectionsValue,
          opened_connections: databaseOpenedConnectionsValue,
      },
    },
  });
  } catch (error) {
    console.error("Erro no endpoint de status:", error);
    response.status(500).json({ error: "Internal Server Error" });
}

}

export default status;
