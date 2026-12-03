# Clover Journal — archivos de integración

Este paquete contiene los archivos nuevos/reemplazados para completar la base funcional con las rutas que ya existen en el proyecto:

- `/`
- `/article` y `/article/[slug]`
- `/category` y `/category/[slug]`
- `/about-me`
- `/contact`
- `/search`

## Aplicación

1. Haz una copia de seguridad o confirma que tienes los cambios actuales guardados.
2. Extrae el contenido de este ZIP en la raíz de `blog-Vio`, aceptando reemplazar los archivos incluidos.
3. No reemplaces otros archivos que no estén en el ZIP.
4. Ejecuta:

```bash
npm run typecheck
npm run lint
npm run build
```

Los datos son demostrativos y locales. Los adaptadores de Api_cms, Builder-API y Metrics-API no se consideran integrados hasta verificar sus contratos reales. No se inventan endpoints.
