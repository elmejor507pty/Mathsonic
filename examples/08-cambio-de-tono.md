# Ejemplo 8: Secuencia de notas ascendente

## Ecuación
```
sin(x * (1 + 0.5*floor(x/2)))
```

## Modo
Melodía

## Descripción
Una ecuación que genera una secuencia ascendente de notas. La frecuencia cambia gradualmente a medida que avanza el tiempo, creando una escala ascendente.

## Parámetros sugeridos
- Duración: 4 s
- Frecuencia base: 110 Hz
- Escala: Mayor (Do)

## Explicación
- `floor(x/2)` - Divide el tiempo en segmentos de 2 segundos
- `0.5*floor(x/2)` - Multiplica por 0.5 para incrementos graduales
- `1 + 0.5*floor(x/2)` - Factor que hace subir la frecuencia

## Resultado
El sonido sube en frecuencia cada 2 segundos, creando una sensación ascendente.