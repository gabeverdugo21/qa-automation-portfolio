# QA Automation Portfolio — Playwright + JavaScript

![Playwright Tests](https://github.com/gabeverdugo21/qa-automation-portfolio/actions/workflows/playwright.yml/badge.svg)

Portafolio de pruebas automatizadas sobre **dominios de negocio reales** (banca, e-commerce, viajes) usando sitios de práctica públicos, más un módulo de **generación de casos de prueba con IA**.

Autora: **Karen Gabriela Verdugo Figueroa** — QA Engineer con 5+ años en fintech y banca.

## Proyectos

| Dominio | Sitio bajo prueba | Tipo de pruebas | Estado |
|---|---|---|---|
| 🏦 [Banca](projects/banca/) | ParaBank | UI + API | 🚧 En progreso |
| 🛒 [E-commerce](projects/ecommerce/) | Automation Exercise | UI + API | ⏳ Pendiente |
| ✈️ [Viajes](projects/viajes/) | BlazeDemo + Restful-Booker | UI + API | ⏳ Pendiente |
| 🤖 [IA](projects/ia/) | Claude API | Generación de casos | ⏳ Pendiente |

## Stack y prácticas

- **Playwright Test** (JavaScript, CommonJS)
- **Page Object Model** por dominio
- **Datos de prueba generados** (sin depender de usuarios fijos)
- **CI con GitHub Actions**: corre en cada push y sube el reporte HTML como artifact
- Retries, trace, screenshot y video **solo al fallar**

## Cómo correrlo

```bash
npm install
npx playwright install chromium
cp .env.example .env

npm test                 # todo
npm run test:banca       # solo un dominio
npm run report           # abrir el reporte HTML
```

## Estructura

```
projects/
  banca/
    data/      → fábricas de datos de prueba
    pages/     → Page Objects
    tests/     → specs
  ecommerce/ viajes/ ia/
playwright.config.js   → un "project" de Playwright por dominio
.github/workflows/     → pipeline de CI
```

## Sobre dependencias externas

Los sitios de práctica son públicos y a veces se caen o se reinician. Para mitigarlo: datos únicos por test, reintentos en CI y `trace` para diagnosticar si el fallo es del sitio o del test.
