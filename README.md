# practica-final-devops

App web Node.js con pipeline CI/CD completo usando GitHub Actions.

## Tecnologias

- Node.js + Express
- Jest + Supertest
- Docker
- GitHub Actions
- Render

## Correr localmente

```bash
npm install
npm start
```

Disponible en `http://localhost:3000`

## Pruebas

```bash
npm test
```

## Endpoints

- `GET /` — `{ message: "Hola Mundo", status: "ok" }`
- `GET /health` — `{ status: "healthy" }`

## Secrets requeridos

```
DOCKER_USERNAME
DOCKER_PASSWORD
RENDER_API_KEY
RENDER_SERVICE_ID
```
