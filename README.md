# Calculadora Científica

Aplicación de escritorio hecha con Electron + React + TypeScript para realizar cálculos científicos, operaciones de programación y conversiones de unidades desde una sola interfaz.

## Características

- Modo científico con funciones trigonométricas, logaritmos, raíces, factorial, paréntesis y memoria.
- Modo programador con bases BIN, OCT, DEC y HEX, además de tamaños de palabra de 8, 16, 32 y 64 bits.
- Modo de conversión para longitud, masa, temperatura, área, volumen, velocidad y tiempo.
- Historial persistente por modo con opción para restaurar, borrar entradas individuales o limpiar todo.
- Tema claro/oscuro persistente entre sesiones.
- Ventana nativa de escritorio con controles personalizados.

## Requisitos

- Node.js 18 o superior recomendado.
- npm.

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Scripts disponibles

- `npm run dev`: inicia la app en modo desarrollo.
- `npm run build`: genera la compilación de producción.
- `npm run preview`: previsualiza la compilación web.
- `npm run dist`: crea la compilación y empaqueta con Electron Builder.
- `npm run dist:linux`: genera el paquete para Linux.
- `npm run dist:win`: genera el paquete para Windows.
- `npm run dist:mac`: genera el paquete para macOS.
- `npm run typecheck`: ejecuta TypeScript sin emitir archivos.

## Uso

La interfaz incluye tres modos principales:

- Científico: entrada de expresiones, memoria, cambio DEG/RAD y funciones matemáticas.
- Programador: operaciones lógicas y desplazamientos con vista en binario, octal, decimal y hexadecimal.
- Conversión: conversión entre unidades con resultados alternativos en la categoría seleccionada.

El historial se abre desde `HIST` y permite recuperar cálculos previos. El tema se alterna con el botón de sol/luna en la barra superior.

## Atajos de teclado

En modo científico:

- `0`-`9`: ingresa dígitos.
- `+`, `-`, `*`, `/`: operadores básicos.
- `Enter` o `=`: calcular.
- `Backspace`: borrar el último carácter.
- `Escape`: limpiar todo.
- `.`: punto decimal.
- `s`, `c`, `t`: `sin(`, `cos(`, `tan(`.
- `l`, `n`: `log10(`, `log(`.
- `p`, `e`: `pi`, `e`.
- `r`: `sqrt(`.
- `!`: factorial.
- `(`, `)`: paréntesis.

## Persistencia

La app guarda localmente:

- Historial de operaciones.
- Tema seleccionado.

## Estructura del proyecto

```text
electron/      Proceso principal y preload
src/           Interfaz React, hooks, componentes y estilos
```

## Documentación del proyecto

- [Guía de contribución](CONTRIBUTING.md)
- [Código de conducta](CODE_OF_CONDUCT.md)
- [Seguridad](SECURITY.md)
- [Plantilla de pull request](.github/PULL_REQUEST_TEMPLATE.md)
- [Plantilla de reporte de error](.github/ISSUE_TEMPLATE/bug_report.md)
- [Plantilla de solicitud de mejora](.github/ISSUE_TEMPLATE/feature_request.md)

## Licencia

Este proyecto está bajo la licencia MIT. Revisa el archivo `LICENSE` para el texto completo.