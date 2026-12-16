# Ejemplo 3: Onda cuadrada con armonicos

## Ecuación
```
abs(sin(x)) + 0.5*sin(2*x) + 0.25*sin(3*x) + 0.125*sin(4*x)
```

## Modo
Forma de onda

## Descripción
Una síntesis aditiva que imita una onda cuadrada. Combinamos múltiples senosales con diferentes amplitudes para crear un sonido rico en armónicos. La onda cuadrada tiene muchos armónicos que le dan un carácter agudo y distintivo.

## Parámetros sugeridos
- Duración: 4 s
- Frecuencia base: 220 Hz

## Explicación
- `abs(sin(x))` - Base: onda completa
- `+ 0.5*sin(2*x)` - Segundo armónico al 50%
- `+ 0.25*sin(3*x)` - Tercer armónico al 25%
- `+ 0.125*sin(4*x)` - Cuarto armónico al 12.5%