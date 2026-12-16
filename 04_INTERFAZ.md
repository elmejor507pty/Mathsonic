# MATHSONIC
## Documento 04 — Diseño de interfaz y experiencia de usuario

**Proyecto:** MathSonic  
**Estudio:** Axor Studio  
**Área:** Diseño visual, navegación, pantallas e interacción.

---

# 1. Objetivo del diseño

MathSonic debe tener una interfaz moderna, intuitiva, atractiva y profesional.

Su apariencia debe comunicar la unión entre matemáticas, tecnología y música.

No debe parecer una calculadora convencional ni un programa de edición musical tradicional.

Debe transmitir la sensación de estar trabajando en un laboratorio creativo donde las matemáticas se transforman en sonido.

La interfaz debe ser fácil de comprender incluso para personas que nunca han utilizado programas de producción musical.

# 2. Identidad visual

La identidad visual debe tener una estética tecnológica y futurista, pero sin sacrificar la legibilidad.

Se recomienda:

- Tema oscuro como apariencia inicial.
- Fondos oscuros.
- Contrastes claros.
- Acentos de color para identificar herramientas.
- Gráficas con colores diferenciados.
- Animaciones sutiles.
- Iconografía moderna.
- Tipografía legible.

La aplicación debe evitar una sobrecarga de elementos visuales.

El diseño debe tener personalidad, pero las herramientas deben ser fáciles de encontrar.

Los colores definitivos pueden establecerse durante el desarrollo visual.

# 3. Estructura principal

La aplicación debe contar con una navegación principal que permita acceder a sus áreas fundamentales.

Se contemplan estas secciones:

1. Inicio.
2. Laboratorio matemático.
3. Composición musical.
4. Biblioteca.
5. Tutorial.
6. Configuración.

La navegación debe ser consistente.

El usuario debe poder cambiar de sección sin perder accidentalmente su trabajo actual.

Debe existir un mecanismo para advertir sobre cambios sin guardar.

# 4. Pantalla de inicio

La pantalla de inicio debe presentar MathSonic y facilitar el comienzo de una nueva creación.

Debe incluir:

- Nombre y logotipo de MathSonic.
- Botón para crear dibujando.
- Botón para crear mediante una ecuación.
- Acceso a proyectos recientes.
- Acceso a la biblioteca.
- Acceso al tutorial.
- Acceso a configuración.

Las dos formas principales de creación deben destacar visualmente.

El usuario no debe tener que navegar por varios menús para comenzar.

# 5. Laboratorio matemático

El laboratorio es una de las pantallas centrales de MathSonic.

Debe permitir trabajar con ecuaciones y gráficas.

Su organización debe incluir:

## 5.1. Área de gráfica

Debe ocupar una parte importante de la pantalla.

Debe mostrar:

- Plano cartesiano.
- Ejes.
- Cuadrícula configurable.
- Escalas.
- Curva matemática.
- Herramientas de zoom y desplazamiento.

Debe permitir cambiar entre dibujar libremente y visualizar una expresión matemática.

## 5.2. Editor de ecuaciones

Debe permitir:

- Escribir fórmulas.
- Pegar expresiones.
- Editar expresiones existentes.
- Validar la sintaxis.
- Mostrar errores.
- Consultar información sobre funciones disponibles.

Debe tener un espacio suficientemente amplio para expresiones complejas.

## 5.3. Herramientas de dibujo

Debe incluir:

- Lápiz.
- Borrador.
- Selección.
- Edición de puntos.
- Deshacer.
- Rehacer.
- Limpiar gráfica.
- Ajustar escala.

La aplicación debe admitir ratón, pantalla táctil y stylus cuando estén disponibles.

## 5.4. Panel de interpretación

Debe informar qué representación matemática está utilizando la gráfica.

Ejemplos:

- Función explícita.
- Función por tramos.
- Representación paramétrica.
- Aproximación polinómica.
- Interpolación numérica.

Debe indicar si la representación es exacta o aproximada cuando corresponda.

# 6. Pantalla de composición musical

Esta pantalla debe ser el entorno principal para combinar diferentes expresiones matemáticas y producir música.

Debe inspirarse en la organización de una estación de trabajo de audio digital, sin abandonar el concepto matemático de MathSonic.

Debe contemplar:

## 6.1. Área de pistas

Cada pista debe tener su propia fila o sección.

Debe mostrar:

- Nombre.
- Ecuación asociada.
- Gráfica o vista previa.
- Volumen.
- Estado de reproducción.
- Silencio.
- Solo.
- Duración.
- Efectos.

Debe permitir agregar, eliminar, duplicar y reorganizar pistas.

## 6.2. Editor de pista

Al seleccionar una pista, el usuario debe poder modificar:

- Su ecuación.
- Su gráfica.
- Su interpretación sonora.
- Sus parámetros.
- Sus efectos.
- Su duración.
- Su comportamiento temporal.

La edición de una pista no debe modificar accidentalmente las demás.

## 6.3. Controles generales

Debe incluir:

- Reproducir.
- Pausar.
- Detener.
- Reiniciar.
- Posición de reproducción.
- Tempo global cuando corresponda.
- Volumen general.
- Indicadores de nivel.

## 6.4. Mezclador

Debe permitir controlar el sonido de las pistas de manera independiente.

Debe ofrecer controles de volumen, paneo y efectos.

# 7. Biblioteca personal

La biblioteca debe organizar las creaciones del usuario.

Debe presentar los proyectos de forma clara.

Cada elemento puede mostrar:

- Nombre.
- Fecha de creación o modificación.
- Tipo de proyecto.
- Número de pistas, cuando corresponda.
- Vista previa de la gráfica.
- Duración musical, cuando corresponda.

Debe ofrecer acciones para:

- Abrir.
- Editar.
- Reproducir.
- Duplicar.
- Renombrar.
- Eliminar.
- Exportar.

Debe permitir diferenciar las creaciones matemáticas individuales de las composiciones completas.

# 8. Importación y exportación

Debe existir una sección o conjunto de controles para gestionar archivos.

Debe permitir importar:

- Ecuaciones mediante texto.
- Archivos de proyectos compatibles.
- Creaciones previamente exportadas.

Debe permitir exportar:

- Expresiones matemáticas.
- Proyectos.
- Composiciones de audio.

Las opciones que todavía no estén implementadas deben mostrarse como futuras o permanecer ocultas.

No deben aparentar estar disponibles si no funcionan.

# 9. Tutorial interactivo

El tutorial debe enseñar a utilizar MathSonic mediante ejemplos prácticos.

Debe incluir:

- Introducción al plano cartesiano.
- Cómo dibujar una curva.
- Cómo escribir una ecuación.
- Cómo interpretar una gráfica.
- Cómo convertir una expresión en sonido.
- Cómo crear varias pistas.
- Cómo guardar y compartir creaciones.

Debe permitir escuchar ejemplos y observar cómo cambia el sonido al modificar los parámetros.

El lenguaje debe ser sencillo y evitar explicaciones innecesariamente técnicas.

# 10. Configuración

Debe incluir opciones para personalizar la aplicación.

Entre ellas:

- Idioma.
- Tema visual.
- Dispositivo de salida de audio.
- Frecuencia de muestreo.
- Calidad de exportación.
- Preferencias de reproducción.
- Controles de accesibilidad.
- Configuración de entrada para dibujo.

Los ajustes avanzados deben estar organizados de manera que no confundan a los principiantes.

# 11. Diseño adaptable

MathSonic debe prepararse para funcionar en diferentes tamaños de pantalla.

En computadora:

- Aprovechar el espacio horizontal.
- Mantener accesibles las herramientas.
- Permitir visualizar varias pistas.
- Ofrecer espacio suficiente para las gráficas.

En dispositivos táctiles:

- Adaptar los controles al uso con dedos.
- Evitar botones demasiado pequeños.
- Permitir dibujar directamente.
- Reorganizar paneles para pantallas estrechas.

La experiencia móvil puede desarrollarse después de consolidar la versión inicial de escritorio.

# 12. Accesibilidad y facilidad de uso

La interfaz debe considerar:

- Contraste adecuado.
- Tamaño de texto legible.
- Controles claramente identificados.
- Mensajes de error comprensibles.
- Ayudas contextuales.
- Atajos de teclado cuando corresponda.
- Compatibilidad con diferentes dispositivos de entrada.

No se debe depender exclusivamente del color para comunicar estados.

# 13. Animaciones y visualización

MathSonic puede utilizar animaciones para reforzar la relación entre matemáticas y música.

Ejemplos:

- Curvas que se dibujan durante la reproducción.
- Puntos que avanzan sobre una función.
- Indicadores de frecuencia.
- Visualización de amplitud.
- Animaciones sincronizadas con las pistas.
- Indicadores de cambios matemáticos.

Las animaciones deben ser configurables y no afectar el rendimiento del motor de audio.

# 14. Organización del trabajo

La aplicación debe evitar que el usuario pierda sus creaciones.

Debe contemplar:

- Guardado manual.
- Guardado automático cuando sea apropiado.
- Indicador de cambios pendientes.
- Recuperación de sesiones cuando sea posible.
- Confirmación antes de eliminar proyectos.
- Advertencias antes de abandonar cambios sin guardar.

# 15. Requisitos de calidad visual

La IA desarrolladora debe evitar:

- Interfaces genéricas sin identidad.
- Pantallas sobrecargadas.
- Textos diminutos.
- Botones sin función.
- Herramientas que parezcan funcionales pero no lo sean.
- Paneles que no se adapten al tamaño de pantalla.
- Elementos visuales que bloqueen la interacción.

Cada control visible debe tener una función real o estar claramente identificado como una función futura.

# 16. Criterio de finalización

La interfaz debe permitir que una persona pueda iniciar MathSonic, dibujar una curva o introducir una ecuación, escuchar su interpretación musical, organizar una composición y guardar su trabajo.

El diseño debe ser consistente, adaptable y suficientemente claro para principiantes.

MathSonic debe sentirse como una aplicación completa y no como una colección de demostraciones independientes.

**Fin del documento 04.**