# API REST — Posts & Users (Express) · Refactor simple por capas

API mínima, clara y sin extras. Gestiona **Users** y **Posts** usando un `db.json` como almacenamiento.

## Requisitos
- Node.js 18+  
- npm 9+

## Instalación y ejecución
```bash
npm install
npm run dev     # desarrollo (nodemon)
# o
npm start       # producción


## Microservicios

El repo incluye **dos microservicios simples** e independientes del API principal. Usan archivos JSON locales para persistencia (solo para el ejercicio).

---

### 1) auth-service (registro y login)
- Puerto por defecto: `4001` (cámbialo con `PORT`).
- Endpoints:
  - `GET /health` → `{ "status":"ok" }`
  - `POST /auth/register` → body: `{ "name","email","password" }`
    - OK → `201 Created`
    - Email inválido → `400`
    - Email ya en uso → `409`
  - `POST /auth/login` → body: `{ "email","password" }`
    - OK → `200` `{ token, user }` *(token dummy)*
    - Credenciales inválidas → `401`

**Ejecutar**
```bash
cd services/auth-service
npm install
npm run dev
# http://localhost:4001


