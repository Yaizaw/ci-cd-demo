# CI/CD Demo

API REST mínima con Node.js y Express 5 acompañada de un pipeline completo de CI/CD en GitHub Actions: lint, tests con cobertura obligatoria, build de imagen Docker, publicación en GHCR y un deploy simulado con verificación de salud.

## Stack

- **Node 26** + **Express 5** (CommonJS)
- **Jest 30** + **Supertest 7** (tests de integración con cobertura ≥ 80% obligatoria)
- **ESLint 10** con flat config (`eslint.config.js`)
- **Docker** multi-etapa con `HEALTHCHECK` y usuario no privilegiado
- **GitHub Actions** (`.github/workflows/ci.yml`)

## Pipeline

```
push / pull_request (master)
        |
        v
  job "test"  -> npm ci -> npm run lint -> npm test (coverage >= 80%)
        |
        v (solo push a master)
  job "build" -> docker build -> push ghcr.io/<repo>:<sha> y :latest
        |
        v
  job "deploy" (simulado) -> docker pull :<sha> -> docker run -d
        -> curl --retry http://localhost:3000/health (exige "status":"ok")
        -> docker stop/rm demo-api (siempre, deja el runner limpio)
```

## Endpoints

| Método | Ruta           | Descripción                                  | Ejemplo curl |
|--------|----------------|----------------------------------------------|--------------|
| GET    | `/health`      | Estado del servicio con timestamp ISO        | `curl http://localhost:3000/health` |
| GET    | `/users`       | Lista completa de usuarios                   | `curl http://localhost:3000/users` |
| GET    | `/users/1`     | Usuario por id (404 si no existe o no es numérico) | `curl http://localhost:3000/users/1` |
| POST   | `/users`       | Crea un usuario (400 si falta name o email)  | `curl -X POST http://localhost:3000/users -H 'Content-Type: application/json' -d '{"name":"Dana","email":"dana@example.com"}'` |
| DELETE | `/users/1`     | Elimina un usuario (404 si no existe)        | `curl -X DELETE http://localhost:3000/users/1` |

## Uso local

```bash
npm install        # instalación local de desarrollo
npm start          # inicia el servidor en http://localhost:3000
npm test           # jest con coverage (falla por debajo de 80% de líneas/statements)
npm run lint       # eslint sobre src/ y tests/
npm run docker:build
npm run docker:run # equivalente a: docker run --rm -p 3000:3000 ci-cd-demo
docker compose up  # levanta la API con healthcheck
docker compose down
```

## Notas

- `package-lock.json` se commitea: `npm ci` (usado en el pipeline y en el Dockerfile) exige ese lockfile y reproduce la instalación exacta.
- Los datos viven en memoria (`src/data.js`); reiniciar el proceso restaura la lista semilla de usuarios.
