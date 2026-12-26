
test("GET to /api/v1/status should return 200", async () => {
  const response = await fetch("http://localhost:3000/api/v1/status");
  expect(response.status).toBe(200);

 const responseBody = await response.json(); 
 expect(responseBody.updated_at).toBeDefined();

const parsedUpdatedAt = new Date(responseBody.updated_at).toISOString();
expect(responseBody.updated_at).toEqual(parsedUpdatedAt);

const conexaoMaxima = responseBody.dependencies.database.max_connections;
expect(conexaoMaxima).toBeGreaterThanOrEqual(100);

//const conexaoAberta = responseBody.dependencies.database.opened_connections;
//expect(conexaoAberta).toBe(1);

const versaoBanco = responseBody.dependencies.database.version;
expect(versaoBanco).toBe(16);
});
