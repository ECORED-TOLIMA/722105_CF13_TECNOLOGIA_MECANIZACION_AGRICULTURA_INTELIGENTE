<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  </template>
<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'
export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Microcontroladores y sensores',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> evaluar los conocimientos sobre la ejecución, evaluación y mejora de las labores de preparación de suelos agrícolas, teniendo en cuenta las condiciones del terreno, el manejo de maquinaria e implementos, la seguridad en las operaciones y la optimización de los recursos.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO.',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es el propósito principal de las labores de prelabranza?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Realizar la cosecha de los productos agrícolas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Aplicar fertilizantes durante el desarrollo del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Preparar las condiciones del terreno antes de las labores principales de labranza.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Controlar exclusivamente las plagas del cultivo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            '¿Qué se busca con el manejo adecuado de los residuos vegetales?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Aprovecharlos, incorporarlos o disponerlos adecuadamente según las condiciones del terreno.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Retirarlos siempre mediante quema.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Acumularlos en los canales de drenaje.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Evitar cualquier tipo de aprovechamiento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto: '¿Qué representa la capacidad de campo del suelo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La cantidad máxima de agua que puede recibir un suelo antes de inundarse.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El contenido de agua que permanece en el suelo después de que el exceso de agua gravitacional ha drenado.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'El nivel de humedad en el que las plantas ya no pueden recuperarse.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La condición en la que el suelo pierde completamente su humedad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            '¿Cuál es una consecuencia de realizar labores de labranza cuando el suelo presenta exceso de humedad?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mayor facilidad para la aireación del suelo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Disminución automática del consumo de combustible.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Mejor distribución de los residuos vegetales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Compactación y deterioro de la estructura del suelo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            '¿Cuál es la principal función de la nivelación de terrenos agrícolas?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Adecuar la superficie del terreno para favorecer la distribución del agua y las labores agrícolas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Incrementar la cantidad de residuos vegetales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Sustituir todas las labores de preparación del suelo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Aumentar la pendiente del terreno sin criterios técnicos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto: '¿Qué permite determinar un aforo en un canal de agua?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La profundidad de trabajo de un implemento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La cantidad de combustible consumido por un tractor.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El caudal o volumen de agua que circula por una sección durante un tiempo determinado.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La capacidad de carga de una máquina agrícola.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto: '¿Cuál es la principal función de una traílla agrícola?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aplicar fertilizantes de manera localizada.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Cortar, recoger, transportar y distribuir suelo durante la adecuación del terreno.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Medir la humedad del suelo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Controlar automáticamente la dirección del tractor.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            '¿Qué debe comprobarse antes de acoplar un implemento a un tractor?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Únicamente el color del implemento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La cantidad de residuos vegetales del lote.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El número de trabajadores disponibles.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La compatibilidad de potencia, enganche y conexiones entre el tractor y el implemento.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            '¿Cuál es la finalidad del sistema ISOBUS en la maquinaria agrícola?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Facilitar la comunicación y el intercambio de información entre tractores, implementos y dispositivos compatibles.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Aumentar la capacidad del tanque de combustible.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Reemplazar los sistemas hidráulicos de los implementos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Medir exclusivamente la profundidad del suelo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto: '¿Qué caracteriza al sistema de guiado automático?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El operador conduce utilizando únicamente referencias visuales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El tractor se desplaza sin ningún tipo de supervisión.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El sistema electrónico controla la dirección de la maquinaria para seguir trayectorias establecidas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'El implemento determina por sí solo la velocidad del tractor.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            '¿Cuál es el propósito de calibrar los equipos e implementos agrícolas?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Incrementar el peso de la maquinaria.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Comprobar y ajustar los sistemas y parámetros para garantizar la precisión de su funcionamiento.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Cambiar el tipo de combustible utilizado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Reducir el ancho de trabajo de todos los implementos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            '¿Qué acción corresponde a una medida de seguridad antes de intervenir un implemento acoplado al tractor?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Mantener el motor encendido para facilitar el movimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Ubicarse entre el tractor y el implemento mientras se realizan maniobras.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Retirar los elementos de protección de la toma de fuerza.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Apagar el motor, retirar la llave y asegurar la maquinaria antes de realizar la intervención.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            '¿Cuál es la finalidad de utilizar elementos de protección personal durante las labores mecanizadas?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reducir la exposición a peligros y proteger la integridad de los trabajadores.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Incrementar la velocidad de operación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Evitar el mantenimiento de los equipos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Reemplazar los protocolos de seguridad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            'Un tractor trabaja con un implemento de 2,5 metros de ancho a una velocidad de 6 km/h. ¿Cuál es su rendimiento teórico?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '10 ha/h',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '2,5 ha/h',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '1,5 ha/h',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '15 ha/h',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            'Un lote tiene 120 metros de largo y 100 metros de ancho. ¿Cuál es su superficie en hectáreas?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '12 ha',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '1,2 ha',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '120 ha',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '0,12 ha',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            '¿Qué indicador permite establecer la cantidad de combustible utilizada por hectárea trabajada?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Rendimiento teórico.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Tiempo de mantenimiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Velocidad de desplazamiento.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Consumo de combustible por hectárea.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            '¿Cuál de las siguientes situaciones puede ocasionar una profundidad de trabajo irregular?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una calibración inadecuada del implemento o el desgaste de sus elementos de penetración.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La organización de los registros de operación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La utilización de elementos de protección personal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La conservación de los manuales técnicos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            'Durante la preparación del suelo se identifica una profundidad de trabajo irregular. ¿Qué acción correctiva resulta pertinente?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Aumentar el consumo de combustible sin revisar el equipo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Continuar la labor sin realizar modificaciones.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Revisar y calibrar la profundidad del implemento y comprobar sus elementos de penetración.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Eliminar los registros de operación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            '¿Cuál es la finalidad de los informes de ejecución y evaluación de las labores?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Reemplazar los manuales de operación de la maquinaria.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Documentar las actividades, analizar los resultados e identificar oportunidades de mejora.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Registrar únicamente el nombre del operador que está realizando la labor.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Evitar la revisión del rendimiento de los equipos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto: '¿Qué representa la etapa de verificar dentro del ciclo PHVA?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Definir los recursos antes de iniciar una actividad agrícola.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Ejecutar las labores sin realizar seguimiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Establecer nuevos procedimientos sin analizar resultados de la actividad agrícola.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Evaluar los resultados obtenidos y comprobar la efectividad de las acciones implementadas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la apropiación de los conocimientos relacionados con la preparación de suelos agrícolas, la operación segura de maquinaria y equipos, la evaluación de las labores mecanizadas y la implementación de acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
      mensaje_final_aprobado:
        'Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
      mensaje_final_reprobado:
        'No ha superado la actividad. Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
    parrafo: {
      tema: 'Comprendiendo el diseño de presupuestos y estrategias de ahorro',
      titulo: 'Completar frases',
      introduccion:
        '<b> Objetivo:</b> identificar conceptos clave relacionados con el presupuesto personal, la cultura del ahorro y la planificación financiera.',
      instruccion:
        'Complete correctamente los enunciados con la palabra que falta según los contenidos estudiados en el componente formativo.',
      imagen: '@/assets/actividad/imagen1.png',
      barajarPreguntas: true,
      textos: [
        {
          id: 1,
          texto:
            'El [respuesta] personal es una herramienta que permite proyectar ingresos y egresos para mantener la estabilidad económica.',
          respuesta: 'presupuesto',
        },
        {
          id: 2,
          texto:
            'La constancia en el cumplimiento del presupuesto refleja un alto nivel de [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 3,
          texto:
            'Ahorrar no es lo que sobra, sino lo que se [respuesta] guardar antes de gastar.',
          respuesta: 'planifica',
        },
        {
          id: 4,
          texto:
            'Un gasto innecesario que puede eliminarse sin afectar la calidad de vida básica se denomina gasto [respuesta].',
          respuesta: 'discrecional',
        },
        {
          id: 5,
          texto:
            'La cultura del ahorro promueve el uso responsable de los [respuesta] disponibles.',
          respuesta: 'recursos',
        },
        {
          id: 6,
          texto:
            'El estado de [respuesta] personales permite analizar la relación entre ingresos y egresos en un periodo determinado.',
          respuesta: 'resultados',
        },
        {
          id: 7,
          texto:
            'Cuando los ingresos son mayores que los egresos se generan una [respuesta] que puede destinarse al ahorro.',
          respuesta: 'utilidad',
        },
        {
          id: 8,
          texto:
            'Uno de los beneficios de ejecutar un presupuesto es la reducción del [respuesta] financiero.',
          respuesta: 'estrés',
        },
        {
          id: 9,
          texto:
            'Evitar gastos impulsivos y mantener límites presupuestales refleja [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 10,
          texto:
            'Contar con un fondo de [respuesta] permite enfrentar gastos inesperados sin afectar el presupuesto.',
          respuesta: 'emergencia',
        },
      ],
    },
  }),
}
</script>
