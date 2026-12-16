# MATHSONIC
## Documento maestro de visión, objetivos y requisitos del proyecto

**Proyecto:** MathSonic  
**Estudio creador:** Axor Studio  
**Tipo de producto:** Aplicación de composición musical basada en matemáticas.  
**Plataforma inicial:** Computadora, con una arquitectura preparada para adaptarse posteriormente a dispositivos móviles.  
**Idioma inicial:** Español. La arquitectura debe permitir incorporar otros idiomas.

---

# 1. ¿Qué es MathSonic?

MathSonic es una aplicación que permite crear música utilizando matemáticas.

Su concepto central consiste en convertir ecuaciones, funciones, gráficas y curvas matemáticas en sonido.

El usuario no necesita saber tocar un instrumento musical tradicional. Puede crear música dibujando una curva en un plano cartesiano o escribiendo una ecuación matemática.

La aplicación interpreta esa información y la transforma en sonido.

MathSonic debe combinar tres elementos fundamentales:

1. Matemáticas: ecuaciones, funciones, curvas, coordenadas y operaciones.
2. Visualización: gráficas editables que representan las expresiones matemáticas.
3. Música: generación, reproducción, edición y composición de sonido.

El propósito no es simplemente reproducir sonidos de diferentes formas de onda. Se busca crear un entorno de composición musical en el que las matemáticas sean el medio principal de creación.

# 2. Filosofía del proyecto

MathSonic debe ofrecer libertad creativa.

No debe limitar al usuario a una pequeña colección de ecuaciones predefinidas.

El usuario puede experimentar con expresiones sencillas, complejas, periódicas, discontinuas, exponenciales, trigonométricas, polinómicas, paramétricas, implícitas y otras representaciones matemáticas que se incorporen al motor.

La aplicación debe intentar interpretar las expresiones y las curvas con honestidad.

Si puede encontrar una representación matemática adecuada, debe mostrarla.

Si solamente puede conseguir una aproximación, debe indicarlo.

Si no puede interpretar una expresión o encontrar una representación válida, debe comunicar el problema sin inventar una solución.

MathSonic no debe juzgar si una composición suena bien o mal. La creatividad pertenece al usuario. Una combinación de sonidos extraña, desagradable o experimental también puede ser una creación válida.

# 3. Las dos formas principales de crear música

Ambas formas deben tener la misma importancia dentro de la aplicación.

## 3.1. Crear dibujando una gráfica

Al entrar en esta modalidad, el usuario debe encontrar un plano cartesiano limpio y vacío.

No debe aparecer una ecuación predeterminada.

El usuario puede dibujar libremente utilizando:

- Ratón.
- Pantalla táctil.
- Lápiz digital o stylus, cuando el dispositivo lo permita.

Después de dibujar, MathSonic debe:

1. Capturar las coordenadas de la curva.
2. Analizar su forma.
3. Intentar encontrar una representación matemática adecuada.
4. Mostrar la expresión encontrada.
5. Mostrar si se trata de una representación exacta, aproximada o numérica.
6. Permitir escuchar el resultado.
7. Permitir modificar la gráfica y la representación.
8. Permitir guardar la creación con el nombre que el usuario elija.

No se debe obligar al usuario a dibujar solamente ondas conocidas.

La intención es permitir curvas libres y experimentales.

### Representación matemática de dibujos

Es importante entender que no todas las curvas dibujadas tienen una única ecuación original recuperable.

Por eso, MathSonic debe contemplar diferentes posibilidades:

- Reconocimiento de funciones conocidas.
- Ajuste de curvas mediante modelos matemáticos.
- Aproximaciones polinómicas.
- Representaciones por tramos.
- Interpolación numérica.
- Curvas paramétricas.
- Otras representaciones que se incorporen posteriormente.

Si el sistema únicamente consigue conservar los puntos mediante interpolación, debe identificar el resultado como una representación numérica. No debe afirmar que descubrió la ecuación original.

## 3.2. Crear escribiendo una ecuación

El usuario debe poder escribir, pegar o importar una expresión matemática.

MathSonic debe analizarla y generar su gráfica cuando la expresión sea válida y compatible con las capacidades del motor.

Debe aceptar progresivamente expresiones como:

- Funciones trigonométricas.
- Funciones exponenciales y logarítmicas.
- Funciones polinómicas.
- Raíces y potencias.
- Funciones periódicas.
- Funciones por tramos.
- Expresiones con condiciones y desigualdades.
- Funciones paramétricas.
- Funciones implícitas.

No se debe afirmar que todas estas clases están implementadas hasta que se hayan desarrollado y probado.

Cuando una expresión no sea compatible, MathSonic debe informar qué parte no puede interpretar.

No debe modificar silenciosamente la ecuación para hacerla funcionar.

# 4. Sincronización entre ecuación y gráfica

Esta característica es fundamental.

La gráfica y la ecuación no deben funcionar como dos elementos independientes.

Deben mantenerse sincronizadas.

### Cuando se modifica la ecuación

- La gráfica debe actualizarse.
- La representación visual debe reflejar los cambios.
- El sonido debe poder reproducirse con la nueva expresión.

### Cuando se modifica la gráfica

- La aplicación debe actualizar la representación matemática cuando sea posible.
- Si la modificación exige una función por tramos o una aproximación, debe utilizarla e identificarla correctamente.
- Si no existe una representación compatible, debe explicar la limitación.

El usuario debe poder trabajar desde cualquiera de las dos representaciones.

# 5. Sistema de composición musical

MathSonic debe evolucionar hacia un sistema de composición con múltiples pistas independientes, similar en organización a una estación de trabajo de audio digital (DAW).

Sin embargo, su funcionamiento debe seguir siendo matemático.

Cada pista puede contener su propia ecuación, función o representación.

Ejemplos de pistas:

- Melodía principal.
- Bajo.
- Percusión.
- Armonía.
- Efectos.
- Texturas ambientales.
- Sonidos experimentales.

Cada pista debe poder configurarse independientemente.

Entre sus controles se contemplan:

- Volumen.
- Duración.
- Repetición o loop.
- Silencio o mute.
- Solo.
- Ritmo.
- Interpretación matemática.
- Efectos.
- Posición dentro de la composición.

La composición debe permitir combinar distintas ecuaciones para generar una pieza musical.

No se busca convertir MathSonic en un piano roll convencional. La identidad del producto debe seguir siendo la creación musical mediante expresiones matemáticas.

# 6. Interpretación musical de las matemáticas

Una misma expresión puede producir resultados diferentes dependiendo de cómo se interprete.

Como mínimo, el sistema debe contemplar dos modos principales:

### Modo de forma de onda

La función matemática controla la amplitud de una señal de audio.

Los valores de la función se convierten en variaciones de amplitud.

### Modo melódico

La función matemática controla la altura musical, frecuencia o tono.

Los valores de la función se convierten en variaciones de frecuencia siguiendo una escala y un rango configurables.

El motor debe permitir ajustar parámetros de interpretación para que el usuario experimente con diferentes resultados.

La ecuación no debe estar limitada a una única interpretación sonora.

# 7. Efectos y procesamiento de audio

La aplicación debe incorporar progresivamente efectos como:

- Reverberación.
- Eco.
- Distorsión.
- Filtros.
- Modulación.
- Paneo estéreo.
- Movimiento espacial estéreo.
- Otros efectos de audio.

El usuario debe poder combinar los efectos.

La espacialización estéreo, a veces llamada informalmente audio 8D, debe tratarse como un efecto de movimiento y percepción espacial del sonido, no como una garantía de audio tridimensional real.

Los efectos deben poder aplicarse a pistas individuales y, cuando corresponda, a la mezcla general.

# 8. Biblioteca personal

MathSonic debe incluir una biblioteca para organizar las creaciones del usuario.

El usuario debe poder:

- Guardar una ecuación.
- Guardar una gráfica.
- Guardar una composición musical completa.
- Asignar cualquier nombre.
- Abrir una creación.
- Editarla.
- Duplicarla.
- Renombrarla.
- Eliminarla.
- Importarla.
- Exportarla.

La aplicación debe diferenciar entre guardar una expresión matemática y guardar una composición completa.

Una composición debe conservar sus pistas, fórmulas, parámetros de sonido, duración, efectos y configuración.

# 9. Importación y exportación

MathSonic debe permitir compartir creaciones matemáticas.

Se contemplan:

- Copiar y pegar ecuaciones.
- Importar archivos de texto.
- Exportar expresiones.
- Guardar proyectos en un formato propio.
- Importar proyectos previamente guardados.

Para el audio:

- WAV como formato inicial prioritario.
- MP3 como formato posterior, dependiendo de la tecnología de codificación disponible.

También se contempla exportar un vídeo MP4 que muestre la gráfica y la ecuación animadas mientras suena la composición.

La exportación de vídeo es una meta futura y no debe anunciarse como funcional hasta que esté implementada.

# 10. Tutorial interactivo

MathSonic debe incluir un tutorial que explique la relación entre matemáticas, gráficas y sonido.

Debe enseñar mediante ejemplos prácticos y audibles.

El usuario debe poder modificar una ecuación y escuchar cómo cambia el resultado.

El tutorial debe ser comprensible para personas que no tienen conocimientos avanzados de matemáticas o música.

# 11. Reproducibilidad de los proyectos

Una creación guardada debe poder reproducirse de forma consistente.

Para conseguirlo, el proyecto debe conservar información como:

- Expresiones originales.
- Representaciones matemáticas utilizadas.
- Parámetros de interpretación.
- Configuración de pistas.
- Duración.
- Frecuencia de muestreo.
- Efectos.
- Versión del motor de audio.
- Versión del formato del proyecto.

La misma composición, con la misma versión del motor y los mismos parámetros, debe producir un resultado reproducible dentro de las tolerancias técnicas del sistema.

# 12. Diseño de la experiencia de usuario

La interfaz debe ser moderna, clara, intuitiva y visualmente atractiva.

Debe tener una identidad tecnológica relacionada con las matemáticas y la música.

No debe resultar complicada para principiantes.

Las dos opciones principales de creación deben estar claramente visibles:

1. Dibujar una gráfica.
2. Escribir una ecuación.

También debe existir acceso sencillo a:

- Biblioteca.
- Composición multipista.
- Reproducción.
- Controles de sonido.
- Importación y exportación.
- Tutorial.

La interfaz debe adaptarse a diferentes tamaños de pantalla.

# 13. Desarrollo progresivo

MathSonic es un proyecto ambicioso. Debe construirse por etapas, evitando implementar demasiadas funciones sin probarlas.

Primera etapa:
- Interfaz inicial.
- Plano cartesiano.
- Dibujo libre.
- Introducción de ecuaciones.
- Intérprete matemático inicial.
- Visualización de gráficas.
- Generación básica de audio.
- Guardado local.

Segunda etapa:
- Mayor compatibilidad matemática.
- Funciones por tramos.
- Mejor reconocimiento de curvas.
- Edición bidireccional.
- Biblioteca avanzada.
- Importación y exportación de proyectos.

Tercera etapa:
- Motor multipista.
- Mezcla de composiciones.
- Efectos de audio.
- Controles musicales avanzados.

Cuarta etapa:
- Exportación de audio avanzada.
- Vídeo sincronizado.
- Mejoras de rendimiento.
- Adaptación móvil.
- Ampliación del motor matemático.

Estas etapas son una estrategia de desarrollo, no una limitación de la visión final.

# 14. Principios que no deben romperse

1. Las matemáticas son el centro de MathSonic.
2. Dibujar y escribir ecuaciones deben ser dos formas igualmente importantes de crear.
3. No limitar la creatividad a una lista pequeña de fórmulas.
4. No inventar ecuaciones ni afirmar que una aproximación es exacta.
5. Mantener sincronizadas las representaciones matemática y gráfica.
6. Permitir que el usuario decida si le gusta el sonido.
7. Mantener la edición musical basada en ecuaciones.
8. Conservar las expresiones originales del usuario.
9. No anunciar funciones que todavía no funcionan.
10. Construir y probar el proyecto por etapas.
11. Mantener una arquitectura que permita incorporar nuevas capacidades.
12. El usuario es quien toma las decisiones creativas del producto.

# 15. Resultado esperado

El resultado final debe ser una aplicación funcional llamada MathSonic, desarrollada bajo la identidad de Axor Studio.

Debe permitir que una persona transforme sus ideas matemáticas en composiciones sonoras, experimente con curvas y ecuaciones, organice sus creaciones y comparta su música.

MathSonic no debe ser simplemente un generador de tonos con gráficas.

Debe convertirse en un entorno de creación musical cuyo lenguaje principal sean las matemáticas.

**Fin del documento maestro.**