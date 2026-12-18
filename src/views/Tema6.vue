<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 6
      h1 Evaluación de las labores de preparación del suelo
    p.mb-4 La evaluación de las labores de preparación del suelo comprende el análisis de los resultados obtenidos durante las operaciones mecanizadas, considerando el rendimiento de la maquinaria, la eficiencia del trabajo y el aprovechamiento de los recursos. Este proceso permite determinar el área intervenida, calcular el consumo de combustible e identificar las condiciones en las que se desarrollaron las actividades.
    figure.mb-0
      img(src='@/assets/curso/temas/t6/img01.png', alt='') 
    .cajon.c01.p-4.mb-4
      p.mb-0 Asimismo, requiere reconocer las fallas que pueden presentarse durante la preparación del terreno y establecer los ajustes y correctivos necesarios para mejorar la ejecución de las labores. Para ello, se utilizan registros de operación que facilitan la recopilación y el análisis de información relacionada con el desempeño de los equipos y los resultados obtenidos.
    p.mb-0 La evaluación de estos aspectos permite identificar oportunidades de mejora, optimizar el uso de la maquinaria y contribuir a la eficiencia de los procesos de preparación de suelos agrícolas.
    separador
    #t_6_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 6.1 Rendimiento y eficiencia de las labores mecanizadas
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t6/img02.png', alt='')
      .col.col-lg-8.col-12.order-lg-2.order-2
        .cajon.c03.p-4.mb-4
          p.mb-0 El rendimiento y la eficiencia de las labores mecanizadas son indicadores que permiten evaluar el desempeño de la maquinaria agrícola durante la preparación del suelo. El rendimiento determina la superficie que puede trabajar un equipo en un periodo de tiempo, mientras que la eficiencia establece el aprovechamiento de su capacidad de trabajo durante la operación.
        p.mb-0 El rendimiento de una máquina agrícola depende del ancho de trabajo del implemento, la velocidad de desplazamiento y las condiciones del terreno. Para calcular el rendimiento teórico se utiliza la siguiente fórmula:
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.c02.p-4.mb-0
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-2
                  .row.justify-content-center.my-0
                    .col-auto
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-4
                        span.fw-bold.me-2.text-dark RT =
                        .fraccion.text-center
                          span.numerador.px-3.fw-bold A × V
                          span.denominador.px-3.fw-bold 10
          p Donde:
          ul.lista-ul.mb-4
            li
              i.lista-ul__vineta
              p.mb-0 RT: rendimiento teórico (ha/h).
            li
              i.lista-ul__vineta
              p.mb-0 A: ancho de trabajo (m).
            li
              i.lista-ul__vineta
              p.mb-0 V: velocidad de desplazamiento (km/h).
          p Este cálculo representa la capacidad de trabajo bajo condiciones ideales, sin considerar pérdidas de tiempo ni interrupciones.
          p.mb-4 Por otra parte, la eficiencia de campo permite determinar qué proporción del rendimiento teórico se aprovecha durante la operación. Para calcularla se utiliza la siguiente fórmula:
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-3
                  .row.justify-content-center.my-0
                    .col-12
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-2
                        span.fw-bold.me-2.text-dark EC =
                        .fraccion.text-center
                          span.numerador.px-3.fw-bold RR
                          span.denominador.px-3.fw-bold RT
                        span.fw-bold.ms-2.text-dark &times; 100
          p Donde:
          ul.lista-ul.mb-4
            li
              i.lista-ul__vineta
              p.mb-0 EC: eficiencia de campo (%).
            li
              i.lista-ul__vineta
              p.mb-0 RR: rendimiento real (ha/h).
            li
              i.lista-ul__vineta
              p.mb-0 RT: rendimiento teórico (ha/h).
          p.mb-0 El rendimiento real corresponde a la superficie efectivamente trabajada durante el tiempo de operación.
    .row.justify-content-center.align-items-center.mb-0
      .col.col-lg-10.col-12
        .cajon.c04.p-4.mb-4
          .row.justify-content-center
            .col.col-lg-auto.col-6.col-md-6.order-lg-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t6/img03.svg', alt='')
            .col.col-lg-10.col-12.order-lg-2.order-2
              h5 Ejemplo práctico
              p Un tractor trabaja con un implemento de 2,5 metros de ancho, a una velocidad de 6 km/h. Durante una jornada de una hora, alcanza un rendimiento real de 1,2 hectáreas.
              p.mb-0 A) Cálculo del rendimiento teórico: (2,5 × 6) / 10 = 1,5 ha/h
              p B) Cálculo de la eficiencia de campo: (1,2 / 1,5) × 100 = 80 %
              p.mb-0 El rendimiento teórico es de 1,5 hectáreas por hora y la eficiencia de campo es del 80 %. Esto significa que se aprovechó el 80 % de la capacidad teórica de trabajo del equipo.
        p.mb-0 La evaluación de estos indicadores permite identificar pérdidas de tiempo, analizar el desempeño de la maquinaria y establecer oportunidades de mejora en las labores de preparación del suelo.
    separador
    #t_6_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 6.2 Determinación del área laborada
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t6/img04.png', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        p.mb-4 La determinación del área laborada permite establecer la superficie del terreno intervenida durante las actividades de preparación del suelo. Este dato es importante para evaluar el avance de las labores, calcular el rendimiento de la maquinaria y controlar el uso de los recursos durante la operación.
        p.mb-4 El área trabajada puede determinarse mediante mediciones directas del terreno, registros de operación de la maquinaria o sistemas de posicionamiento satelital (GPS/GNSS), según los equipos y tecnologías disponibles.
        p.mb-0 Los métodos para determinar el área laborada son:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      .col-lg-7.col-12.mb-md-0.order-lg-2.order-2.mb-lg-0
        LineaTiempoD.color-acento-botones.especial
          .row(numero="A" titulo="Medición de largo y ancho")
            .col-12.mb-4.mb-md-0
              p Se utiliza cuando el terreno tiene una forma regular, como un lote rectangular. El área se calcula multiplicando el largo por el ancho. 
              .tarjeta.tarjeta--blanca.p-4.mb-4
                h5.text-center A = L × W
              p.mb-0 Donde:
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  p.mb-0 A: área del terreno (m²).
                li.mb-0
                  i.lista-ul__vineta
                  p.mb-0 L: largo del terreno (m).
                li.mb-0
                  i.lista-ul__vineta
                  p.mb-0 W: ancho del terreno (m).
          .row(numero="B" titulo="Registro mediante GPS/GNSS")
            .col-12.mb-4.mb-md-0
              p.mb-0 Permite delimitar el perímetro del lote y calcular la superficie intervenida mediante dispositivos de posicionamiento o sistemas de agricultura de precisión.
          .row(numero="C" titulo="Registros de maquinaria")
            .col-12.mb-4.mb-md-0
              p Algunos monitores y controladores agrícolas almacenan información georreferenciada de los recorridos y las superficies trabajadas durante la operación.
              h5 Ejemplo de cálculo
              p Un lote agrícola tiene 150 metros de largo y 80 metros de ancho. Para determinar su superficie se aplica la fórmula:
              .tarjeta.tarjeta--blanca.p-4.mb-4
                h5.text-center.mb-0 A = 150 × 80 = 12000 m²
              p Para expresar el resultado en hectáreas, se divide entre 10 000:
              .tarjeta.tarjeta--blanca.px-4.py-2.mb-3
                .row.justify-content-center.my-0
                  .col-auto
                    .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-4
                      span.fw-bold.me-2.text-dark ha =
                      .fraccion.text-center
                        span.numerador.px-3.fw-bold.text-black 12000
                        span.denominador.px-3.fw-bold.text-black 10000
                      span.fw-bold.ms-2.text-dark = 1,2 ha
              p.mb-0 Por tanto, el área del lote corresponde a 1,2 hectáreas.
      .col-lg-3.order-lg-1.order-1.mb-lg-0.mb-4.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t6/img05.jpg', alt='')
    p.mb-4 Este cálculo permite:
    .row.justify-content-center.mb-4
      .col-12.col-lg-10
        .cajon.c02.p-4.h-100.w-100
          .row.justify-content-center
            .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
              figure
                img(src='@/assets/curso/temas/t6/img06.svg', alt='')
            .col.col-lg-8.col-12.order-lg-1.order-2
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Establecer la superficie intervenida durante cada labor.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Comparar el área programada con la realmente trabajada.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Calcular el rendimiento de la maquinaria en hectáreas por hora.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Estimar el consumo de combustible por unidad de superficie.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Llevar registros y elaborar informes de ejecución.
    p.mb-0 La información del área laborada facilita el seguimiento de las actividades mecanizadas y aporta datos para evaluar el desempeño de los equipos y la eficiencia de la preparación del suelo.
    separador
    #t_6_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 6.3 Consumo de combustible
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t6/img07.jpg', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        .cajon.c02.color-primario.p-4.mb-4
          p.mb-0 El consumo de combustible corresponde a la cantidad de combustible utilizada por la maquinaria agrícola durante la ejecución de las labores de preparación del suelo. Su determinación permite controlar los costos de operación, evaluar el desempeño de los equipos y establecer el aprovechamiento de los recursos energéticos.
        p.mb-4 El consumo puede variar según la potencia del motor, el tipo de maquinaria e implemento, la velocidad de trabajo, la profundidad de operación, las condiciones del suelo y el tiempo de funcionamiento del equipo.
        p.mb-0(data-aos="fade-down") El consumo se puede determinar mediante el registro de la cantidad de combustible suministrada al equipo y el tiempo de operación. Algunos tractores y máquinas agrícolas también cuentan con sistemas electrónicos que registran esta información durante las labores.
    .row.justify-content-center.mb-4
      .col.col-12
        p.mb-4 Para calcular el consumo horario se utiliza la siguiente fórmula:
        .cajon.cajon.c02.p-4.mb-0
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-2
                  .row.justify-content-center.my-0
                    .col-auto
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-4
                        span.fw-bold.me-2.text-dark CH =
                        .fraccion.text-center
                          span.numerador.px-3.fw-bold C
                          span.denominador.px-3.fw-bold T
          p Donde:
          ul.lista-ul.mb-4
            li
              i.lista-ul__vineta
              p.mb-0 CH: consumo horario (L/h).
            li
              i.lista-ul__vineta
              p.mb-0 C: cantidad de combustible consumido (L).
            li
              i.lista-ul__vineta
              p.mb-0 T: tiempo de operación (h).
          p.mb-4 También es posible determinar el consumo de combustible por hectárea, relacionando la cantidad utilizada con la superficie trabajada:
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-3
                  .row.justify-content-center.my-0
                    .col-12
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-2
                        span.fw-bold.me-2.text-dark CA =
                        .fraccion.text-center
                          span.numerador.px-3.fw-bold C
                          span.denominador.px-3.fw-bold A
          p Donde:
          ul.lista-ul.mb-4
            li
              i.lista-ul__vineta
              p.mb-0 CA: consumo de combustible por hectárea (L/ha).
            li
              i.lista-ul__vineta
              p.mb-0 C: cantidad de combustible consumido (L).
            li
              i.lista-ul__vineta
              p.mb-0 A: área laborada (ha).
          p.mb-4 El registro del combustible utilizado permite:
          .row.justify-content-center.mb-4
            .col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .row.justify-content-center
                  .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
                    figure
                      img(src='@/assets/curso/temas/t6/img08.jpg', alt='')
                  .col.col-lg-8.col-12.order-lg-1.order-2
                    ul.lista-ul--color.lista-ul.mb-0
                      li.mb-0 
                        i.fas.fa-seedling
                        p.mb-0 Estimar los costos asociados a las labores mecanizadas.
                      li.mb-0 
                        i.fas.fa-seedling
                        p.mb-0 Comparar el consumo entre diferentes equipos y operaciones.
                      li.mb-0 
                        i.fas.fa-seedling
                        p.mb-0 Identificar variaciones en el consumo durante la ejecución de las actividades.
                      li.mb-0 
                        i.fas.fa-seedling
                        p.mb-0 Detectar posibles pérdidas o condiciones de funcionamiento inadecuadas.
                      li.mb-0 
                        i.fas.fa-seedling
                        p.mb-0 Planificar el abastecimiento de combustible.
                      li.mb-0 
                        i.fas.fa-seedling
                        p.mb-0 Identificar oportunidades para optimizar el uso de la maquinaria.
          p.mb-0 El análisis del consumo de combustible, junto con el rendimiento y el área laborada, proporciona información útil para evaluar la eficiencia de las operaciones y establecer acciones de mejora en la preparación del suelo.
    separador
    #t_6_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 6.4 Fallas en la preparación del suelo
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t6/img09.png', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        p.mb-4 Durante las labores de preparación del suelo pueden presentarse fallas que afectan la calidad del trabajo, el rendimiento de la maquinaria y las condiciones físicas del terreno. Estas situaciones pueden estar relacionadas con una selección inadecuada de los implementos, una configuración incorrecta de los equipos, condiciones desfavorables de humedad, errores de operación o deficiencias en el mantenimiento.
        p.mb-0(data-aos="fade-down") La identificación oportuna de estas fallas permite establecer sus posibles causas y determinar las medidas necesarias para corregirlas, evitando que afecten las actividades posteriores del proceso productivo. Las fallas más frecuentes son:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12.col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 13.
          span Fallas frecuentes y sus posibles causas
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Falla identificada
                th(data-aos="fade-down")(style= "width: 40%") Posibles causas
                th(data-aos="fade-down")(style= "width: 30%") Consecuencias
            tbody
              tr
                td.td-c01(data-aos="fade-down") Preparación irregular del terreno
                td.td-c01(data-aos="fade-down") Configuración inadecuada del implemento, velocidad de trabajo incorrecta o terreno con desniveles.
                td.td-c01(data-aos="fade-down") Superficie desigual y dificultad para realizar labores posteriores.
              tr
                td(data-aos="fade-down") Profundidad de trabajo variable
                td(data-aos="fade-down") Mala calibración, desgaste de los elementos de penetración o condiciones desiguales del suelo.
                td(data-aos="fade-down") Preparación no uniforme y presencia de zonas con diferente grado de intervención.
              tr
                td.td-c01(data-aos="fade-down") Formación de terrones grandes
                td.td-c01(data-aos="fade-down") Humedad inadecuada, tipo de suelo o selección incorrecta del implemento.
                td.td-c01(data-aos="fade-down") Dificultad para obtener una superficie adecuada para el establecimiento del cultivo.
              tr
                td(data-aos="fade-down") Compactación del suelo
                td(data-aos="fade-down") Tránsito excesivo de maquinaria, presión elevada sobre el terreno o trabajo con humedad inadecuada.
                td(data-aos="fade-down") Reducción de la porosidad y dificultad para la infiltración del agua y el desarrollo de las raíces.
              tr
                td.td-c01(data-aos="fade-down") Acumulación de residuos vegetales
                td.td-c01(data-aos="fade-down") Manejo inadecuado de los residuos o selección incorrecta del implemento.
                td.td-c01(data-aos="fade-down") Interferencia en la operación de los equipos y distribución irregular del material vegetal.
              tr
                td(data-aos="fade-down") Nivelación deficiente
                td(data-aos="fade-down") Configuración incorrecta de los equipos, errores en los parámetros de nivelación o fallas en los sistemas de control.
                td(data-aos="fade-down") Pendientes no deseadas, acumulación de agua y distribución irregular del recurso hídrico.
              tr
                td.td-c01(data-aos="fade-down") Solapamientos o espacios sin trabajar
                td.td-c01(data-aos="fade-down") Errores en el guiado de la maquinaria o planificación inadecuada de los recorridos.
                td.td-c01(data-aos="fade-down") Repetición de labores, consumo adicional de combustible y zonas sin preparar.
              tr
                td(data-aos="fade-down") Desgaste o daño de los implementos
                td(data-aos="fade-down") Mantenimiento insuficiente, operación inadecuada o trabajo en condiciones exigentes.
                td(data-aos="fade-down") Disminución de la calidad del trabajo y posibles interrupciones de la operación.
    p.mb-4 Entre los principales factores que pueden afectar la preparación del suelo se encuentran:
    .row.justify-content-center.mb-4
      .col-12.col-lg-10
        .cajon.c02.p-4.h-100.w-100
          .col.col-12
            ul.lista-ul--color.lista-ul.mb-0
              li 
                i.fas.fa-seedling
                p.mb-0 <b>Condiciones de humedad</b>: trabajar con el suelo demasiado húmedo o seco puede dificultar la penetración de los implementos y afectar la estructura del terreno.
              li 
                i.fas.fa-seedling
                p.mb-0 <b>Selección de maquinaria e implementos</b>: utilizar equipos que no corresponden al tipo de suelo, la labor o las características del terreno puede generar resultados deficientes.
              li 
                i.fas.fa-seedling
                p.mb-0 <b>Configuración y calibración</b>: los parámetros incorrectos de profundidad, inclinación, velocidad o presión hidráulica pueden afectar la uniformidad del trabajo.
              li 
                i.fas.fa-seedling
                p.mb-0 <b>Condiciones de operación</b>: una velocidad inadecuada, recorridos mal planificados o maniobras incorrectas pueden disminuir la calidad y el rendimiento de la labor.
              li 
                i.fas.fa-seedling
                p.mb-0 <b>Mantenimiento</b>: la falta de inspección, limpieza y sustitución de componentes desgastados puede ocasionar fallas durante la operación.
    .row.justify-content-center.align-items-center.mb-0
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t6/img10.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        p.mb-4 La identificación de las fallas durante la preparación del suelo permite reconocer las condiciones que afectan la calidad de las labores mecanizadas y establecer los correctivos correspondientes. Para ello, es necesario realizar inspecciones del terreno, revisar el funcionamiento de los equipos, analizar los registros de operación y contrastar los resultados con los criterios técnicos establecidos.
        .cajon.c03.p-4.mb-0
          p.mb-0 Este análisis constituye una base para realizar ajustes durante la ejecución de las labores y mejorar los resultados del proceso de preparación del suelo.
    separador
    #t_6_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 6.5 Ajustes y correctivos durante la ejecución de las labores
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t6/img11.png', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        p.mb-4 Durante la ejecución de las labores de preparación del suelo pueden presentarse desviaciones que afectan la calidad del trabajo, el rendimiento de la maquinaria y las condiciones del terreno. Estas situaciones requieren realizar ajustes en los equipos, modificar los parámetros de operación o aplicar acciones correctivas para recuperar las condiciones técnicas establecidas.
        .cajon.c02.p-4.mb-0
          .row.justify-content-center
            .col.col-lg-auto.col-6.col-md-6.order-lg-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t6/img12.svg', alt='')
            .col.col-lg-10.col-12.order-lg-2.order-2
              p.mb-0 Los ajustes y correctivos deben realizarse de acuerdo con el tipo de falla identificada, las características del suelo, las especificaciones del fabricante y las condiciones de operación. Su aplicación oportuna contribuye a evitar daños en los equipos, reducir pérdidas de tiempo y mejorar la calidad de las labores mecanizadas, como se presenta a continuación:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12.col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 14.
          span Ajustes y acciones correctivas según las fallas identificadas
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Falla identificada
                th(data-aos="fade-down")(style= "width: 70%") Ajuste o acción correctiva
            tbody
              tr
                td.td-c01(data-aos="fade-down") Profundidad de trabajo irregular
                td.td-c01(data-aos="fade-down") Revisar y calibrar la profundidad del implemento, comprobar los elementos de penetración y verificar la uniformidad del trabajo.
              tr
                td(data-aos="fade-down") Preparación irregular del terreno
                td(data-aos="fade-down") Ajustar la velocidad de desplazamiento, revisar la configuración del implemento y corregir los recorridos de la maquinaria.
              tr
                td.td-c01(data-aos="fade-down") Formación de terrones grandes
                td.td-c01(data-aos="fade-down") Verificar las condiciones de humedad del suelo y ajustar la velocidad o seleccionar un implemento adecuado para la labor.
              tr
                td(data-aos="fade-down") Compactación del suelo
                td(data-aos="fade-down") Evaluar las zonas afectadas, reducir el tránsito innecesario de maquinaria y considerar labores de descompactación cuando las condiciones técnicas lo justifiquen.
              tr
                td.td-c01(data-aos="fade-down") Acumulación de residuos vegetales
                td.td-c01(data-aos="fade-down") Ajustar el implemento o modificar el manejo de los residuos para evitar obstrucciones y favorecer su distribución.
              tr
                td(data-aos="fade-down") Nivelación deficiente
                td(data-aos="fade-down") Revisar los parámetros de altura, inclinación y pendiente; calibrar los sistemas de control y realizar las correcciones necesarias.
              tr
                td.td-c01(data-aos="fade-down") Solapamientos o espacios sin trabajar
                td.td-c01(data-aos="fade-down") Corregir las líneas de guiado, revisar la configuración del sistema de posicionamiento y reorganizar los recorridos.
              tr
                td(data-aos="fade-down") Desgaste o daño de los implementos
                td(data-aos="fade-down") Inspeccionar los componentes, ajustar las conexiones y sustituir las piezas deterioradas cuando sea necesario.
    p.mb-4 La aplicación de acciones correctivas durante las labores mecanizadas requiere seguir una secuencia que permita identificar la causa de la falla y comprobar los resultados de la intervención:
    .row.justify-content-center.mb-4
      .col-12
        .cajon.c03.p-4.h-100.w-100
          ol.lista-ol--cuadro.lista-ol
            li.mb-3 
              .lista-ol--cuadro__vineta.v--green
                span A
              p.mb-0 <b>Identificación de la desviación</b>: reconocer la falla mediante la inspección del terreno, el comportamiento de la maquinaria y los resultados de la labor.
            li.mb-3 
              .lista-ol--cuadro__vineta.v--green
                span B
              p.mb-0 <b>Análisis de las causas</b>: determinar si la situación está relacionada con las condiciones del suelo, la configuración del equipo, el implemento o el procedimiento de operación.
            li.mb-3 
              .lista-ol--cuadro__vineta.v--green
                span C
              p.mb-0 <b>Selección del ajuste o correctivo</b>: establecer la acción que permita corregir la desviación, considerando las recomendaciones del fabricante y los criterios técnicos.
            li.mb-3 
              .lista-ol--cuadro__vineta.v--green
                span D
              p.mb-0 <b>Aplicación de la corrección</b>: realizar los ajustes necesarios siguiendo los protocolos de seguridad. Cuando se requiera intervenir la maquinaria, esta debe permanecer apagada y asegurada.
            li.mb-3 
              .lista-ol--cuadro__vineta.v--green
                span E
              p.mb-0 <b>Verificación de los resultados</b>: comprobar que la corrección haya permitido recuperar las condiciones de trabajo y mejorar la calidad de la labor.
            li.mb-0
              .lista-ol--cuadro__vineta.v--green
                span F
              p.mb-0 <b>Registro de la intervención</b>: documentar la falla identificada, la causa, el ajuste realizado y los resultados obtenidos.
    p.mb-0 La aplicación adecuada de ajustes y acciones correctivas permite mantener la calidad de las labores de preparación del suelo, mejorar el desempeño de la maquinaria y reducir el consumo innecesario de recursos. Asimismo, la verificación y el registro de las intervenciones proporcionan información para evaluar los resultados y establecer oportunidades de mejora en las operaciones mecanizadas.
    separador
    #t_6_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 6.6 Registros de operación
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t6/img13.jpg', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        p.mb-4 Los registros de operación son documentos físicos o digitales en los que se consigna la información relacionada con las actividades realizadas durante la preparación del suelo. Estos permiten llevar un control de las labores ejecutadas, el tiempo de funcionamiento de la maquinaria, el área intervenida, el consumo de combustible y las novedades presentadas durante la operación.
        .cajon.c05.p-4.mb-0
          p.mb-0 La información recopilada facilita el seguimiento de las actividades, la evaluación del rendimiento de los equipos y la identificación de situaciones que requieren ajustes o acciones de mejora.
    p.mb-4 Los registros deben contener datos que permitan identificar las condiciones en las que se desarrolló cada labor mecanizada. Entre los principales se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12.col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 15.
          span Información de los registros de operación
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 30%") Información
                th(data-aos="fade-down")(style= "width: 70%") Descripción
            tbody
              tr
                td.td-c01(data-aos="fade-down") Fecha y lugar
                td.td-c01(data-aos="fade-down") Día de ejecución, lote o terreno donde se realizó la labor.
              tr
                td(data-aos="fade-down") Tipo de labor
                td(data-aos="fade-down") Actividad desarrollada, como arado, rastrillado, subsolado o nivelación.
              tr
                td.td-c01(data-aos="fade-down") Maquinaria e implementos
                td.td-c01(data-aos="fade-down") Identificación del tractor, equipo e implemento utilizados.
              tr
                td(data-aos="fade-down") Operador responsable
                td(data-aos="fade-down") Nombre de la persona encargada de la operación.
              tr
                td.td-c01(data-aos="fade-down") Tiempo de operación
                td.td-c01(data-aos="fade-down") Horas de funcionamiento de la maquinaria durante la actividad.
              tr
                td(data-aos="fade-down") Área laborada
                td(data-aos="fade-down") Superficie intervenida, expresada en hectáreas.
              tr
                td.td-c01(data-aos="fade-down") Consumo de combustible
                td.td-c01(data-aos="fade-down") Cantidad de combustible utilizada durante la labor.
              tr
                td(data-aos="fade-down") Parámetros de operación
                td(data-aos="fade-down") Velocidad, profundidad de trabajo y ajustes realizados en los equipos.
              tr
                td.td-c01(data-aos="fade-down") Novedades o fallas
                td.td-c01(data-aos="fade-down") Situaciones presentadas durante la operación y acciones correctivas aplicadas.
              tr
                td(data-aos="fade-down") Observaciones
                td(data-aos="fade-down") Información adicional relacionada con las condiciones del terreno y los resultados obtenidos.
    p.mb-4 Según las características de la maquinaria y las necesidades de seguimiento, se pueden utilizar diferentes registros:
    .row.justify-content-center.mb-4
      .row.justify-content-center
        .col.col-lg-3.col-8.col-md-6.mb-lg-0.mb-3.order-lg-2.order-1
          figure
            img(src='@/assets/curso/temas/t6/img14.jpg', alt='')
        .col.col-lg-9.col-12.order-lg-1.order-2
          .cajon.c02.p-4
            ul.lista-ul--color.lista-ul.mb-0
              li.mb-4 
                i.fas.fa-seedling
                p.mb-0 <b>Registro de labores mecanizadas</b>: documenta las actividades realizadas, los equipos utilizados, la fecha y el área intervenida.
              li.mb-4 
                i.fas.fa-seedling
                p.mb-0 <b>Registro de consumo de combustible</b>: permite controlar la cantidad de combustible utilizada y calcular el consumo por hora o por hectárea.
              li.mb-4 
                i.fas.fa-seedling
                p.mb-0 <b>Registro de mantenimiento</b>: consigna las inspecciones, actividades preventivas, reparaciones y cambios de componentes.
              li.mb-4 
                i.fas.fa-seedling
                p.mb-0 <b>Registro de novedades y fallas</b>: documenta las dificultades presentadas durante la operación, sus posibles causas y los correctivos aplicados.
              li.mb-0 
                i.fas.fa-seedling
                p.mb-0 <b>Registro de parámetros de operación</b>: contiene información sobre velocidad, profundidad, configuración y calibración de los equipos e implementos.
    p.mb-4 Las recomendaciones para el diligenciamiento y manejo de los registros son:
    .row.justify-content-center.align-items-center.p-4.mb-4.cajon.c03(data-aos="fade-down")
      .col-lg-9.col-12
        .row.justify-content-center.align-items-stretch
          .col-lg-4.col-md-6.col-12.mb-4.d-flex
            .cajon.c05.p-4.h-100.w-100
              p.mb-0(data-aos="fade-down") Registrar la información durante la ejecución de las labores o inmediatamente después de finalizarlas.
          .col-lg-4.col-md-6.col-12.mb-4.d-flex
            .cajon.c05.p-4.h-100.w-100
              p.mb-0(data-aos="fade-down") Utilizar datos claros, precisos y verificables.
          .col-lg-4.col-md-6.col-12.mb-4.d-flex
            .cajon.c05.p-4.h-100.w-100
              p.mb-0(data-aos="fade-down") Identificar correctamente la maquinaria, los implementos y el lote intervenido.
          .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0.d-flex
            .cajon.c05.p-4.h-100.w-100
              p.mb-0(data-aos="fade-down") Documentar las fallas, los ajustes y las acciones correctivas realizadas.
          .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0.d-flex
            .cajon.c05.p-4.h-100.w-100
              p.mb-0(data-aos="fade-down") Organizar los registros por fecha, equipo y tipo de labor.
          .col-lg-4.col-md-6.col-12.mb-0.d-flex
            .cajon.c05.p-4.h-100.w-100
              p.mb-0 Conservar la información en medios físicos o digitales y mantener copias de respaldo.
      .col-lg-3.col-4.p-0.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t6/img15.svg', alt='')
    p.mb-0 Los registros de operación constituyen una fuente de información para evaluar el rendimiento de la maquinaria, controlar el consumo de recursos, identificar fallas y documentar los resultados de las labores mecanizadas. Su análisis facilita la elaboración de informes y aporta evidencias para implementar acciones de mejora en los procesos de preparación del suelo.
</template>
<script>
export default {
  name: 'Tema6',
  data: () => ({
    // variables de vue
  }),
}
</script>
<style lang="sass"></style>
