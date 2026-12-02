// Документація API (Swagger UI) — без npm-пакетів.
//   GET /api-docs              → сторінка Swagger UI (сам інтерфейс вантажиться з CDN unpkg.com)
//   GET /api-docs/swagger.yaml → наш файл api/swagger.yaml
// Тому для сторінки документації потрібен інтернет, а для самого API — ні.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const SPEC_PATH = join(import.meta.dirname, '..', 'swagger.yaml');
const SWAGGER_UI = 'https://unpkg.com/swagger-ui-dist@5';

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hotels API — Swagger UI</title>
  <link rel="stylesheet" href="${SWAGGER_UI}/swagger-ui.css">
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="${SWAGGER_UI}/swagger-ui-bundle.js" crossorigin></script>
  <script>
    window.ui = SwaggerUIBundle({
      url: '/api-docs/swagger.yaml',
      dom_id: '#swagger-ui',
      persistAuthorization: true,   // токен після Authorize не зникає при оновленні сторінки
      displayRequestDuration: true, // показує, скільки мс тривав запит
      tryItOutEnabled: false,
      docExpansion: 'none',         // усі групи згорнуті
      defaultModelsExpandDepth: 0,
    });
  </script>
</body>
</html>`;

// Повертає відповідь для сторінок документації або null, якщо це не вони
export function docsResponse(method, pathname) {
  if (method !== 'GET') return null;
  if (pathname === '/api-docs' || pathname === '/api-docs/') {
    return { status: 200, raw: html, contentType: 'text/html; charset=utf-8' };
  }
  if (pathname === '/api-docs/swagger.yaml') {
    // Читаємо файл щоразу, щоб зміни в swagger.yaml було видно без перезапуску сервера
    return { status: 200, raw: readFileSync(SPEC_PATH, 'utf8'), contentType: 'application/yaml; charset=utf-8' };
  }
  return null;
}
