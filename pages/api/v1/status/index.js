

import database from "infra/database.js";

async function status(request, response) {
  try {
  const updateAt = new Date().toISOString();

    const databaseVersionResult = await database.query("SHOW server_version;");
    const databaseMaxConnectionsResult = await database.query("SHOW max_connections;");
    const databaseVersionValue = parseInt(databaseVersionResult.rows[0].server_version);
    console.log("databaseVersionValue:", databaseVersionValue);
    const databaseMaxConnectionsValue = parseInt(databaseMaxConnectionsResult.rows[0].max_connections);
    console.log("databaseMaxConnectionsValue:", databaseMaxConnectionsValue);
    
    const databaseName = process.env.POSTGRES_DB; // Substitua pelo nome do seu banco de dados;
    const databaseOpenedConnectionsResult = await database.query({
      text: "SELECT COUNT(*) FROM pg_stat_activity WHERE datname = $1;", 
      values: [databaseName],
    });
    const databaseOpenedConnectionsValue = parseInt(databaseOpenedConnectionsResult.rows[0].count);
console.log("databaseOpenedConnectionsValue:", databaseOpenedConnectionsValue);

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
