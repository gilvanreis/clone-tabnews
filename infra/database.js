import { Client } from "pg";

async function query(queryObject) {
  const client = new Client( { 
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    ssl: getSSLValue(),
  });

  try {
  await client.connect();
  const result = await client.query(queryObject);
  return result;}
  catch (error) {
      console.error("Erro ao executar a query no banco de dados:", error);
      throw error;
    }
    finally {
      await client.end();
    }
  }

export default {
  query: query,
};

function getSSLValue() {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };}
    console.log("Varievel de ambiente: "+ Math.floor(Math.random() * 5) + 1 + process.env.NODE_ENV);
  
    return process.env.NODE_ENV === "production" ? true : false;
  }
