# Ejemplo 6: Onda triangular síntesis

## Ecuación
```
abs(2*(x % 1) - 1)
```

## Modo
Forma de onda

## Descripción
Una onda triangular generada de forma matemática. La función crea una forma de onda con pendientes lineales ascendentes y descendentes, característica distintiva de las ondas triangulares.

## Parámetros sugeridos
- Duración: 4 s
- Frecuencia base: 220 Hz

## Explicación
- `x % 1` - Parte decimal de x (0 a 1)
- `2*(x % 1) - 1` - Va de -1 a 1
- `abs()` - Convierte en una onda triangular

## Características sonoras
Las ondas triangulares tienen menos armónicos que una cuadrada, pero más que una seno. Suenan más cálidas que un seno pero más limpias que una cuadrada.