# learnbook-qa-app

Guías, casos y ejercicios de QA y automatización de pruebas. Está publicado en [learnbook-ale.web.app](https://learnbook-ale.web.app).

## Correrlo en local

Necesitas Node 22.12 o superior.

```bash
npm install
npm run dev
```

Abre `http://localhost:8098`.

## Pruebas

```bash
npx playwright install chromium
npm run build
npm test
```

Revisan todas las páginas en cuatro tamaños de pantalla, la accesibilidad, el buscador, las preguntas de ISTQB, las soluciones de los labs y los ejemplos de API, SQL y MCP.

## Dónde está cada cosa

| Carpeta | Contenido |
| --- | --- |
| `src/content/guias` | Guías por tema |
| `src/content/casos` | Casos |
| `src/ejemplos` | Código que se muestra en las guías |
| `src/pages/labs` | Pantallas para practicar |
| `tests/labs` | Soluciones de los labs |
