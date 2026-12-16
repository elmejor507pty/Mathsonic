# MATHSONIC
## Documento 03 — Motor musical y sistema de composición

**Proyecto:** MathSonic  
**Estudio:** Axor Studio  
**Área:** Generación de sonido, interpretación musical, composición y procesamiento de audio.

---

# 1. Objetivo del motor musical

El motor musical es el componente encargado de transformar las representaciones matemáticas de MathSonic en sonido.

Debe recibir información del motor matemático y utilizarla para generar señales de audio.

No debe limitarse a reproducir tonos básicos. Su objetivo a largo plazo es permitir composiciones musicales completas mediante ecuaciones y funciones matemáticas.

El motor debe ser flexible para experimentar con diferentes interpretaciones sonoras de una misma expresión.

# 2. Relación entre matemáticas y sonido

Una ecuación puede interpretarse musicalmente de distintas maneras.

El sistema debe separar la expresión matemática de su interpretación sonora.

Por ejemplo, una misma función puede utilizarse para generar:

- Variaciones de amplitud.
- Cambios de frecuencia.
- Secuencias de notas.
- Patrones rítmicos.
- Modulación.
- Texturas sonoras.
- Efectos.

El usuario debe poder cambiar la interpretación sin tener que escribir nuevamente la ecuación.

# 3. Modos principales de generación sonora

## 3.1. Modo de forma de onda

En este modo, los valores de la función matemática controlan la amplitud de la señal de audio.

La función se evalúa en diferentes instantes y sus resultados se convierten en muestras de audio.

Conceptualmente:

A(t) = f(t)

La señal debe tener una frecuencia de muestreo configurable.

El motor debe controlar la amplitud para evitar saturación digital y permitir ajustar la ganancia.

Debe contemplar funciones con valores discontinuos o fuera del dominio mediante políticas configurables de manejo de segmentos inválidos.

No debe introducir silenciosamente valores arbitrarios para resolver errores matemáticos.

## 3.2. Modo melódico

En este modo, los valores de la función controlan la altura musical.

La expresión puede determinar la frecuencia o el tono que se escucha a lo largo del tiempo.

Conceptualmente:

f_audio(t) = M(f(t))

Donde M transforma el resultado matemático en una frecuencia musical válida.

Debe permitir:

- Definir el rango de frecuencias.
- Seleccionar una escala musical.
- Seleccionar una tonalidad.
- Ajustar la afinación.
- Controlar el rango de octavas.
- Elegir si la transición entre notas es continua o escalonada.

Debe existir la posibilidad de utilizar frecuencias continuas o notas discretas.

El usuario debe poder experimentar con ambas posibilidades.

# 4. Parámetros de interpretación

Cada pista debe disponer de parámetros configurables.

Entre ellos:

- Amplitud.
- Frecuencia mínima.
- Frecuencia máxima.
- Escala musical.
- Tono base.
- Octava.
- Velocidad de reproducción.
- Duración.
- Ganancia.
- Curva de volumen.
- Modo de interpretación.
- Resolución de evaluación.

Los parámetros deben estar separados de la expresión matemática original.

Así, el usuario podrá experimentar con diferentes sonidos sin perder su ecuación.

# 5. Generación de diferentes tipos de sonido

El motor debe contemplar distintas técnicas de síntesis.

## 5.1. Síntesis basada en muestras matemáticas

Utiliza los valores calculados por las ecuaciones para generar señales de audio.

Debe ser una de las técnicas centrales de MathSonic.

## 5.2. Síntesis de osciladores

Debe permitir generar ondas básicas:

- Senoidal.
- Cuadrada.
- Triangular.
- Diente de sierra.

Estas formas de onda pueden utilizarse como fuentes de sonido o como base para combinarse con las expresiones matemáticas.

## 5.3. Síntesis aditiva

Debe permitir combinar diferentes componentes sinusoidales.

Esto puede producir sonidos más complejos y ricos.

## 5.4. Modulación

Las expresiones matemáticas pueden controlar parámetros de otros osciladores.

Se contempla:

- Modulación de amplitud.
- Modulación de frecuencia.
- Modulación de fase.
- Modulación de filtros.

Estas técnicas deben permitir generar sonidos experimentales y musicales.

# 6. Sistema multipista

MathSonic debe evolucionar hacia un entorno multipista similar a una estación de trabajo de audio digital.

Sin embargo, cada pista debe seguir teniendo una identidad matemática.

Cada pista puede contener una ecuación distinta y una interpretación sonora independiente.

Ejemplo de composición:

Pista 1: Melodía principal.
Pista 2: Bajo.
Pista 3: Percusión.
Pista 4: Armonía.
Pista 5: Efectos.
Pista 6: Ambiente.

Cada pista debe disponer de:

- Nombre personalizable.
- Ecuación.
- Representación gráfica.
- Modo de interpretación.
- Volumen.
- Duración.
- Posición temporal.
- Repetición.
- Silencio.
- Solo.
- Paneo.
- Efectos individuales.

El usuario debe poder agregar, eliminar, duplicar, reorganizar y editar pistas.

# 7. Composición mediante ecuaciones

El sistema no debe depender exclusivamente de patrones musicales predeterminados.

Las ecuaciones deben ser las responsables de generar el comportamiento sonoro.

Por ejemplo:

Una función periódica puede utilizarse para crear un patrón repetitivo.

Una función exponencial puede generar una evolución progresiva del sonido.

Una función por tramos puede producir cambios bruscos o secuencias diferenciadas.

Una combinación de funciones puede controlar diferentes aspectos de una misma pista.

La aplicación debe permitir que el usuario experimente libremente.

# 8. Ritmo y duración

Cada pista debe poder controlar su duración y comportamiento temporal.

Se contemplan:

- Duración individual.
- Repetición de patrones.
- Intervalos entre repeticiones.
- Velocidad.
- Sincronización con otras pistas.
- Desplazamiento temporal.
- Inicio y final de una pista.

Debe existir un sistema de tempo global cuando el usuario quiera trabajar con una composición musical sincronizada.

También debe ser posible trabajar sin una estructura tradicional de compases.

MathSonic debe permitir tanto música organizada como experimentación sonora libre.

# 9. Efectos de audio

El motor debe permitir aplicar efectos a pistas individuales y a la mezcla general.

Efectos deseados:

## Reverberación

Simula la reflexión del sonido en diferentes espacios.

Debe permitir ajustar la intensidad y duración de la reverberación.

## Eco y delay

Permite repetir el sonido con intervalos configurables.

Debe permitir controlar:

- Tiempo de repetición.
- Cantidad de repeticiones.
- Retroalimentación.
- Mezcla entre señal original y procesada.

## Distorsión

Modifica la señal para generar sonidos más agresivos o experimentales.

Debe permitir controlar su intensidad.

## Filtros

Debe contemplar:

- Paso bajo.
- Paso alto.
- Paso de banda.
- Otros filtros que se incorporen posteriormente.

## Paneo estéreo

Permite distribuir el sonido entre los canales izquierdo y derecho.

## Movimiento espacial estéreo

Permite crear una sensación de movimiento del sonido dentro del campo estéreo.

Puede utilizar automatizaciones de paneo y otros efectos compatibles.

Debe aclararse que el denominado audio 8D es una ilusión de movimiento espacial estéreo y no una representación literal de un espacio tridimensional.

# 10. Automatización de parámetros

El usuario debe poder utilizar funciones matemáticas para controlar parámetros del sonido a lo largo del tiempo.

Por ejemplo:

- Volumen.
- Paneo.
- Frecuencia.
- Filtros.
- Intensidad de efectos.
- Modulación.

Esto permitiría que una ecuación controle la melodía mientras otra controla el volumen o el movimiento espacial.

La arquitectura debe permitir asignar una función matemática a diferentes parámetros sonoros.

Debe evitarse que una automatización provoque cambios abruptos no deseados o valores fuera de los rangos admitidos.

# 11. Mezclador

La aplicación debe incluir un sistema de mezcla.

Debe permitir:

- Ajustar el volumen de cada pista.
- Silenciar pistas.
- Escuchar una pista individual.
- Controlar el paneo.
- Ajustar efectos.
- Controlar el volumen general.
- Evitar saturación.
- Visualizar niveles de señal.

El mezclador debe trabajar con las pistas matemáticas de la composición.

# 12. Reproducción en tiempo real

El motor debe permitir escuchar los cambios realizados sin necesidad de reconstruir manualmente todo el proyecto.

Cuando el usuario modifica una ecuación o un parámetro, debe poder actualizar la reproducción.

Debe contemplar:

- Reproducción.
- Pausa.
- Detención.
- Reinicio.
- Reproducción desde una posición.
- Vista de progreso.
- Previsualización de cambios.

Debe priorizarse una reproducción fluida y una baja latencia.

Las operaciones matemáticas complejas no deben bloquear la interfaz.

# 13. Exportación de audio

La exportación debe permitir guardar las composiciones fuera de MathSonic.

Formato inicial prioritario:

WAV.

Formato posterior:

MP3, dependiendo de la tecnología de codificación utilizada.

La exportación debe conservar la mezcla final y permitir seleccionar parámetros como:

- Frecuencia de muestreo.
- Profundidad de bits cuando corresponda.
- Duración.
- Calidad.
- Canales mono o estéreo.

La exportación debe utilizar el mismo motor de interpretación que la reproducción para mantener la mayor consistencia posible.

# 14. Vídeo musical sincronizado

Como función futura, MathSonic debe poder generar vídeos MP4 que combinen:

- Música.
- Gráficas animadas.
- Ecuaciones.
- Cambios visuales sincronizados.
- Indicadores de reproducción.

El usuario debe poder compartir una composición mostrando cómo evoluciona matemáticamente mientras suena.

No debe anunciarse esta función como disponible hasta que se implemente.

# 15. Reproducibilidad del audio

Cada proyecto debe conservar los parámetros necesarios para reconstruir su sonido.

Entre ellos:

- Expresiones matemáticas.
- Modo de interpretación.
- Parámetros de cada pista.
- Tempo.
- Duración.
- Frecuencia de muestreo.
- Efectos.
- Configuración de mezcla.
- Versión del motor de audio.

La misma configuración debe generar resultados reproducibles dentro de las tolerancias técnicas previstas.

# 16. Arquitectura recomendada

El motor musical debe organizarse en componentes independientes:

1. Audio Engine: administra la generación y reproducción.
2. Math Audio Interpreter: convierte resultados matemáticos en parámetros sonoros.
3. Waveform Generator: genera señales de audio.
4. Oscillator Engine: administra osciladores.
5. Track Manager: administra pistas.
6. Mixer: combina señales.
7. Effects Processor: procesa efectos.
8. Automation Engine: controla parámetros mediante funciones.
9. Playback Controller: administra reproducción y posición temporal.
10. Export Engine: genera archivos de audio.

La arquitectura debe permitir ampliar cada componente sin reconstruir todo el sistema.

# 17. Pruebas obligatorias

El motor debe probarse con:

- Una función seno como forma de onda.
- Una función seno en modo melódico.
- Una función exponencial.
- Una función por tramos.
- Una función periódica.
- Una función con discontinuidades.
- Dos pistas simultáneas.
- Varias pistas con diferentes duraciones.
- Una pista en loop.
- Silenciar y reactivar pistas.
- Aplicar reverberación.
- Aplicar eco.
- Modificar parámetros durante la reproducción.
- Exportar una composición WAV.
- Reproducir un proyecto guardado.

También debe comprobarse que las pistas no produzcan saturación inesperada y que la interfaz continúe respondiendo durante la reproducción.

# 18. Criterio de finalización

El motor musical no debe considerarse terminado por el simple hecho de producir sonidos.

Debe permitir interpretar expresiones matemáticas, generar audio, combinar pistas, procesar señales, reproducir composiciones y guardar su configuración.

Su desarrollo debe conservar la identidad de MathSonic: crear música mediante matemáticas.

**Fin del documento 03.**