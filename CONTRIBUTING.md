# Guía de contribución

Gracias por querer aportar a este proyecto. Esta guía resume el flujo recomendado para cambios, correcciones y mejoras.

## Antes de empezar

- Crea una rama nueva para tu trabajo.
- Instala dependencias con `npm install`.
- Revisa el comportamiento actual con `npm run dev` si el cambio afecta la interfaz.

## Flujo recomendado

1. Describe el problema o mejora antes de implementar.
2. Mantén los cambios enfocados en una sola intención por pull request.
3. Verifica localmente con `npm run typecheck` y, si aplica, `npm run build`.
4. Si tocas la UI, comprueba el comportamiento en los tres modos principales.
5. Abre el pull request usando la plantilla incluida en `.github/PULL_REQUEST_TEMPLATE.md`.

## Estilo del código

- Usa TypeScript y respeta los tipos existentes.
- Prefiere cambios pequeños y legibles.
- Mantén el texto visible de la interfaz en español cuando sea parte de la experiencia actual del proyecto.
- Evita introducir dependencias nuevas salvo que resuelvan un problema real.

## Validación mínima

- `npm run typecheck`
- `npm run build`
- `npm run dev` cuando el cambio sea visual o interactivo

## Qué incluir en un pull request

- Resumen claro del cambio.
- Motivo o contexto.
- Evidencia de pruebas realizadas.
- Capturas de pantalla si cambias la interfaz.

## Reporte de errores

Si encuentras un bug, incluye:

- Pasos exactos para reproducirlo.
- Resultado esperado.
- Resultado actual.
- Versión del sistema operativo y del navegador si aplica.
- Captura o video corto si ayuda a entender el problema.