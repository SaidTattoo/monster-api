# Cursor Rules – Multiverse Creatures API

## Visión del proyecto

Este repo contiene una **API pública de ejemplo** llamada **"Multiverse Creatures API"** más una **web de documentación**.

La idea es similar a las APIs públicas tipo **Pokémon API** o **Rick & Morty API**, pero con un giro:

- Criaturas que viven en un **multiverso** de hábitats.
- **Ecosistema**: relación criatura–hábitat, potencialmente con cadenas tróficas y estados poblacionales.
- Posibilidad de **simular eventos** (ej: sequías, plagas, cambios de clima) que afecten las criaturas y hábitats.
- API pensada para ser:
  - Fácil de consumir (REST JSON)
  - Buena para demos, tutoriales y testing

No es un proyecto de producción, sino un **Playground educativo y divertido**.

---

## Estructura general

- `backend/`  
  API REST en **Node.js + TypeScript + Express + Prisma (SQLite)**.

- `frontend/`  
  Web de docs en **Next.js (app router) + TypeScript + Tailwind CSS**.

---

## Reglas para el BACKEND (`backend/`)

### Stack

- Runtime: `Node.js`
- Lenguaje: `TypeScript`
- Framework HTTP: `Express`
- ORM: `Prisma` con SQLite (`DATABASE_URL="file:./dev.db"` por defecto)
- Validación: se puede usar `zod` para validar inputs si hace falta.

### Dominio principal

Entidades mínimas:

- **Habitat**
  - `id` (int, autoincrement)
  - `name` (string)
  - `climate` (string, ej: "arid", "tropical", "temperate")
  - `regionType` (string, ej: "forest", "desert", "swamp")
  - relación 1–N con `Creature`

- **Creature**
  - `id` (int, autoincrement)
  - `name` (string)
  - `rarity` (string, ej: "common", "rare", "legendary")
  - `size` (string, ej: "tiny", "small", "medium", "large")
  - `temperament` (string, ej: "docile", "aggressive", "mischievous")
  - `habitatId` (FK a `Habitat`)

Más adelante se pueden añadir:

- Estados poblacionales, eventos de simulación, etc., pero siempre manteniendo el espíritu de **API didáctica y divertida**.

### Estilo de API

- REST JSON, sin autenticación compleja.
- Endpoints básicos (mínimo):

  - `GET /`  
    Info general de la API (nombre, versión).

  - `GET /creatures`  
    Lista paginada/filtrable de criaturas.

  - `GET /creatures/:id`  
    Detalle de una criatura.

  - `GET /habitats`  
    Lista de hábitats.

  - `GET /habitats/:id`  
    Detalle de un hábitat, idealmente incluyendo sus criaturas.

- Se pueden agregar endpoints extra como:
  - `/simulate` o `/events` para simulaciones,
  - filtros (`?habitatId=`, `?rarity=`),
  - etc.

### Organización del código

Dentro de `backend/src/` mantener:

- `app.ts`  
  Configuración de Express, middlewares, montaje de routers.

- `index.ts`  
  Punto de entrada: leer `PORT` desde `.env` y ejecutar `app.listen`.

- `routes/`  
  Routers por recurso:
  - `creatures.ts`
  - `habitats.ts`
  - otros que se vayan agregando.

- `services/` (opcional pero recomendado)  
  Lógica de negocio separada de los handlers HTTP.

- `config/`  
  - `env.ts` para cargar variables de entorno.
  - `swagger.ts` si se configura OpenAPI/Swagger.

- `prisma/`  
  - `schema.prisma`
  - `seed.ts` para sembrar datos iniciales (ej: algunas criaturas y hábitats por defecto).

### Buenas prácticas/backend

- Mantener tipos de TypeScript claros (no usar `any` si se puede evitar).
- No mezclar lógica de dominio con detalles de Express en un solo archivo gigante.
- Mantener los nombres en **inglés** para modelos y rutas (`Creature`, `Habitat`, etc.), aunque los comentarios puedan estar en español.

---

## Reglas para el FRONTEND (`frontend/`)

### Stack

- Framework: **Next.js 14+** (app router)
- Lenguaje: **TypeScript**
- Estilos: **Tailwind CSS** + `styles/globals.css`

### Objetivo

La web debe servir como:

- **Landing** sencilla explicando la API.
- **Getting Started** con ejemplos de requests (curl, fetch, etc.).
- Posible listado de endpoints.
- Opcional: **Playground** simple que haga requests reales al backend.

No es un dashboard complejo, más bien una documentación amigable para devs.

### Organización

- `app/layout.tsx`  
  Layout global (título, `<html lang="es">`, estilos globales).

- `app/page.tsx`  
  Home / Landing: nombre de la API, descripción corta, enlace a docs.

- `app/docs/page.tsx` (o similar)  
  Página principal de documentación:
  - URL base de la API.
  - Ejemplos de endpoints (`/creatures`, `/habitats`, etc.).
  - Snippets de código con ejemplos.

- `components/`  
  Componentes reutilizables: Navbar, Hero, Cards de endpoints, etc.

- `styles/globals.css`  
  Estilos base y setup de Tailwind.

### Buenas prácticas/frontend

- Mantener el copy coherente con el concepto:
  - “Multiverse Creatures API”
  - Criaturas, hábitats, simulaciones.
- Mantener ejemplos de código lo más simples posible.
- No acoplar el frontend a lógica de negocio compleja; usarlo solo para mostrar y consumir la API.

---

## Estilo general y convenciones

- Comentarios pueden estar en **español**, pero nombres de tipos, interfaces, funciones y endpoints deben estar en **inglés**.
- Mantener la idea central del proyecto:
  - API juguetona y educativa de criaturas de multiverso,
  - no transformarla en un proyecto corporativo o con auth compleja.
- Si se agregan features nuevas, intentar:
  - Extender `Creature`, `Habitat` o nuevas entidades relacionadas,
  - Mantener consistencia con lo ya definido (`rarity`, `size`, etc.).

---

## Qué NO hacer

- No introducir frameworks adicionales pesados en backend (NestJS, Fastify, etc.) sin motivo.
- No cambiar Prisma/SQLite por otra cosa sin necesidad.
- No transformar la web de docs en una SPA enorme con routing complejo; mantenerlo simple y didáctico.
- No añadir autenticación ni autorización complicada: esta API es **pública** y pensada para tests.

---

## Resumen

Este repositorio es un **ejemplo de API pública divertida + docs**.  
Cualquier cambio propuesto por la IA de Cursor debe:

1. Respetar la estructura `backend/` + `frontend/`.
2. Mantener la temática de **Multiverse Creatures API**.
3. Favorecer la claridad, la didáctica y la simplicidad.