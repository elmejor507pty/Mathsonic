# Ejemplo 9: Eco y reverberación

## Ecuación
```
sin(x) + 0.3*sin(x-2) + 0.1*sin(x-4)
```

## Modo
Forma de onda

## Descripción
Una síntesis con retrasos que simula eco. El mismo tono base con copias desfasadas en el tiempo y con menor amplitud.

## Parámetros sugeridos
- Duración: 4 s
- Frecuencia base: 220 Hz

## Explicación
- `sin(x)` - Tono principal
- `+ 0.3*sin(x-2)` - Primera réplica a 2s con 30% de amplitud
- `+ 0.1*sin(x-4)` - Segunda réplica a 4s con 10% de amplitud

## Resultado
Crea la ilusión de un espacio reverberante. Cada réplica llega con retraso y se escucha más débil.