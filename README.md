# Precios TIC API

API REST desarrollada con Node.js, TypeScript, Express y Supabase para consultar, comparar y analizar precios de servicios de Tecnologías de la Información y las Comunicaciones (TIC) en Argentina.

## Descripción

Precios TIC API permite acceder a información estructurada sobre planes y precios de servicios de telecomunicaciones mediante una API pública.

La plataforma está diseñada para centralizar información proveniente de relevamientos periódicos y facilitar su consumo desde aplicaciones web, dashboards, herramientas de análisis y proyectos de datos abiertos.

Actualmente incluye información de:

- Servicios móviles
- Comparativas de planes
- Resúmenes estadísticos por prestador

Próximamente:

- Internet fija
- Televisión por suscripción
- Telefonía fija
- Evolución histórica de precios
- Indicadores y métricas comparativas

---

## Tecnologías

- Node.js
- TypeScript
- Express.js
- Supabase
- Swagger / OpenAPI

---

## Arquitectura

```text
Cliente Web
     │
     ▼
Precios TIC API
(Node.js + Express)
     │
     ▼
Supabase PostgreSQL
```

La API actúa como capa intermedia entre las aplicaciones consumidoras y la base de datos, permitiendo:

- Mayor control de acceso
- Abstracción de la estructura interna
- Evolución independiente de la base de datos
- Validaciones y reglas de negocio
- Documentación centralizada

---

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/leoliveradev/precios-tic-api.git
```

Ingresar al proyecto:

```bash
cd precios-tic-api
```

Instalar dependencias:

```bash
npm install
```

Crear archivo `.env`:

```env
PORT=3000

SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_KEY=YOUR_SUPABASE_KEY
```

Iniciar en desarrollo:

```bash
npm run dev
```

---

## Endpoints disponibles

### Health Check

```http
GET /health
```

Respuesta:

```json
{
  "status": "ok"
}
```

---

### Precios móviles

#### Obtener planes actuales

```http
GET /api/v1/precios/moviles
```

---

#### Resumen por prestador

```http
GET /api/v1/precios/moviles/resumen
```

---

#### Comparador de planes

```http
GET /api/v1/precios/moviles/comparador
```

---

## Documentación

La documentación interactiva estará disponible en:

```text
/api-docs
```

Una vez desplegada la aplicación, podrá consultarse directamente desde el navegador.

---

## Estructura del proyecto

```text
src/
├── config/
├── controllers/
├── middlewares/
├── routes/
└── app.ts
```

---

## Estado del proyecto

🚧 En desarrollo activo.

Versión inicial orientada a precios de servicios móviles con futuras ampliaciones para otros segmentos del mercado TIC argentino.

---

## Roadmap

- [x] Integración con Supabase
- [x] Endpoint de salud
- [x] Consulta de planes móviles
- [x] Comparador de precios móviles
- [x] Resumen por prestador
- [ ] Documentación Swagger
- [ ] Filtros por prestador
- [ ] Filtros por modalidad
- [ ] Paginación
- [ ] Exportación CSV
- [ ] Métricas comparativas
- [ ] Internet fija
- [ ] Televisión
- [ ] Telefonía fija

---
