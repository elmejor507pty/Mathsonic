# MATHSONIC
## Documento 05 — Arquitectura técnica, desarrollo y pruebas

**Proyecto:** MathSonic  
**Estudio:** Axor Studio  
**Área:** Arquitectura del software, tecnologías, almacenamiento, calidad y desarrollo.

---

# 1. Objetivo técnico

Construir MathSonic como una aplicación real, modular, mantenible y ampliable.

La arquitectura debe permitir desarrollar por separado el motor matemático, el motor de audio, la interfaz gráfica, la biblioteca y el sistema de proyectos.

No se debe construir todo en un único archivo ni concentrar toda la lógica en un solo componente.

La prioridad es obtener una primera versión funcional y estable, que pueda evolucionar sin tener que reconstruirse desde cero.

# 2. Plataforma y tecnologías

La primera versión debe priorizar la computadora de escritorio.

La arquitectura debe permitir que posteriormente se adapte a dispositivos móviles.

Se recomienda evaluar estas tecnologías:

- **TypeScript:** lenguaje principal para la lógica de la aplicación.
- **React:** construcción de la interfaz.
- **Vite:** entorno de desarrollo y compilación.
- **Canvas o SVG:** representación de gráficas e interacción con ellas.
- **Web Audio API:** generación y procesamiento de audio cuando la plataforma lo permita.
- **IndexedDB:** almacenamiento local de proyectos y datos.
- **Vitest:** pruebas automatizadas.
- **Playwright:** pruebas de interacción de la aplicación.

Para convertir la aplicación en un programa instalable de escritorio, evaluar Tauri o Electron.

La IA desarrolladora debe comparar las alternativas y seleccionar la que mejor se adapte al entorno disponible, al rendimiento y a las necesidades de MathSonic.

No debe introducir tecnologías innecesarias ni dependencias sin justificar su utilidad.

La elección tecnológica debe quedar documentada.

# 3. Arquitectura modular

El proyecto debe dividirse en módulos independientes.

Estructura conceptual recomendada:

```text
MathSonic/
│
├── src/
│   ├── app/
│   │   ├── navigation/
│   │   └── settings/
│   │
│   ├── components/
│   │   ├── graph/
│   │   ├── equation-editor/
│   │   ├── audio-controls/
│   │   └── common/
│   │
│   ├── math-engine/
│   │   ├── lexer/
│   │   ├── parser/
│   │   ├── ast/
│   │   ├── evaluator/
│   │   ├── validator/
│   │   ├── graph-generator/
│   │   ├── curve-analysis/
│   │   └── curve-fitting/
│   │
│   ├── audio-engine/
│   │   ├── audio-interpreter/
│   │   ├── oscillators/
│   │   ├── synthesis/
│   │   ├── tracks/
│   │   ├── mixer/
│   │   ├── effects/
│   │   ├── automation/
│   │   └── export/
│   │
│   ├── project-manager/
│   │   ├── models/
│   │   ├── serialization/
│   │   ├── import/
│   │   ├── export/
│   │   └── validation/
│   │
│   ├── library/
│   │
│   └── utils/
│
├── tests/
│   ├── math/
│   ├── audio/
│   ├── projects/
│   └── interface/
│
├── docs/
│
├── public/
│
├── package.json
├── README.md
└── CHANGELOG.md
```

Esta estructura es una referencia inicial. Puede adaptarse según las tecnologías elegidas, pero deben conservarse las responsabilidades separadas.

# 4. Comunicación entre módulos

Los módulos deben comunicarse mediante interfaces claramente definidas.

Ejemplo de flujo:

1. El usuario escribe una ecuación.
2. El editor envía la expresión al motor matemático.
3. El intérprete valida y analiza la expresión.
4. El graficador genera los puntos de la curva.
5. La interfaz presenta la gráfica.
6. El motor musical recibe la expresión y sus parámetros de interpretación.
7. Se genera el audio.
8. El administrador de proyectos conserva la información necesaria para recuperar la creación.

El motor de audio no debe depender directamente de los componentes visuales.

El motor matemático tampoco debe depender de la interfaz gráfica.

Esto permitirá sustituir o mejorar componentes sin afectar innecesariamente el resto de la aplicación.

# 5. Modelo de datos

MathSonic debe diferenciar entre una expresión matemática, una pista y una composición.

## Expresión matemática

Debe almacenar:

- Identificador.
- Texto original.
- Representación interna.
- Tipo de representación.
- Variable independiente.
- Parámetros.
- Dominio.
- Estado de validación.
- Información de aproximación, si corresponde.

## Pista musical

Debe almacenar:

- Identificador.
- Nombre.
- Expresión matemática asociada.
- Representación gráfica.
- Modo de interpretación.
- Duración.
- Volumen.
- Paneo.
- Posición temporal.
- Repetición.
- Efectos.
- Automatizaciones.

## Composición

Debe almacenar:

- Identificador.
- Nombre.
- Fecha de creación.
- Fecha de modificación.
- Lista de pistas.
- Tempo, cuando se utilice.
- Duración total.
- Configuración de mezcla.
- Parámetros generales.
- Versión del formato del proyecto.
- Versión del motor matemático y musical.

Los datos deben poder serializarse en un formato estructurado, preferiblemente JSON durante las primeras etapas.

# 6. Formato de proyecto

MathSonic debe disponer de un formato propio para guardar composiciones.

El formato debe incluir una versión de esquema.

Ejemplo conceptual:

```json
{
  "format": "MATHSONIC_PROJECT",
  "schemaVersion": 1,
  "project": {
    "name": "Mi primera composición",
    "tracks": [],
    "settings": {}
  },
  "engine": {
    "mathVersion": "1.0.0",
    "audioVersion": "1.0.0"
  }
}
```

Este ejemplo es ilustrativo y no representa una composición funcional completa.

El sistema debe validar los archivos antes de importarlos.

Debe detectar archivos dañados, versiones incompatibles y datos inválidos.

Debe permitir migrar proyectos antiguos cuando evolucione el formato.

# 7. Almacenamiento y seguridad de datos

La biblioteca inicial puede funcionar localmente, sin exigir una cuenta ni conexión a Internet.

Se recomienda IndexedDB para almacenar proyectos de mayor tamaño y una estructura organizada.

Debe contemplarse:

- Guardado manual.
- Guardado automático.
- Recuperación de proyectos.
- Copias de seguridad exportables.
- Validación de archivos importados.
- Confirmación antes de eliminar.
- Protección contra sobrescrituras accidentales.

No se deben enviar ecuaciones, composiciones ni archivos personales a servidores externos sin que exista una función explícita y el consentimiento del usuario.

# 8. Rendimiento

MathSonic puede realizar operaciones matemáticas y de audio intensivas.

La interfaz debe permanecer receptiva.

Se recomienda evaluar:

- Web Workers para cálculos matemáticos pesados.
- AudioWorklet para procesamiento de audio en tiempo real.
- Renderizado eficiente de gráficas.
- Caché de resultados.
- Evaluación por bloques.
- Cancelación de cálculos innecesarios.
- Gestión eficiente de memoria.

La reproducción de audio no debe depender de animaciones visuales.

Si la gráfica se actualiza lentamente, el audio debe continuar funcionando correctamente.

# 9. Gestión de errores

Todos los módulos deben manejar errores de manera controlada.

Ejemplos:

- Ecuación inválida.
- Función desconocida.
- Dominio matemático inválido.
- Archivo incompatible.
- Fallo de almacenamiento.
- Dispositivo de audio no disponible.
- Exportación interrumpida.
- Error durante la reproducción.

Los mensajes deben explicar el problema con un lenguaje comprensible.

La aplicación no debe cerrarse inesperadamente por un error matemático o una importación incorrecta.

# 10. Pruebas automatizadas

Cada módulo debe disponer de pruebas.

## Pruebas matemáticas

Comprobar:

- Operaciones básicas.
- Precedencia.
- Paréntesis.
- Funciones.
- Constantes.
- Potencias.
- Dominios.
- Discontinuidades.
- Funciones por tramos.
- Funciones paramétricas.
- Funciones implícitas.
- Expresiones inválidas.

## Pruebas de gráficas

Comprobar:

- Conversión de coordenadas.
- Escalas.
- Zoom.
- Dibujo libre.
- Interpolación.
- Representaciones aproximadas.
- Segmentos separados.
- Sincronización con las ecuaciones.

## Pruebas de audio

Comprobar:

- Generación de señales.
- Frecuencias.
- Amplitudes.
- Modos de interpretación.
- Varias pistas.
- Mezcla.
- Efectos.
- Reproducción.
- Exportación.

## Pruebas de proyectos

Comprobar:

- Guardar.
- Abrir.
- Duplicar.
- Renombrar.
- Eliminar.
- Importar.
- Exportar.
- Recuperar proyectos.
- Compatibilidad de versiones.

## Pruebas de interfaz

Comprobar que los controles visibles realizan sus funciones y que la aplicación se adapta a diferentes tamaños de pantalla.

# 11. Desarrollo por etapas

La IA desarrolladora debe trabajar mediante entregas pequeñas y verificables.

## Etapa 1 — Base funcional

- Crear la estructura del proyecto.
- Preparar la interfaz.
- Implementar el plano cartesiano.
- Implementar el editor de ecuaciones.
- Crear un intérprete matemático inicial.
- Mostrar gráficas.
- Permitir dibujo libre.
- Generar audio básico.
- Guardar creaciones localmente.

## Etapa 2 — Motor matemático ampliado

- Mejorar el parser.
- Incorporar funciones por tramos.
- Manejar discontinuidades.
- Ampliar el reconocimiento de curvas.
- Implementar aproximaciones.
- Mejorar la edición bidireccional.

## Etapa 3 — Composición

- Incorporar pistas.
- Crear el mezclador.
- Implementar automatizaciones.
- Añadir efectos.
- Sincronizar pistas.

## Etapa 4 — Proyecto y exportación

- Consolidar la biblioteca.
- Implementar el formato de proyecto.
- Exportar WAV.
- Incorporar importación y validación.
- Mejorar recuperación de datos.

## Etapa 5 — Expansión

- MP3.
- Vídeo MP4.
- Mejoras de rendimiento.
- Adaptación móvil.
- Ampliación del motor matemático y musical.

# 12. Reglas de trabajo para la IA desarrolladora

La IA debe:

1. Revisar los documentos completos antes de programar.
2. Inspeccionar el entorno y las herramientas disponibles.
3. Explicar la arquitectura elegida.
4. Crear una estructura de proyecto organizada.
5. Implementar funciones reales.
6. Ejecutar pruebas después de cada etapa.
7. Corregir errores antes de avanzar.
8. Mantener documentación actualizada.
9. Conservar las expresiones matemáticas originales.
10. Evitar dependencias innecesarias.
11. No eliminar trabajo funcional sin autorización.
12. No afirmar que una función está terminada sin probarla.
13. Mantener un registro de lo implementado y lo pendiente.

La IA debe entregar archivos completos y ejecutables, no únicamente fragmentos de código o explicaciones.

# 13. Entregables técnicos

El desarrollo debe producir:

- Código fuente completo.
- Estructura de carpetas.
- Archivos de configuración.
- Instrucciones de instalación.
- Instrucciones de ejecución.
- Pruebas automatizadas.
- Documentación técnica.
- Registro de cambios.
- Versión ejecutable o instalable cuando la plataforma lo permita.

El usuario no es programador. Por eso, las instrucciones de instalación y ejecución deben ser claras y detalladas.

# 14. Criterio de finalización

La arquitectura se considera satisfactoria cuando permite desarrollar y probar los módulos independientemente, guardar y recuperar proyectos, manejar errores y ampliar las capacidades matemáticas y musicales sin reconstruir toda la aplicación.

La prioridad no es acumular funciones rápidamente, sino construir una base sólida que permita alcanzar la visión completa de MathSonic.

**Fin del documento 05.**