import './styles/main.css';
import { encontrarPuntosCriticos, analizarPuntosCriticos, obtenerDerivada } from './services/mathService.js';
import { graficarFuncion } from './services/plotService.js';

document.addEventListener('DOMContentLoaded', () => {
    // Referencias al DOM
    const inputFuncion = document.getElementById('funcion');
    const btnCalcular = document.getElementById('calcular');
    const boxResultado = document.getElementById('resultado');
    const btnClear = document.getElementById('clear-btn');
    const keyButtons = document.querySelectorAll('.key-btn:not(.btn-danger)');

    // Teclado virtual
    keyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-val');
            inputFuncion.value += val;
            inputFuncion.focus();
        });
    });

    // Limpiar Input
    btnClear.addEventListener('click', () => {
        inputFuncion.value = '';
        boxResultado.innerHTML = '<p class="placeholder-text">Ingresa una función y presiona calcular...</p>';
        document.getElementById('grafica').innerHTML = '';
        inputFuncion.focus();
    });

    // Evento de cálculo
    btnCalcular.addEventListener('click', handleCalcular);
    
    // Soporte para tecla Enter
    inputFuncion.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleCalcular();
    });

    function handleCalcular() {
        const funcion = inputFuncion.value.trim();

        if (!funcion) {
            boxResultado.innerHTML = `<p style="color: var(--danger-color);">Por favor ingresa una función matemática válida.</p>`;
            return;
        }

        try {
            // 1. Obtener derivadas
            const fPrimera = obtenerDerivada(funcion, 1);
            const fSegunda = obtenerDerivada(funcion, 2);

            // 2. Analizar puntos críticos
            const puntosCriticos = encontrarPuntosCriticos(fPrimera);
            const analisis = analizarPuntosCriticos(puntosCriticos, fSegunda, funcion);

            // 3. Renderizar resultados en texto
            renderResultados(funcion, fPrimera, fSegunda, analisis);

            // 4. Graficar
            graficarFuncion('grafica', funcion, fPrimera, fSegunda);

        } catch (error) {
            console.error(error);
            boxResultado.innerHTML = `
                <p style="color: var(--danger-color); font-weight:bold;">Error analizando la función.</p>
                <p style="color: var(--text-muted); font-size: 0.9em;">Asegúrate de que la sintaxis es correcta (Ej: x^2 + 2*x).</p>
            `;
        }
    }

    function renderResultados(funcion, f1, f2, analisis) {
        boxResultado.innerHTML = `
            <p><strong>Función original f(x):</strong> ${funcion}</p>
            <p><strong>Primera derivada f'(x):</strong> ${f1}</p>
            <p><strong>Segunda derivada f''(x):</strong> ${f2}</p>
            <div style="margin-top: 1rem; border-top: 1px solid var(--glass-border); padding-top: 1rem;">
                <strong>Análisis de Puntos Críticos:</strong>
                <ul style="margin-left: 1.5rem; margin-top: 0.5rem; color: #e1e1e1;">
                    ${analisis.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        `;
    }
});
