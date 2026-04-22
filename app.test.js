const request = require("supertest");
const app = require("./app");

describe("Hola Mundo API", () => {
  test("GET / retorna status 200", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
  });

  test("GET / retorna mensaje Hola Mundo", async () => {
    const res = await request(app).get("/");
    expect(res.body.message).toBe("Hola Mundo");
  });

  test("GET / retorna status ok", async () => {
    const res = await request(app).get("/");
    expect(res.body.status).toBe("ok");
  });

  test("GET /health retorna status healthy", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("healthy");
  });
});
