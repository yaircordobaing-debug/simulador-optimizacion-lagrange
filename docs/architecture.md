# Documentación Técnica: Arquitectura 🏗️

Este documento describe la arquitectura modular del **Simulador de Optimización**. Se ha utilizado un acercamiento orientado a dominios separando rígidamente la lógica de la Interfaz de Usuario (UI) de los algoritmos de negocio y análisis de datos.

## Estructura de Directorios

```text
/
├── src/                    # Código fuente principal de la aplicación
│   ├── components/         # (Futuro) Para aislar elementos de UI interactivos si el sistema muta a Web Components.
│   ├── services/           # Lógica pura, APIs y motores core del sistema.
│   │   ├── mathService.js  # Abstrae toda manipulación con la librería Math.js (evaluación, puntos críticos).
│   │   └── plotService.js  # Capa adaptadora para Plotly.js (renderizado en canvas).
│   ├── styles/             # Hojas de estilo estructuradas.
│   │   └── main.css        # Core del diseño Glassmorphism con Custom Properties de CSS.
│   └── main.js             # Controlador unificado y punto de entrada. Conecta DOM a Services.
├── tests/                  # Pruebas integrales y unitarias del sistema (Vitest).
├── docs/                   # Documentación técnica ampliada.
├── package.json            # Tooling (scripts para compilación Vite, pruebas automáticas, dependencias).
└── vite.config.js          # Configuración del optimizador y dev-server (Vite).
```

## Flujo Lógico y Casos de Uso (Data Flow)

**1. Interacción del Usuario:**
El usuario ingresa un string matemático mediante el `input` HTML o el Teclado Virtual de la UI. Dispara la llamada en `main.js`.

**2. Delegación a Servicios de Reglas de Negocio:**
`main.js` invoca `obtenerDerivada(f, n)` desde `mathService.js`, el cual es nuestro Wrapper sobre la función `derivative` de `mathjs`.
Si mathjs arroja error (ej. sintaxis inválida `"x^++2"`), el throw será capturado por el Controlador Central en `main.js`, desplegando un Fallback elegante al DOM en vez de petar (crash) la aplicación.

**3. Evaluación de Umbrales Matemáticos:**
La función `encontrarPuntosCriticos` en `mathService.js` inicializa un array continuo en el rango de `[-10, 10]` iterando la función para evaluar su convergencia local a 0 con una tolerancia de error en flotante (`Math.abs(fDerivada) < 0.01`). Esto evita errores típicos de IEEE-754 en JavaScript.

**4. Representación Gráfica Asíncrona:**
Una vez resulto el pipeline sincrónico, `plotService.js` genera matrices independientes de datos y solicita un redibujado GPU a `Plotly.js`. 

## Edge Cases Mitigados (Manejo de Errores Robustos)
1. **División por cero en gráficas:** 
   Se incorporó un iterador `safeEvaluate` que envuelve en un Try-Catch la generación de la DataPoint. Si resulta un Infinity/NaN (ej. `x^(-1)` en `x=0`), el array indexa un `null` dejando huecos lícitos visuales (Asintotas) en vez de generar un colapso del script principal.
2. **Entradas Múltiples Rápidas y Bloqueo de UI:** 
   Todas las interacciones matemáticas han sido desacopladas. En su estado actual JavaScript Single-Thread resuelve en tiempo sub-10ms. Si la app escala a cálculo Integral pesado, `mathService.js` sentaría las bases perfectas para alojarse dentro de un `Web Worker`.
