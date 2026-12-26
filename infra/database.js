import { Client } from "pg";

async function query(queryObject) {
let client;
  try {
  client = await getNewClient();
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

  async function getNewClient() {
      const client = new Client( { 
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    ssl: getSSLValue(),
  });
  await client.connect();
  return client;
}
export default {
  query,
  getNewClient,
};
 let number_call = 0;
function getSSLValue() {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };}
   
    number_call = number_call + 1;
    console.log("Varievel de ambiente: "+ process.env.NODE_ENV + " running in production: " + number_call + " times");
  
    return process.env.NODE_ENV === "production" ? true : false;
  }
