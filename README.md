# Mochis Papelería

Tienda de papelería personalizada en Montevideo, Uruguay.

## Publicación (solo una vez)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https%3A%2F%2Fgithub.com%2FIvanMendez22%2FMochis)

El titular debe iniciar sesión, autorizar el repositorio y confirmar un único sitio estático. Si ya existe un sitio para Mochis, usarlo en vez de crear otro. Configuración: `main`, `node build.mjs`, `dist`. Mantener activado el despliegue automático de los cambios del catálogo. Revisar el costo antes de confirmar; no se requiere un servicio dinámico ni una base de datos.

## Administrar el catálogo

[Entrar a Pages CMS](https://app.pagescms.org/). Autorizar únicamente el repositorio Mochis, elegir `main`, abrir Artículos y usar Agregar artículo. Los cambios se guardan en GitHub; el alojamiento conectado debe volver a publicar automáticamente. Las fotos se guardan en `public/fotos/`.

WhatsApp de pedidos: +59893572134.

## Prueba local

Con Node.js 22 o superior: `node build.mjs`. Servir la carpeta `dist` con un servidor HTTP. Verificar imágenes, carrito, total y consulta por WhatsApp antes de compartir la URL.
