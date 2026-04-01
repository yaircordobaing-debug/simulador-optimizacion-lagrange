# Simulador de Optimización Multivariable 🚀

![Simulador de Optimización](https://img.shields.io/badge/Status-Active-success) ![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-Testing-FCC72A?logo=vitest&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)

> Una herramienta matemática moderna para analizar, derivar y visualizar funciones complejas utilizando el formalismo de optimización.

---

## 📖 El Problema: Cálculo Manual y Errores Humanos
Cualquier estudiante o ingeniero que trabaje con cálculo vectorial o investigación de operaciones sabe que encontrar *puntos críticos* (máximos, mínimos o puntos de silla) manualmente es un proceso tedioso y altamente susceptible al error humano. 

El proceso tradicional requiere:
1. Obtener la primera derivada $f'(x)$.
2. Igualar a cero para encontrar las raíces.
3. Obtener la segunda derivada $f''(x)$.
4. Evaluar las raíces en la segunda derivada.
5. Graficar todo para verificar el resultado visualmente.

**Este simulador automatiza todo el proceso matemático de extremo a extremo, en milisegundos.**

## 🎯 La Solución y el Impacto
He diseñado esta aplicación web para que, dada cualquier expresión matemática como `x^2 + 2*x`, el sistema provea instantáneamente:
- **Cálculo analítico exacto** de las derivadas primera y segunda.
- **Análisis de estabilidad** (Mínimos, Máximos, Puntos de Silla).
- **Dashboard Visual e Interactivo** renderizando la función original contrastada simultáneamente con sus derivadas, facilitando la comprensión intuitiva de la relación entre derivadas y pendientes.

### 🌟 Métricas de Valor
* **Eficiencia:** Reducción del 100% en el tiempo de cálculo manual de derivadas y gráficas.
* **Precisión:** Uso de `math.js` para evaluación algorítmica sin márgenes de error de transcripción.
* **UX/UI:** Rediseño arquitectónico enfocado en una accesibilidad total mediante un teclado virtual intuitivo y diseño *Glassmorphism* premium.

---

## 🏗️ Arquitectura del Sistema
El proyecto ha sido refactorizado desde un simple "script de un archivo" a una **arquitectura frontend modular moderna** propulsada por **Vite**.

*   `/src/services`: Lógica pura de negocio y algoritmia (`mathService` y `plotService`).
*   `/src/styles`: CSS aislado con variables nativas.
*   `/tests`: Suites de pruebas unitarias con **Vitest**.
*   Para más información técnica, revisa la [Documentación de Arquitectura](docs/architecture.md).

---

## 🛠️ Stack Tecnológico
- **Core:** Vanilla JavaScript (ESM Modules), HTML5 Semántico.
- **Estilos:** CSS3 Nativo (Variables, Glassmorphism UI, Responsive Design).
- **Bundler y Tooling:** [Vite](https://vitejs.dev/) para empaquetado ultra-rápido de módulos.
- **Motor Matemático:** [Math.js](https://mathjs.org/) para evaluación e inferencia de derivadas.
- **Visualización de Datos:** [Plotly.js](https://plotly.com/javascript/) para gráficos renderizados en Canvas de alto rendimiento.
- **Testing:** [Vitest](https://vitest.dev/) para aseguramiento de fiabilidad de algoritmos core.

---

## 🚀 Instalación y Ejecución Local

Si deseas clonar y correr este simulador en tu entorno local:

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/yaircordobaing-debug/simulador-optimizacion-lagrange.git
   ```
2. **Entra en el directorio:**
   ```bash
   cd simulador-optimizacion-lagrange
   ```
3. **Instala las dependencias:**
   ```bash
   npm install
   ```
4. **Ejecuta el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
5. **Abre en tu navegador:** Generalmente será `http://localhost:3000` o lo que Vite te indique.

### 🧪 Ejecución de Pruebas
Para correr la suite automática de calidad de software:
```bash
npm run test
```

---

## 🔮 Roadmap Futuro y Oportunidades
- [ ] Soporte para cálculo de optimización estricta de **Multiplicadores de Lagrange** (funciones multivariables como f(x,y)).
- [ ] Exportación de reportes de análisis en formato PDF.
- [ ] App convertida a PWA (Progressive Web App) con caché Offline.

---
*Desarrollado con pasión a la ingeniería por [Yair Alexander Cordoba Palomeque]*
