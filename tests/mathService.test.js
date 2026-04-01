import { describe, it, expect } from 'vitest';
import { encontrarPuntosCriticos, analizarPuntosCriticos, obtenerDerivada } from '../src/services/mathService';

describe('Math Service (Optimización Lagrange)', () => {
    
    describe('obtenerDerivada', () => {
        it('debería calcular la primera derivada de x^2', () => {
            const derivada = obtenerDerivada('x^2', 1);
            expect(derivada).toBe('2 * x');
        });

        it('debería calcular la segunda derivada de x^2', () => {
             // derivada de 2*x es 2
            const segundaDerivada = obtenerDerivada('x^2', 2);
            expect(segundaDerivada).toBe('2');
        });
        
        it('debería calcular la primera derivada de sin(x)', () => {
            const derivada = obtenerDerivada('sin(x)', 1);
            expect(derivada).toBe('cos(x)');
        });
    });

    // Validamos funciones básicas con puntos críticos conocidos
    // Ejemplo f(x) = x^2, f'(x) = 2x, crítico en x=0 (mínimo)
    // Ejemplo f(x) = -x^2, f'(x) = -2x, crítico en x=0 (máximo)
    
    describe('encontrarPuntosCriticos / analizarPuntosCriticos', () => {
        it('debería encontrar un mínimo en x=0 para f(x)=x^2', () => {
            const f = 'x^2';
            const f1 = obtenerDerivada(f, 1);
            const f2 = obtenerDerivada(f, 2);
            
            const puntos = encontrarPuntosCriticos(f1);
            // mathjs evalúa en rangos -10 a 10. Para 2x=0, x=0.
            // Puede encontrar un valor cercano como 0 o muy pequeño
            const aproximadoCero = puntos.find(p => Math.abs(p) < 0.1);
            expect(aproximadoCero).toBeDefined();

            const analisis = analizarPuntosCriticos([aproximadoCero], f2, f);
            expect(analisis[0]).toContain('Mínimo local');
        });

        it('debería encontrar un máximo en x=0 para f(x)=-x^2', () => {
            const f = '-x^2';
            const f1 = obtenerDerivada(f, 1);
            const f2 = obtenerDerivada(f, 2);
            
            const puntos = encontrarPuntosCriticos(f1);
            const aproximadoCero = puntos.find(p => Math.abs(p) < 0.1);
            expect(aproximadoCero).toBeDefined();

            const analisis = analizarPuntosCriticos([aproximadoCero], f2, f);
            expect(analisis[0]).toContain('Máximo local');
        });
    });
});
