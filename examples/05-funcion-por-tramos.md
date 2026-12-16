# Ejemplo 5: Función por tramos

## Ecuación
```
piecewise(x<1, 1, x<2, 0, x<3, 0.5, 0)
```

## Modo
Forma de onda

## Descripción
Una función por tramos que crea un patrón rítmico: un golpe alto, seguido de silencio, seguido de un golpe medio. Es útil para percusiones o efectos rítmicos.

## Parámetros sugeridos
- Duración: 4 s
- Frecuencia base: 110 Hz

## Explicación
- `x<1, 1` - Durante el primer segundo, amplitud máxima
- `x<2, 0` - Segundo segundo: silencio
- `x<3, 0.5` - Tercer segundo: amplitud media
- `0` - Después del tercer segundo: silencio

## Variaciones
- Cambiar los valores para diferentes dinámicas
- Añadir más tramos para patrones más complejos