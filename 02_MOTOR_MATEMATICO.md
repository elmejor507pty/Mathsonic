# MATHSONIC
## Documento 02 — Especificaciones del motor matemático

**Proyecto:** MathSonic  
**Estudio:** Axor Studio  
**Área:** Motor matemático, interpretación de ecuaciones y generación de gráficas.

---

# 1. Objetivo del motor matemático

El motor matemático es uno de los componentes fundamentales de MathSonic.

Su responsabilidad es interpretar expresiones matemáticas, generar gráficas, analizar dibujos realizados por el usuario y proporcionar información que posteriormente pueda utilizar el motor musical.

No debe funcionar únicamente mediante una lista de fórmulas predefinidas.

Debe diseñarse para admitir nuevas funciones y representaciones matemáticas a medida que evolucione el proyecto.

# 2. Intérprete de ecuaciones

El sistema debe permitir introducir expresiones matemáticas mediante un editor.

Debe contemplar progresivamente:

- Suma, resta, multiplicación y división.
- Potencias y raíces.
- Paréntesis y precedencia de operaciones.
- Funciones trigonométricas.
- Funciones exponenciales.
- Funciones logarítmicas.
- Valor absoluto.
- Funciones periódicas.
- Funciones por tramos.
- Condiciones y desigualdades.
- Funciones polinómicas.
- Funciones racionales.
- Funciones paramétricas.
- Funciones implícitas.

Constantes iniciales:

- pi.
- e.

Funciones iniciales deseadas:

- sin(x)
- cos(x)
- tan(x)
- sqrt(x)
- abs(x)
- exp(x)
- log(x)
- floor(x)
- ceil(x)
- mod(x,y)
- min(x,y)
- max(x,y)

La lista debe poder ampliarse.

El intérprete debe utilizar un analizador matemático seguro. No debe ejecutar directamente código arbitrario escrito por el usuario mediante mecanismos como eval().

Debe detectar errores de sintaxis, funciones desconocidas, divisiones problemáticas y operaciones fuera del dominio real cuando se trabaje con números reales.

# 3. Sistema de coordenadas

El motor debe utilizar un plano cartesiano configurable.

Debe permitir:

- Ajustar los límites de los ejes.
- Acercar y alejar la vista.
- Desplazar el plano.
- Cambiar la escala.
- Mostrar u ocultar cuadrícula.
- Mostrar u ocultar números y ejes.
- Seleccionar intervalos de evaluación.

La representación matemática debe mantenerse independiente de la escala visual.

Cambiar el zoom no debe modificar la ecuación ni alterar accidentalmente la composición musical.

# 4. Representaciones matemáticas

No todas las gráficas pueden representarse mediante una función explícita y = f(x).

Por eso, el motor debe admitir diferentes tipos de representación.

## 4.1. Funciones explícitas

Ejemplo:

y = sin(x)

La aplicación evalúa diferentes valores de x y calcula los correspondientes valores de y.

## 4.2. Funciones por tramos

Ejemplo:

f(x) = {
  x², si x < 0
  sin(x), si x >= 0
}

El motor debe respetar las condiciones y representar correctamente cada tramo.

Debe permitir discontinuidades, saltos y segmentos separados.

## 4.3. Funciones paramétricas

Ejemplo:

x(t) = cos(t)
y(t) = sin(t)

Permiten representar curvas que no pueden expresarse adecuadamente como una única función y = f(x).

## 4.4. Funciones implícitas

Ejemplo:

x² + y² = 1

El motor debe contemplar curvas definidas mediante relaciones entre varias variables.

## 4.5. Representaciones numéricas

Cuando una curva no pueda expresarse de forma sencilla mediante una ecuación simbólica, el sistema puede conservar una colección de puntos o segmentos interpolados.

Debe identificarlos como representación numérica y no como una ecuación original descubierta.

# 5. Dibujo libre y reconocimiento matemático

El usuario debe poder dibujar cualquier curva sobre el plano.

El motor debe recibir los puntos del dibujo y analizarlos.

El proceso ideal es:

1. Capturar los puntos.
2. Convertirlos a coordenadas matemáticas.
3. Filtrar ruido de entrada sin destruir detalles importantes.
4. Detectar segmentos y discontinuidades cuando sea posible.
5. Intentar reconocer patrones matemáticos.
6. Buscar representaciones candidatas.
7. Comparar las representaciones con los puntos originales.
8. Presentar el resultado y su nivel de aproximación.

El reconocimiento debe considerar modelos como:

- Polinomios.
- Funciones trigonométricas.
- Funciones exponenciales.
- Funciones racionales.
- Combinaciones de funciones.
- Funciones por tramos.
- Interpolación.
- Curvas paramétricas.

El motor no debe limitarse a estos modelos. Debe permitir ampliar el catálogo de candidatos.

## 5.1. Evaluación de resultados

El motor debe calcular una medida de error entre la curva dibujada y la representación encontrada.

Debe considerar:

- Error promedio.
- Error máximo.
- Distribución del error.
- Cantidad de parámetros utilizados.
- Complejidad de la expresión.

Debe evitar elegir una fórmula innecesariamente complicada cuando otra más sencilla represente la curva con calidad similar.

La aplicación debe comunicar si el resultado es:

- Exacto respecto a la representación disponible.
- Una aproximación.
- Una interpolación numérica.
- No representable con los métodos disponibles.

No debe prometer recuperar la fórmula original de un dibujo cuando matemáticamente no es posible determinarla de forma única.

# 6. Sincronización entre fórmula y gráfica

La arquitectura debe permitir editar las dos representaciones.

Cuando se modifica la fórmula, el motor debe recalcular la gráfica.

Cuando se modifica la gráfica, debe intentar actualizar la fórmula o generar una nueva representación.

Debe existir un mecanismo interno para evitar ciclos de actualización infinitos.

También debe conservarse la expresión original del usuario cuando se realicen modificaciones o normalizaciones.

# 7. Edición directa de curvas

El usuario debe poder seleccionar puntos importantes de una gráfica y modificar sus características.

Entre las herramientas deseadas:

- Arrastrar puntos.
- Modificar alturas.
- Modificar posiciones.
- Cambiar anchuras.
- Ajustar distancias entre picos.
- Modificar segmentos.
- Cambiar amplitudes.
- Ajustar períodos.
- Editar tramos individualmente.

El sistema debe determinar qué cambios pueden realizarse directamente sobre los parámetros de la fórmula.

Si una modificación local no puede expresarse mediante la fórmula actual, puede generar una representación por tramos o aproximada.

Debe explicar el cambio realizado.

# 8. Manejo de discontinuidades y dominios

El motor no debe asumir que todas las funciones son continuas.

Debe reconocer y manejar:

- Puntos fuera del dominio.
- Asíntotas.
- Saltos.
- Huecos.
- Intervalos sin valores reales.
- Segmentos separados.
- Cambios bruscos.

Por ejemplo:

y = 1/x

No debe dibujar una línea artificial atravesando la asíntota.

También debe manejar expresiones como:

y = sqrt(sin(2*pi*x))

Esta expresión no tiene valores reales para todos los valores de x. El sistema debe representar únicamente los intervalos válidos cuando trabaje en el dominio real.

Los valores inválidos no deben convertirse silenciosamente en cero.

# 9. Seguridad y rendimiento

El motor debe proteger la aplicación frente a expresiones excesivamente complejas.

Debe contemplar:

- Límites de profundidad de expresiones.
- Límites de tiempo de evaluación.
- Detección de resultados no finitos.
- Manejo de errores.
- Cancelación de cálculos largos.
- Evaluación eficiente de muestras.
- Actualización de gráficas sin bloquear la interfaz.

Las operaciones matemáticas deben ejecutarse en un entorno seguro y controlado.

# 10. Fórmulas originales de referencia

Las siguientes expresiones fueron proporcionadas para probar el motor de MathSonic.

Se deben conservar sus textos originales. No deben reemplazarse por versiones simplificadas sin autorización.

## Fórmula 1

```text
y=tan(x^(2/3))
```

Observación técnica:

Para valores negativos de x, la potencia x^(2/3) debe manejarse correctamente en el dominio real.

Una implementación numérica no debe utilizar directamente una operación de potencia que produzca NaN para números negativos cuando la intención matemática es una raíz cúbica elevada al cuadrado.

Debe analizarse cuidadosamente el comportamiento de la tangente cerca de sus asíntotas.

## Fórmula 2

```text
y=3*exp(-0.5*floor(mod(x,4)))*sqrt(sin(2*pi*x))-1.2
```

Observación técnica:

La raíz cuadrada solo admite valores reales cuando sin(2*pi*x) es mayor o igual a cero.

El motor debe identificar los intervalos válidos y representar correctamente los intervalos sin valores reales.

Debe manejar correctamente la función módulo y su comportamiento con valores negativos.

## Fórmula 3

```text
piecewise(
 mod(x+1,4) < 0.5, tan(pi*mod(x,1) - 0.52),
 0.96 < mod(x,1) < 0.75, 6 + exp(-6*mod(x,1)) + 2.5*sin(170*pi*mod(x,1)),
 piecewise(mod(x,1) < 0.5, -13 + 21*exp(-x) - 8*mod(x,1), 0)
)
```

Observación técnica:

La condición:

0.96 < mod(x,1) < 0.75

es imposible para números reales, porque exige que el mismo valor sea simultáneamente mayor que 0.96 y menor que 0.75.

El motor debe detectar y advertir esta condición.

No debe corregirla automáticamente.

## Fórmula 4

Versión simplificada proporcionada como referencia:

```text
(
  piecewise(mod(x,1) < 0.5, 6 + exp(-6*mod(x,1)) + 2.5*sin(170*pi*mod(x,1)),
  mod(x,1) < 0.75, 2.5*sin(48*pi*mod(x,1)) + 3,
  -13 + 21*exp(-8*mod(x,1))
) / 7.86
```

Observación técnica:

Esta versión no debe considerarse equivalente a otras expresiones anteriores sin realizar una comprobación matemática.

Debe conservarse como una expresión independiente.

# 11. Arquitectura recomendada

El motor matemático debe estar organizado en componentes separados:

1. Lexer: identifica números, variables, operadores y funciones.
2. Parser: analiza la estructura de la expresión.
3. AST: conserva la estructura matemática.
4. Evaluador: calcula resultados.
5. Validador: detecta errores y dominios inválidos.
6. Graficador: genera los puntos de la curva.
7. Analizador de curvas: estudia dibujos realizados por el usuario.
8. Ajustador de modelos: busca representaciones matemáticas.
9. Sincronizador: coordina cambios entre fórmula y gráfica.
10. Serializador: conserva y recupera las expresiones y sus parámetros.

La arquitectura debe permitir sustituir o ampliar componentes sin tener que reconstruir toda la aplicación.

# 12. Pruebas obligatorias

Antes de considerar funcional el motor, debe probarse con:

- Una función seno.
- Una función coseno.
- Una parábola.
- Una función exponencial.
- Una función con asíntotas.
- Una función con raíz y dominio restringido.
- Una función por tramos.
- Una función periódica.
- Una curva paramétrica.
- Una curva implícita.
- Una curva dibujada libremente.
- Una expresión con errores.
- Una condición imposible.
- Una expresión compleja.

También debe comprobarse que modificar la fórmula actualiza la gráfica y que editar la gráfica actualiza la representación matemática cuando sea posible.

# 13. Criterio de finalización

El motor matemático no debe considerarse terminado simplemente porque puede dibujar algunas funciones conocidas.

Debe contar con una arquitectura extensible, un intérprete seguro, manejo correcto de dominios y discontinuidades, herramientas de representación y un sistema honesto de aproximación.

Su evolución debe permitir que MathSonic incorpore progresivamente clases de expresiones más avanzadas sin perder compatibilidad con los proyectos guardados.

**Fin del documento 02.**