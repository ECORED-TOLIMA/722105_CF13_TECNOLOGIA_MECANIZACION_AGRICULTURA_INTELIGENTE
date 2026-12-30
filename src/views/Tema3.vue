<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Adecuación y nivelación de terrenos agrícolas
    p.mb-4 La adecuación y nivelación de terrenos agrícolas comprende un conjunto de actividades orientadas a mejorar las condiciones de la superficie del suelo, teniendo en cuenta sus características topográficas, la pendiente, el drenaje y los requerimientos del sistema productivo. Estas actividades permiten reducir problemas relacionados con la acumulación o distribución inadecuada del agua y facilitan el establecimiento y desarrollo de los cultivos.
    .row.justify-content-strench.mb-4
      .col.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t3/img01.jpg', alt='') 
        .cajon.c01.p-4.mb-0
          p.mb-0 Para realizar estos procesos es necesario reconocer las condiciones del terreno, analizar el comportamiento del agua y seleccionar las obras, los equipos y los implementos apropiados. Asimismo, se deben considerar criterios técnicos y ambientales que permitan conservar el suelo, optimizar el uso de los recursos y prevenir afectaciones durante las operaciones agrícolas.
    p.mb-0 La planificación de estas labores requiere integrar conocimientos de hidrología, interpretación de información del terreno, operación de equipos de nivelación y aplicación de tecnologías agrícolas. De esta manera, se busca mejorar las condiciones del área productiva y contribuir a la eficiencia y sostenibilidad de los sistemas agropecuarios.
    separador
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Hidrología
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img02.png', alt='')
      .col.col-lg-9.col-12.order-lg-1.order-2
        p.mb-4 La hidrología es la ciencia que estudia el agua, su distribución, circulación y comportamiento en la superficie terrestre, el subsuelo y la atmósfera. Analiza los procesos relacionados con la precipitación, la infiltración, la escorrentía, la evaporación y el almacenamiento del agua, así como su interacción con el suelo, la vegetación y las condiciones climáticas.
        .cajon.c03.p-4.mb-4
          p.mb-0 En los sistemas de producción agrícola, la hidrología tiene gran importancia porque permite comprender cómo se comporta el agua en los terrenos y cómo influye en el desarrollo de los cultivos. Su aplicación facilita la planificación de actividades relacionadas con el riego, el drenaje, la conservación del suelo y la adecuación de terrenos agrícolas.
        p.mb-0 El conocimiento del comportamiento del agua permite identificar las condiciones que pueden afectar la productividad de un terreno y establecer medidas para mejorar su aprovechamiento. Entre sus principales aplicaciones se encuentran:
    .row.justify-content-center.mb-4
      .col-12.col-lg-10
        .cajon.c02.p-4.h-100.w-100
          .row.justify-content-center
            .col.col-12
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 <b>Planificación del drenaje</b>: permite identificar las necesidades de evacuación del exceso de agua y prevenir encharcamientos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 <b>Manejo de la escorrentía</b>: facilita la planificación de obras para controlar el desplazamiento del agua sobre la superficie y reducir los procesos erosivos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 <b>Diseño de sistemas de riego</b>: aporta información para determinar las necesidades de distribución y aprovechamiento del agua en los cultivos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 <b>Conservación del suelo</b>: contribuye a prevenir la erosión hídrica y favorecer la infiltración del agua.
                li 
                  i.fas.fa-seedling
                  p.mb-0 <b>Adecuación de terrenos</b>: proporciona criterios para planificar obras como canales, surcos, diques y estructuras de conducción de agua.
    p El ciclo hidrológico corresponde al movimiento continuo del agua entre la superficie terrestre y la atmósfera. Este proceso comprende diferentes etapas que permiten la circulación y renovación del agua en la naturaleza.
    p.mb-4 Sus principales etapas son:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
        .tarjeta.bg01.px-4.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img03.svg' alt='AvatarTop')
          h4.text-center Evaporación
          p.text-center Transformación del agua líquida en vapor por efecto de la energía solar.
        .tarjeta.bg01.px-4.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img04.svg' alt='AvatarTop')
          h4.text-center Transpiración
          p.text-center Liberación de vapor de agua hacia la atmósfera a través de las plantas.
        .tarjeta.bg01.px-4.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img05.svg' alt='AvatarTop')
          h4.text-center Condensación
          p.text-center Transformación del vapor de agua en pequeñas gotas que contribuyen a la formación de nubes.
        .tarjeta.bg01.px-4.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img06.svg' alt='AvatarTop')
          h4.text-center Precipitación
          p.text-center Caída del agua desde la atmósfera en forma de lluvia, nieve o granizo.
        .tarjeta.bg01.px-4.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img07.svg' alt='AvatarTop')
          h4.text-center Infiltración
          p.text-center Ingreso del agua a través de la superficie del suelo.
        .tarjeta.bg01.px-4.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img08.svg' alt='AvatarTop')
          h4.text-center Escorrentía superficial
          p.text-center Desplazamiento del agua sobre la superficie del terreno hacia zonas más bajas, quebradas, ríos y otros cuerpos de agua.
        .tarjeta.bg01.px-4.py-5
          .row.justify-content-center.mb-3
            .col-lg-6.col-sm-4.col-6
              img(src='@/assets/curso/temas/t3/img09.svg' alt='AvatarTop')
          h4.text-center Percolación
          p.text-center Movimiento del agua infiltrada hacia capas más profundas del suelo.
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img10.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        p.mb-4 En los terrenos agrícolas, estos procesos influyen directamente en la disponibilidad de agua, las condiciones de humedad y el comportamiento del suelo. Por ejemplo, una precipitación intensa puede generar escorrentía y erosión cuando el terreno presenta pendientes pronunciadas o baja capacidad de infiltración.
        .cajon.c03.p-4.mb-4
          p.mb-0 La información hidrológica constituye un elemento importante para planificar las labores de adecuación y nivelación de terrenos. Antes de ejecutar estas actividades, es necesario reconocer las condiciones de drenaje, las pendientes, las zonas de acumulación de agua y las características de la superficie.
        p.mb-0 Esta información permite establecer criterios para seleccionar las obras de adecuación, orientar los movimientos de tierra y planificar la instalación de estructuras para la conducción y evacuación del agua. De esta manera, se favorece el aprovechamiento del recurso hídrico y se reducen los riesgos de erosión, encharcamiento y deterioro de los terrenos agrícolas.
    p.mb-0 En consecuencia, la hidrología proporciona fundamentos técnicos para tomar decisiones relacionadas con el manejo del agua y la adecuación de terrenos, contribuyendo a la eficiencia de las labores mecanizadas y a la sostenibilidad de los sistemas productivos agropecuarios.
    separador
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Variables hidrológicas
    .row.justify-content-center.align-items-end.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img11.svg', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        .tarjeta.c03.p-4.mb-0
          p.mb-0 Las variables hidrológicas son parámetros que permiten describir y analizar el comportamiento del agua en el suelo, la superficie terrestre y la atmósfera. Su reconocimiento es importante para planificar las labores de adecuación y nivelación de terrenos agrícolas, debido a que permiten identificar condiciones relacionadas con la disponibilidad de agua, el drenaje, la escorrentía y los posibles riesgos de erosión o encharcamiento.
    p.mb-4 Entre las principales variables hidrológicas se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12.col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 3.
          span Variables hidrológicas
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Variable
                th(data-aos="fade-down")(style= "width: 40%") Descripción
                th(data-aos="fade-down")(style= "width: 40%") Importancia en la actividad agrícola
            tbody
              tr
                td.td-c01(data-aos="fade-down") Precipitación
                td.td-c01(data-aos="fade-down") Cantidad de agua que cae sobre una superficie durante un periodo determinado, principalmente en forma de lluvia.
                td.td-c01(data-aos="fade-down") Permite estimar los aportes de agua al terreno y anticipar condiciones de exceso de humedad.
              tr
                td(data-aos="fade-down") Temperatura
                td(data-aos="fade-down") Grado de calor del aire o del ambiente, que influye en los procesos de evaporación y evapotranspiración.
                td(data-aos="fade-down") Ayuda a comprender las pérdidas de agua y las necesidades hídricas de los cultivos.
              tr
                td.td-c01(data-aos="fade-down") Humedad del suelo
                td.td-c01(data-aos="fade-down") Cantidad de agua almacenada en los espacios porosos del suelo.
                td.td-c01(data-aos="fade-down") Permite determinar las condiciones del terreno antes de realizar labores mecanizadas.
              tr
                td(data-aos="fade-down") Evaporación
                td(data-aos="fade-down") Proceso mediante el cual el agua pasa del estado líquido al gaseoso por efecto de la energía solar y las condiciones ambientales.
                td(data-aos="fade-down") Contribuye al análisis de la pérdida de agua de la superficie del suelo y de los cuerpos de agua.
              tr
                td.td-c01(data-aos="fade-down") Evapotranspiración
                td.td-c01(data-aos="fade-down") Pérdida de agua hacia la atmósfera por evaporación del suelo y transpiración de las plantas.
                td.td-c01(data-aos="fade-down") Permite estimar los requerimientos de agua de los cultivos.
              tr
                td(data-aos="fade-down") Infiltración
                td(data-aos="fade-down") Entrada del agua desde la superficie hacia el interior del suelo.
                td(data-aos="fade-down") Permite evaluar la capacidad del terreno para absorber agua y reducir la escorrentía superficial.
              tr
                td.td-c01(data-aos="fade-down") Escorrentía superficial
                td.td-c01(data-aos="fade-down") Movimiento del agua sobre la superficie del terreno cuando no logra infiltrarse o cuando existe exceso de agua.
                td.td-c01(data-aos="fade-down") Facilita la identificación de riesgos de erosión, acumulación de agua y necesidades de drenaje.
              tr
                td(data-aos="fade-down") Caudal
                td(data-aos="fade-down") Volumen de agua que circula por una sección de un cauce o canal durante un tiempo determinado.
                td(data-aos="fade-down") Es útil para dimensionar obras de drenaje y conducir adecuadamente los excedentes de agua.
              tr
                td.td-c01(data-aos="fade-down") Nivel del agua
                td.td-c01(data-aos="fade-down") Altura que alcanza el agua en un cauce, canal, depósito o estructura de almacenamiento.
                td.td-c01(data-aos="fade-down") Permite evaluar las condiciones de drenaje y el comportamiento de las fuentes de agua.
    p.mb-0 El análisis de estas variables facilita la toma de decisiones sobre las obras de adecuación del terreno, los sistemas de drenaje y las prácticas de conservación del suelo. Su interpretación, junto con las características topográficas y físicas del terreno, contribuye a planificar las labores agrícolas de acuerdo con las condiciones hídricas del área productiva.
    separador
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Aforos
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img12.png', alt='')
      .col.col-lg-8.col-12.order-lg-2.order-2
        .cajon.c01.p-4.mb-4
          p.mb-0 El aforo es el procedimiento utilizado para determinar el caudal de agua que circula por un cauce, canal, tubería u otra conducción durante un periodo determinado. Esta medición permite conocer la cantidad de agua disponible o transportada y constituye un dato importante para la planificación de sistemas de riego, drenaje y adecuación de terrenos agrícolas.
        p.mb-0 Los aforos pueden realizarse mediante diferentes métodos, de acuerdo con las características del flujo, el tipo de conducción y los instrumentos disponibles.
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12.col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 4.
          span Métodos de aforo
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Método de aforo
                th(data-aos="fade-down")(style= "width: 40%") Descripción
                th(data-aos="fade-down")(style= "width: 40%") Aplicación
            tbody
              tr
                td.td-c01(data-aos="fade-down") Método volumétrico
                td.td-c01(data-aos="fade-down") Consiste en recolectar el agua en un recipiente de volumen conocido y medir el tiempo necesario para llenarlo.
                td.td-c01(data-aos="fade-down") Se utiliza en caudales pequeños, como salidas de tuberías o sistemas de riego.
              tr
                td(data-aos="fade-down") Método velocidad-área
                td(data-aos="fade-down") Determina el caudal mediante la medición de la velocidad del agua y el área de la sección transversal por donde circula.
                td(data-aos="fade-down") Se aplica en canales, quebradas y corrientes de agua.
              tr
                td.td-c01(data-aos="fade-down") Método del flotador
                td.td-c01(data-aos="fade-down") Estima la velocidad del agua mediante el tiempo que tarda un objeto flotante en recorrer una distancia conocida.
                td.td-c01(data-aos="fade-down") Se utiliza para estimaciones de caudal en canales abiertos y corrientes superficiales.
              tr
                td(data-aos="fade-down") Método con vertederos
                td(data-aos="fade-down") Mide el caudal a partir de la altura que alcanza el agua al pasar por una estructura de control.
                td(data-aos="fade-down") Se emplea en canales y sistemas de conducción de agua.
              tr
                td.td-c01(data-aos="fade-down") Método con estructuras aforadoras
                td.td-c01(data-aos="fade-down") Utiliza estructuras diseñadas para relacionar el nivel del agua con el caudal que circula.
                td.td-c01(data-aos="fade-down") Se aplica en sistemas de riego y canales donde se requiere controlar el flujo.
    .row.justify-content-center.mb-0
      .col.col-12
        .cajon.cajon.c02.p-4.mb-0
          p.mb-4 En el método volumétrico, el caudal se calcula mediante la relación entre el volumen de agua recolectado y el tiempo empleado:
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-2
                  .row.justify-content-center.my-0
                    .col-auto
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-4
                        span.fw-bold.me-2.text-dark Q =
                        .fraccion.text-center
                          span.numerador.px-3.fw-bold V
                          span.denominador.px-3.fw-bold t
          p Donde:
          ul.lista-ul.mb-4
            li
              i.lista-ul__vineta
              p.mb-0 Q: caudal, expresado en litros por segundo (L/s) o metros cúbicos por segundo (m³/s).
            li
              i.lista-ul__vineta
              p.mb-0 V: volumen de agua recolectado.
            li
              i.lista-ul__vineta
              p.mb-0 t: tiempo empleado en la recolección.
          p.mb-4 En el método velocidad-área, se utiliza la siguiente expresión:
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-3
                  .row.justify-content-center.my-0
                    .col-12
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-2
                        span.fw-bold.me-2.text-dark Q =
                        .fraccion.text-center
                          span.fw-bold.text-dark A × v
          p Donde:
          ul.lista-ul.mb-4
            li
              i.lista-ul__vineta
              p.mb-0 Q: caudal.
            li
              i.lista-ul__vineta
              p.mb-0 A: área de la sección transversal del flujo.
            li
              i.lista-ul__vineta
              p.mb-0 v: velocidad media del agua.
          p.mb-0 La medición del caudal permite estimar la disponibilidad de agua, evaluar la capacidad de conducción de canales, planificar obras de drenaje y determinar si las estructuras hidráulicas responden a las necesidades del terreno. Esta información contribuye a prevenir encharcamientos, controlar excedentes de agua y mejorar la distribución del recurso hídrico en los sistemas productivos.
    separador
    #t_3_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.4 Obras para la adecuación de terrenos agrícolas
    p Las obras para la adecuación de terrenos agrícolas comprenden intervenciones físicas destinadas a mejorar las condiciones del área productiva, facilitar el manejo del agua, controlar la erosión y favorecer el desarrollo de los cultivos. Su diseño y construcción dependen de las características topográficas, las condiciones del suelo, el comportamiento del agua y los requerimientos del sistema productivo.
    p.mb-4 Entre las principales obras de adecuación se encuentran:
    .tarjeta.tarjeta--bg05.p-md-5.p-4.mb-4
      SlyderA(tipo="b")
        .row.justify-content-center.my-lg-4
          .col-lg-6.mb-4.mb-md-0.order-lg-1.order-2
            h4 Canales de drenaje
            p Estructuras construidas para conducir y evacuar el exceso de agua de los terrenos, evitando encharcamientos y mejorando las condiciones de humedad del suelo.
          .col-lg-6.order-lg-2.order-1
            figure
              img(src='@/assets/curso/temas/t3/img13.png', alt='')
        .row.justify-content-center.my-lg-4
          .col-lg-6.mb-4.mb-md-0.order-lg-1.order-2
            h4 Canales de riego
            p Conductos que permiten transportar y distribuir el agua hacia las áreas de cultivo, facilitando el suministro de acuerdo con las necesidades hídricas de las plantas.
          .col-lg-6.order-lg-2.order-1
            figure
              img(src='@/assets/curso/temas/t3/img14.png', alt='')
        .row.justify-content-center.my-lg-4
          .col-lg-6.mb-4.mb-md-0.order-lg-1.order-2
            h4 Drenes superficiales
            p Zanjas o canales poco profundos que recogen y conducen el agua acumulada en la superficie del terreno, reduciendo el exceso de humedad.
          .col-lg-6.order-lg-2.order-1
            figure
              img(src='@/assets/curso/temas/t3/img15.png', alt='')
        .row.justify-content-center.my-lg-4
          .col-lg-6.mb-4.mb-md-0.order-lg-1.order-2
            h4 Drenes subterráneos
            p Sistemas de tuberías perforadas o estructuras instaladas bajo la superficie que permiten evacuar el exceso de agua del suelo y favorecer su aireación.
          .col-lg-6.order-lg-2.order-1
            figure
              img(src='@/assets/curso/temas/t3/img16.png', alt='')
        .row.justify-content-center.my-lg-4
          .col-lg-6.mb-4.mb-md-0.order-lg-1.order-2
            h4 Terrazas
            p Estructuras construidas en terrenos inclinados para reducir la longitud y el grado de la pendiente, disminuir la velocidad de la escorrentía y controlar la erosión.
          .col-lg-6.order-lg-2.order-1
            figure
              img(src='@/assets/curso/temas/t3/img17.png', alt='')
        .row.justify-content-center.my-lg-4
          .col-lg-6.mb-4.mb-md-0.order-lg-1.order-2
            h4 Bordos y diques
            p Elevaciones de tierra construidas para contener, desviar o controlar el movimiento del agua, prevenir inundaciones y proteger las áreas de cultivo.
          .col-lg-6.order-lg-2.order-1
            figure
              img(src='@/assets/curso/temas/t3/img18.png', alt='')
        .row.justify-content-center.my-lg-4
          .col-lg-6.mb-4.mb-md-0.order-lg-1.order-2
            h4 Nivelación de terrenos
            p Modificación de la superficie del suelo mediante cortes y rellenos para obtener pendientes y cotas definidas, mejorar la distribución del agua y facilitar las labores mecanizadas.
          .col-lg-6.order-lg-2.order-1
            figure
              img(src='@/assets/curso/temas/t3/img19.png', alt='')
        .row.justify-content-center.my-lg-4
          .col-lg-6.mb-4.mb-md-0.order-lg-1.order-2
            h4 Cunetas
            p Canales pequeños construidos junto a caminos, parcelas o áreas de trabajo para recoger y conducir el agua, evitando acumulaciones y protegiendo las vías de acceso.
          .col-lg-6.order-lg-1.order-1
            figure
              img(src='@/assets/curso/temas/t3/img20.png', alt='')
    p La selección de las obras de adecuación requiere considerar aspectos como la pendiente, el tipo de suelo, la capacidad de infiltración, las condiciones de drenaje, la disponibilidad de agua y las características del cultivo. También es necesario evaluar el impacto ambiental, los recursos disponibles y los requerimientos de maquinaria y equipos para su construcción.
    p.mb-0 Una planificación adecuada permite mejorar el manejo del agua, reducir los procesos erosivos, facilitar el tránsito de maquinaria y optimizar las condiciones del terreno para el establecimiento y desarrollo de los cultivos.
    separador
    #t_3_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.5 Equipos de nivelación
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img21.png', alt='')
      .col.col-lg-9.col-12.order-lg-1.order-2
        p.mb-4 Los equipos de nivelación son máquinas e implementos utilizados para modificar y acondicionar la superficie del terreno mediante operaciones de corte, movimiento, distribución y conformación del suelo. Su utilización permite corregir irregularidades, establecer pendientes y facilitar el manejo del agua en las áreas agrícolas.
        .cajon.c02.color-primario.p-4.mb-4
          p.mb-0 La selección de estos equipos depende de las características del terreno, el grado de nivelación requerido, el tipo de suelo, la extensión del área y el nivel de tecnología disponible.
        p.mb-0(data-aos="fade-down") Entre los principales equipos utilizados se encuentran:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col-12.mb-md-0.order-lg-2.order-2.mb-lg-0
        .row.justify-content-center.mb-0
          .col.col-12.col-lg-10
            AcordionA(tipo="b" clase-tarjeta="tarjeta tarjeta-c01")
              .row(titulo="Traílla agrícola")
                .col-lg-6.col-12.mb-0.mb-md-0
                  p.mb-0 Equipo diseñado para cortar, recoger, transportar y distribuir suelo durante las labores de adecuación y nivelación de terrenos. Puede utilizarse para realizar cortes y rellenos en diferentes áreas.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t3/img21.jpg', alt='')
              .row(titulo="Motoconformadora")
                .col-lg-6.col-12.mb-0.mb-md-0
                  p.mb-0 Máquina equipada con una hoja metálica ajustable que permite cortar, desplazar y distribuir material para conformar superficies y establecer pendientes.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t3/img22.jpg', alt='')
              .row(titulo="Topadora o <em>bulldozer</em>")
                .col-lg-6.col-12.mb-0.mb-md-0
                  p.mb-0 Máquina de orugas equipada con una hoja frontal que permite realizar movimientos de tierra, retirar material, rellenar depresiones y efectuar nivelaciones iniciales.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t3/img23.jpg', alt='')
              .row(titulo="Cuchilla niveladora")
                .col-lg-6.col-12.mb-0.mb-md-0
                  p.mb-0 Implemento acoplado a un tractor que permite distribuir y desplazar suelo para corregir irregularidades superficiales y acondicionar el terreno.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t3/img24.jpg', alt='')
              .row(titulo="Rastra niveladora")
                .col-lg-6.col-12.mb-0.mb-md-0
                  p.mb-0 Implemento utilizado para desmenuzar terrones, emparejar la superficie y realizar ajustes superficiales después de otras labores de preparación.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t3/img25.jpg', alt='')
              .row(titulo="Niveladora con sistema GPS o GNSS")
                .col-lg-6.col-12.mb-0.mb-md-0
                  p.mb-0 Sistema de nivelación que utiliza un emisor láser, un receptor y un mecanismo de control para orientar la posición de la hoja niveladora y obtener una superficie con pendientes.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t3/img26.jpg', alt='')
              .row(titulo="Niveladora con sistema")
                .col-lg-6.col-12.mb-0.mb-md-0
                  p.mb-0 Equipo que utiliza información de posicionamiento satelital para orientar las labores de nivelación de acuerdo con un diseño digital del terreno.
                .col-lg-6.col-12.order-lg-2.order-1
                  figure
                    img(src='@/assets/curso/temas/t3/img27.jpg', alt='')
    p.mb-0 La utilización adecuada de estos equipos requiere considerar su capacidad de trabajo, las condiciones del suelo, la configuración de los implementos y los parámetros de nivelación establecidos. Asimismo, es importante realizar los ajustes y el mantenimiento correspondientes para garantizar la precisión de las operaciones y el aprovechamiento eficiente de los recursos.
    separador
    #t_3_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.6 Partes y funcionamiento de los equipos de nivelación
    .row.justify-content-center.mb-4
      .col-lg-8.col-12.order-lg-2.order-2
        .row.mb-0.align-items-strench
          .cajon.c05.px-4.py-5
            .col-lg-1.d-none.d-lg-block.mb-4
              figure
                img(src='@/assets/curso/temas/t3/img29.svg', alt='')
            .col.col-12
              p.mb-0(data-aos="fade-down") Los equipos de nivelación están conformados por diferentes componentes mecánicos, hidráulicos y, en algunos casos, electrónicos, que permiten realizar operaciones de corte, desplazamiento, distribución y conformación del suelo. El conocimiento de sus partes y funcionamiento facilita la selección, configuración, operación y mantenimiento de la maquinaria utilizada en la adecuación de terrenos agrícolas.
      .col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-4
        figure
          img(src='@/assets/curso/temas/t3/img28.jpg', alt='')
    p.mb-4 Aunque la configuración varía según el tipo de máquina o implemento, entre sus componentes principales se encuentran:
    .cajon.cajon.c06.p-5.mb-4
      SlyderB(:datos="datosSlyder")
    p.mb-4 El funcionamiento de los equipos de nivelación se basa en la modificación controlada de la superficie del terreno mediante movimientos de corte, traslado y distribución del suelo. De manera general, el proceso comprende las siguientes operaciones:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
        LineaTiempoD.color-acento-botones.especial
          .row(numero="1" titulo="Preparación y configuración")
            .col-12.mb-4.mb-md-0
              p.mb-0 Se realiza la inspección del equipo, el acople a la máquina y los ajustes de altura, inclinación y profundidad de trabajo.
          .row(numero="2" titulo="Corte del suelo")
            .col-12.mb-4.mb-md-0
              p.mb-0 La cuchilla o elemento de trabajo penetra en la superficie y retira el material necesario para corregir las irregularidades.
          .row(numero="3" titulo="Desplazamiento del material")
            .col-12.mb-4.mb-md-0
              p.mb-0 El suelo removido se transporta o desplaza hacia las zonas que requieren relleno.
          .row(numero="4" titulo="Distribución y conformación")
            .col-12.mb-4.mb-md-0
              p.mb-0 El material se extiende para alcanzar la pendiente y las condiciones de nivelación establecidas.
          .row(numero="5" titulo="Verificación de la superficie")
            .col-12.mb-4.mb-md-0
              p.mb-0 Se comprueba que el terreno cumpla con los parámetros de nivelación definidos para la actividad agrícola.
      .col-lg-3.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img37.jpg', alt='')
    p En los equipos que incorporan tecnología láser o GPS/GNSS, los sistemas de control reciben información de referencia y permiten ajustar la posición de la cuchilla o implemento durante la operación. Esto contribuye a mejorar la precisión de los trabajos y reducir errores en la conformación del terreno.
    p.mb-0 El conocimiento de los componentes y principios de funcionamiento permite realizar una operación adecuada de la maquinaria, prevenir fallas y obtener mejores resultados en las labores de nivelación agrícola.
    separador
    #t_3_7.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.7 Configuración, calibración y ajuste de equipos
    .bloque-texto-g.bloque-texto-g--inverso.bl01.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-up")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img38.jpg')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La configuración, calibración y ajuste de los equipos de nivelación son actividades necesarias para garantizar el funcionamiento adecuado de la maquinaria y obtener resultados acordes con las condiciones del terreno. Estos procedimientos permiten establecer los parámetros de operación, verificar la precisión de los sistemas y adaptar los implementos a los requerimientos de cada labor agrícola.
    p.mb-4 La configuración consiste en establecer los parámetros iniciales de funcionamiento de la máquina o implemento, teniendo en cuenta el tipo de trabajo, las características del terreno y las condiciones de operación. Entre los principales aspectos se encuentran:
    .row.justify-content-center.align-items-center.p-4.mb-4.cajon.c03(data-aos="fade-down")
      .col-lg-9.col-12
        .row.justify-content-center.align-items-stretch
          .col-lg-4.col-md-6.col-12.mb-4.d-flex
            .cajon.c05.px-4.py-5.h-100.w-100
              h5.mb-0(data-aos="fade-down") Selección de la profundidad de trabajo.
          .col-lg-4.col-md-6.col-12.mb-4.d-flex
            .cajon.c05.px-4.py-5.h-100.w-100
              h5.mb-0(data-aos="fade-down") Regulación de la altura y el ángulo de la hoja niveladora.
          .col-lg-4.col-md-6.col-12.mb-4.d-flex
            .cajon.c05.px-4.py-5.h-100.w-100
              h5.mb-0(data-aos="fade-down") Definición de la pendiente y las cotas requeridas.
          .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0.d-flex
            .cajon.c05.px-4.py-5.h-100.w-100
              h5.mb-0(data-aos="fade-down") Configuración de los sistemas hidráulicos.
          .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0.d-flex
            .cajon.c05.px-4.py-5.h-100.w-100
              h5.mb-0(data-aos="fade-down") Selección de los parámetros de operación en los sistemas electrónicos.
          .col-lg-4.col-md-6.col-12.mb-0.d-flex
            .cajon.c05.px-4.py-5.h-100.w-100
              h5.mb-0 Ingreso de información del terreno en los equipos con tecnología láser o GPS/GNSS.
      .col-lg-3.col-4.p-0.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t3/img39.svg', alt='')
    p.mb-4 La calibración consiste en verificar y ajustar los sistemas de medición y control para garantizar que las lecturas y respuestas del equipo correspondan con los parámetros establecidos. En los equipos de nivelación pueden realizarse las siguientes actividades:
    .row.justify-content-center.mb-4
      .col.col-lg-3.col-8.col-md-6.mb-lg-0.mb-3.order-lg-1.order-1
        figure
          img(src='@/assets/curso/temas/t3/img40.png', alt='')
      .col.col-lg-7.col-12.order-lg-2.order-2
        .cajon.c02.p-4
          ul.lista-ul--color.lista-ul.mb-0
            li 
              i.fas.fa-seedling
              p.mb-0 Verificación de los sensores y receptores.
            li 
              i.fas.fa-seedling
              p.mb-0 Comprobación de la señal y funcionamiento de los sistemas láser o GPS/GNSS.
            li 
              i.fas.fa-seedling
              p.mb-0 Revisión de los niveles y referencias de altura.
            li 
              i.fas.fa-seedling
              p.mb-0 Verificación de la respuesta de los sistemas hidráulicos y electrónicos.
            li 
              i.fas.fa-seedling
              p.mb-0 Comprobación de la precisión de los movimientos de la hoja niveladora.
    p.mb-4 El ajuste corresponde a las modificaciones que se realizan en los componentes de la maquinaria para adaptarlos a las condiciones del terreno y mejorar el desempeño durante la operación. Entre los principales ajustes se encuentran:
    .row.justify-content-center.mb-4
      .col.col-lg-10.col-12
        .cajon.c03.p-4
          ul.lista-ul--color.lista-ul.mb-0
            li 
              i.fas.fa-seedling
              p.mb-0 Regulación de la altura, inclinación y orientación de la cuchilla.
            li 
              i.fas.fa-seedling
              p.mb-0 Ajuste de la profundidad de corte.
            li 
              i.fas.fa-seedling
              p.mb-0 Modificación de la velocidad de trabajo.
            li 
              i.fas.fa-seedling
              p.mb-0 Regulación de la presión y respuesta del sistema hidráulico.
            li 
              i.fas.fa-seedling
              p.mb-0 Ajuste de los implementos de acuerdo con las condiciones del suelo.
            li 
              i.fas.fa-seedling
              p.mb-0 Corrección de los parámetros de nivelación cuando se identifican desviaciones durante la operación.
    p Antes de iniciar las labores, es necesario consultar los manuales técnicos del fabricante, inspeccionar los componentes de la maquinaria y comprobar que los sistemas de control funcionen correctamente. También se deben realizar pruebas de operación para verificar los parámetros establecidos y efectuar las correcciones necesarias.
    p.mb-0 La configuración, calibración y ajuste adecuados contribuyen a mejorar la precisión de la nivelación, reducir errores operativos, prevenir daños en los equipos y optimizar el uso de combustible, tiempo y recursos durante las labores agrícolas.
    separador
    #t_3_8.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.8 Mantenimiento de equipos de nivelación
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-3.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t3/img41.svg', alt='')
      .col.col-lg-9.col-12.order-lg-1.order-2
        .cajon.c02.color-primario.p-4.mb-4
          p.mb-0 El mantenimiento de los equipos de nivelación comprende las actividades de inspección, limpieza, lubricación, ajuste y sustitución de componentes, orientadas a conservar la maquinaria en condiciones adecuadas de funcionamiento. Su aplicación permite prevenir fallas, prolongar la vida útil de los equipos y garantizar la seguridad y eficiencia durante las labores agrícolas.
        p.mb-0(data-aos="fade-down") Las actividades de mantenimiento deben realizarse de acuerdo con las recomendaciones del fabricante, las condiciones de operación y la frecuencia de uso de la maquinaria. A continuación, se describen las más significativas:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12.col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 5.
          span Principales actividades de mantenimiento
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Componente o sistema
                th(data-aos="fade-down")(style= "width: 40%") Actividad de mantenimiento
                th(data-aos="fade-down")(style= "width: 40%") Finalidad
            tbody
              tr
                td.td-c01(data-aos="fade-down") Bastidor o chasis
                td.td-c01(data-aos="fade-down") Inspeccionar la estructura, revisar uniones, soldaduras y posibles deformaciones.
                td.td-c01(data-aos="fade-down") Identificar daños que puedan afectar la estabilidad del equipo.
              tr
                td(data-aos="fade-down") Hoja niveladora o cuchilla
                td(data-aos="fade-down") Revisar el desgaste, los bordes de corte, los pernos y los elementos de fijación.
                td(data-aos="fade-down") Conservar la capacidad de corte y distribución del suelo.
              tr
                td.td-c01(data-aos="fade-down") Sistema de enganche
                td.td-c01(data-aos="fade-down") Revisar pasadores, seguros, conexiones y puntos de acople.
                td.td-c01(data-aos="fade-down") Garantizar una conexión segura entre el implemento y la máquina.
              tr
                td(data-aos="fade-down") Sistema hidráulico
                td(data-aos="fade-down") Inspeccionar mangueras, conexiones, cilindros y posibles fugas de aceite.
                td(data-aos="fade-down") Mantener el funcionamiento adecuado de los movimientos hidráulicos.
              tr
                td.td-c01(data-aos="fade-down") Ruedas u orugas
                td.td-c01(data-aos="fade-down") Revisar la presión de los neumáticos, el desgaste y la tensión de las orugas, según corresponda.
                td.td-c01(data-aos="fade-down") Garantizar estabilidad, tracción y desplazamiento adecuado.
              tr
                td(data-aos="fade-down") Sistema de control
                td(data-aos="fade-down") Comprobar los mandos, conexiones eléctricas, pantallas y dispositivos de operación.
                td(data-aos="fade-down") Asegurar la respuesta adecuada de los controles del equipo.
              tr
                td.td-c01(data-aos="fade-down") Sensores y receptores
                td.td-c01(data-aos="fade-down") Limpiar los dispositivos, revisar conexiones y comprobar su funcionamiento.
                td.td-c01(data-aos="fade-down") Mantener la precisión de los sistemas de nivelación de precisión.
              tr
                td(data-aos="fade-down") Elementos de lubricación
                td(data-aos="fade-down") Aplicar lubricantes en articulaciones, rodamientos y puntos indicados por el fabricante.
                td(data-aos="fade-down") Reducir la fricción y el desgaste de los componentes móviles.
    p.mb-4 El mantenimiento de los equipos de nivelación puede clasificarse de acuerdo con el momento en que se realiza y su propósito:
    .row.justify-content-center
      .col-xl-4.col-lg-4.col-md-10.col-12.mb-xl-0
        .crd_hover_txt.mb-4(data-aos="flip-left")(@mouseover="mostrarIndicador = true")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t3/img42.jpg", alt="")
          .crd_hover_txt--body
            h5.t1.mb-3 Mantenimiento preventivo
            h5.t2.mb-2 Mantenimiento preventivo
            p.mb-0 Comprende actividades programadas de inspección, limpieza, lubricación, ajuste y sustitución de piezas para prevenir fallas.
      .col-xl-4.col-lg-4.col-md-10.col-12.mb-xl-0
        .crd_hover_txt.mb-4(data-aos="flip-left")(@mouseover="mostrarIndicador = true")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t3/img43.jpg", alt="")
          .crd_hover_txt--body
            h5.t1.mb-3 Mantenimiento correctivo
            h5.t2.mb-2 Mantenimiento correctivo
            p.mb-0 Consiste en reparar o reemplazar componentes cuando se presenta una falla o daño que afecta el funcionamiento del equipo.
      .col-xl-4.col-lg-4.col-md-10.col-12.mb-xl-0
        .crd_hover_txt.mb-4(data-aos="flip-left")(@mouseover="mostrarIndicador = true")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t3/img44.jpg", alt="")
          .crd_hover_txt--body
            h5.t1.mb-3 Mantenimiento predictivo
            h5.t2.mb-2 Mantenimiento predictivo
            p.mb-0 Utiliza inspecciones, mediciones y seguimiento de las condiciones de funcionamiento para identificar posibles fallas antes de que ocurran.
    p.mb-0 La aplicación de un plan de mantenimiento, junto con el registro de las inspecciones y reparaciones realizadas, permite controlar el estado de la maquinaria, reducir tiempos de inactividad y mejorar la disponibilidad de los equipos para las labores de nivelación agrícola.
    separador
    #t_3_9.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.9 Interpretación de manuales técnicos
    .row.justify-content-center.align-items-strench.mb-4
      .col-lg-9.col-12.order-lg-2.order-2
        .row.mb-0.align-items-strench
          .cajon.c02.px-4.py-5.h-100.w-100
            .col-lg-1.d-none.d-lg-block.mb-3
              figure
                img(src='@/assets/curso/temas/t3/img46.svg', alt='')
            .col.col-12
              p.mb-0(data-aos="fade-down") Los manuales técnicos son documentos elaborados por los fabricantes para proporcionar información sobre las características, instalación, configuración, operación, mantenimiento y seguridad de las máquinas, equipos e implementos agrícolas. Su interpretación permite reconocer los procedimientos establecidos, utilizar adecuadamente los componentes y prevenir fallas durante el desarrollo de las labores de nivelación.
      .col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-4
        figure
          img(src='@/assets/curso/temas/t3/img45.png', alt='')
    p.mb-4 Para realizar una adecuada consulta de estos documentos, es importante identificar sus principales apartados:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12.col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 6.
          span Apartados de los manuales
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Apartado del manual
                th(data-aos="fade-down")(style= "width: 40%") Información que contiene
                th(data-aos="fade-down")(style= "width: 40%") Aplicación en los equipos de nivelación
            tbody
              tr
                td.td-c01(data-aos="fade-down") Características técnicas
                td.td-c01(data-aos="fade-down") Especificaciones, dimensiones, capacidad, potencia y condiciones de funcionamiento.
                td.td-c01(data-aos="fade-down") Identificar las capacidades y limitaciones del equipo.
              tr
                td(data-aos="fade-down") Identificación de componentes
                td(data-aos="fade-down") Descripción de las partes, sistemas y elementos que conforman la máquina.
                td(data-aos="fade-down") Reconocer los componentes y sus funciones.
              tr
                td.td-c01(data-aos="fade-down") Instrucciones de montaje y acople
                td.td-c01(data-aos="fade-down") Procedimientos para instalar, conectar y acoplar los implementos.
                td.td-c01(data-aos="fade-down") Realizar conexiones adecuadas entre el tractor y el equipo de nivelación.
              tr
                td(data-aos="fade-down") Configuración y calibración
                td(data-aos="fade-down") Parámetros y procedimientos para ajustar los sistemas mecánicos, hidráulicos y electrónicos.
                td(data-aos="fade-down") Establecer las condiciones requeridas para la operación.
              tr
                td.td-c01(data-aos="fade-down") Procedimientos de operación
                td.td-c01(data-aos="fade-down") Instrucciones de uso, controles, secuencias de trabajo y recomendaciones.
                td.td-c01(data-aos="fade-down") Operar la maquinaria de acuerdo con las indicaciones del fabricante.
              tr
                td(data-aos="fade-down") Mantenimiento
                td(data-aos="fade-down") Actividades de inspección, limpieza, lubricación, ajustes y sustitución de componentes.
                td(data-aos="fade-down") Conservar los equipos en condiciones adecuadas de funcionamiento.
              tr
                td.td-c01(data-aos="fade-down") Seguridad y advertencias
                td.td-c01(data-aos="fade-down") Riesgos, precauciones, símbolos de seguridad y recomendaciones de protección.
                td.td-c01(data-aos="fade-down") Prevenir accidentes y proteger al operador durante las labores.
              tr
                td(data-aos="fade-down") Solución de problemas
                td(data-aos="fade-down") Fallas frecuentes, posibles causas y acciones correctivas recomendadas.
                td(data-aos="fade-down") Identificar inconvenientes y aplicar procedimientos de revisión.
    p.mb-4 Algunas recomendaciones para la interpretación de manuales técnicos son:
    .row.justify-content-center.mb-4
      .col.col-lg-10.col-12
        .cajon.c03.p-4
          ul.lista-ul--color.lista-ul.mb-0
            li 
              i.fas.fa-seedling
              p.mb-0 Identificar el fabricante, modelo y referencia del equipo para consultar el documento correspondiente.
            li 
              i.fas.fa-seedling
              p.mb-0 Reconocer los símbolos, diagramas, unidades de medida y términos técnicos utilizados.
            li 
              i.fas.fa-seedling
              p.mb-0 Seguir las instrucciones y secuencias establecidas por el fabricante.
            li 
              i.fas.fa-seedling
              p.mb-0 Consultar las advertencias y recomendaciones de seguridad antes de realizar cualquier procedimiento.
            li 
              i.fas.fa-seedling
              p.mb-0 Verificar que los ajustes, lubricantes, repuestos y parámetros utilizados correspondan con las especificaciones del equipo.
            li 
              i.fas.fa-seedling
              p.mb-0 Consultar al personal técnico especializado cuando se presenten procedimientos o fallas que requieran conocimientos específicos.
    p.mb-0 La consulta e interpretación de los manuales técnicos contribuye a realizar una operación segura, ejecutar correctamente los procedimientos de mantenimiento y aprovechar las capacidades de los equipos de nivelación agrícola.
</template>
<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
    datosSlyder: [
      {
        titulo: 'Bastidor o chasis',
        texto:
          'Estructura que soporta los componentes del equipo y proporciona estabilidad durante la operación.',
        imagen: '@/assets/curso/temas/t3/img30.png',
        // leyendaImagen: 'Leyenda_de_la_imagen',
      },
      {
        titulo: 'Hoja niveladora o cuchilla',
        texto:
          'Elemento encargado de cortar, desplazar y distribuir el suelo para corregir irregularidades de la superficie.',
        imagen: '@/assets/curso/temas/t3/img31.png',
        // leyendaImagen: 'Leyenda_de_la_imagen',
      },
      {
        titulo: 'Sistema de enganche',
        texto:
          'Mecanismo que permite acoplar el implemento al tractor u otra máquina.',
        imagen: '@/assets/curso/temas/t3/img32.png',
        // leyendaImagen: 'Leyenda_de_la_imagen',
      },
      {
        titulo: 'Sistema hidráulico',
        texto:
          'Conjunto de cilindros, mangueras y conexiones que permite controlar la posición, altura e inclinación de los componentes móviles.',
        imagen: '@/assets/curso/temas/t3/img33.png',
        // leyendaImagen: 'Leyenda_de_la_imagen',
      },
      {
        titulo: 'Ruedas u orugas',
        texto:
          'Elementos que facilitan el desplazamiento y proporcionan soporte y estabilidad, según el tipo de equipo.',
        imagen: '@/assets/curso/temas/t3/img34.png',
        // leyendaImagen: 'Leyenda_de_la_imagen',
      },
      {
        titulo: 'Sistema de control',
        texto:
          'Mecanismos manuales, hidráulicos o electrónicos utilizados para regular los movimientos y ajustes del equipo.',
        imagen: '@/assets/curso/temas/t3/img35.png',
        // leyendaImagen: 'Leyenda_de_la_imagen',
      },
      {
        titulo: 'Sensores y receptores',
        texto:
          'Componentes incorporados en equipos con tecnología de precisión, encargados de recibir información para controlar la posición del implemento.',
        imagen: '@/assets/curso/temas/t3/img36.png',
        // leyendaImagen: 'Leyenda_de_la_imagen',
      },
    ],
  }),
}
</script>
<style lang="sass"></style>
