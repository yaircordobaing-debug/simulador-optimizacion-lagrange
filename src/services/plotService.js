import * as math from 'mathjs';
import Plotly from 'plotly.js-dist-min';

/**
 * Renderiza la función original y sus derivadas en un contenedor especificado
 * @param {string} containerId - ID del div contenedor del gráfico (ej. 'grafica')
 * @param {string} funcion - f(x)
 * @param {string} fPrimera - f'(x)
 * @param {string} fSegunda - f''(x)
 */
export function graficarFuncion(containerId, funcion, fPrimera, fSegunda) {
    const xValues = math.range(-10, 10, 0.1).toArray();
    
    // Función segura para mapear valores ignorando errores puntuales
    const safeEvaluate = (f, xArray) => xArray.map(x => {
        try {
            return math.evaluate(f, { x: x });
        } catch {
            return null; // Si hay división por cero u otro error puntual
        }
    });

    const yValues = safeEvaluate(funcion, xValues);
    const yPrimera = safeEvaluate(fPrimera, xValues);
    const ySegunda = safeEvaluate(fSegunda, xValues);

    const trace1 = {
        x: xValues,
        y: yValues,
        mode: 'lines',
        name: 'Función Original: f(x)',
        line: { color: '#2b580c', width: 3 }
    };

    const trace2 = {
        x: xValues,
        y: yPrimera,
        mode: 'lines',
        name: "1ra Derivada: f'(x)",
        line: { color: '#f44336', width: 2, dash: 'dash' }
    };

    const trace3 = {
        x: xValues,
        y: ySegunda,
        mode: 'lines',
        name: "2da Derivada: f''(x)",
        line: { color: '#ff9800', width: 2, dash: 'dot' }
    };

    const data = [trace1, trace2, trace3];

    const layout = {
        title: 'Análisis Gráfico de Función y Derivadas',
        font: { family: 'Inter, sans-serif' },
        xaxis: { title: 'Eje X', gridcolor: '#e0e0e0' },
        yaxis: { title: 'Eje Y', gridcolor: '#e0e0e0' },
        plot_bgcolor: '#ffffff',
        paper_bgcolor: '#ffffff',
        margin: { l: 40, r: 40, t: 60, b: 40 }
    };

    const config = { responsive: true };

    Plotly.newPlot(containerId, data, layout, config);
}
