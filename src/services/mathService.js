import { evaluate, derivative, range } from 'mathjs';

/**
 * Encuentra los puntos críticos de una derivada dada la función original f'(x)
 * @param {string} primeraDerivada - String representando f'(x)  
 * @returns {number[]} Array de puntos críticos (coordenada x)
 */
export function encontrarPuntosCriticos(primeraDerivada) {
    const puntos = [];
    const xValues = range(-10, 10, 0.1).toArray();

    xValues.forEach(x => {
        try {
            const fDerivadaEvaluada = evaluate(primeraDerivada, { x: x });
            // Verificamos proximidad a cero debido a errores de punto flotante
            if (Math.abs(fDerivadaEvaluada) < 0.01) {
                const puntoRedondeado = parseFloat(x.toFixed(2));
                // Solo añadir si no existe ya un punto muy cercano (para no duplicar por el paso 0.1)
                if (!puntos.some(p => Math.abs(p - puntoRedondeado) < 0.05)) {
                    puntos.push(puntoRedondeado);
                }
            }
        } catch (error) {
            console.error(`Error evaluando la derivada en x=${x}:`, error);
        }
    });

    return puntos;
}

/**
 * Analiza los puntos críticos determinando si son Máximos, Mínimos local o Puntos de Silla.
 * @param {number[]} puntos - Array con los valores x de los puntos críticos
 * @param {string} segundaDerivada - String representando f''(x)
 * @param {string} funcion - String representando f(x)
 * @returns {string[]} Resultados descriptivos del análisis.
 */
export function analizarPuntosCriticos(puntos, segundaDerivada, funcion) {
    const resultados = [];

    if (!puntos || puntos.length === 0) {
        return ["No hay puntos críticos en el rango evaluado [-10, 10]."];
    }

    puntos.forEach(x => {
        try {
            const fSegundaEvaluada = evaluate(segundaDerivada, { x: x });
            const valor = evaluate(funcion, { x: x });

            if (fSegundaEvaluada > 0.01) {
                resultados.push(`Mínimo local en ( ${x}, ${valor.toFixed(4)} )`);
            } else if (fSegundaEvaluada < -0.01) {
                resultados.push(`Máximo local en ( ${x}, ${valor.toFixed(4)} )`);
            } else {
                resultados.push(`Punto de silla en ( ${x}, ${valor.toFixed(4)} )`);
            }
        } catch (error) {
            console.error(`Error evaluando en el punto x=${x}:`, error);
        }
    });

    return resultados;
}

/**
 * Obtiene la enésima derivada de una función.
 * @param {string} f - Función f(x)
 * @param {number} n - Nivel de la derivada (1 = primera derivada, 2 = segunda)
 * @returns {string} La derivada resultante as string
 */
export function obtenerDerivada(f, n = 1) {
    let result = f;
    for (let i = 0; i < n; i++) {
        result = derivative(result, 'x').toString();
    }
    return result;
}
