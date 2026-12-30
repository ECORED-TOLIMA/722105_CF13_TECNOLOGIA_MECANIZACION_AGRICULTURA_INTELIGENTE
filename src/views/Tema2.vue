<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Condiciones de humedad del suelo para la ejecución de labores
    p.mb-4 La humedad del suelo es un factor determinante en la ejecución de las labores de preparación agrícola, debido a que influye en sus propiedades físicas, la resistencia que ofrece al paso de la maquinaria y el comportamiento de los implementos durante la operación. Una condición de humedad inadecuada puede dificultar el trabajo, aumentar el consumo de combustible, afectar la estructura del suelo y generar compactación.
    .row.justify-content-center.mb-0
      .col-12.col-lg-10
        .bloque-texto-g.bl01.p-3.p-sm-4.p-md-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img01.jpg')})`}"
          )
          .bloque-texto-g__texto.p-4
            p.mb-0 Para realizar las labores de preparación de manera eficiente, es necesario reconocer los diferentes estados de humedad del suelo y comprender sus características. Esta información permite establecer criterios técnicos para determinar el momento oportuno de la labranza, seleccionar los equipos e implementos apropiados y favorecer la conservación de la estructura y las condiciones productivas del suelo.
    separador
    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Índices de humedad del suelo
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t2/img42.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        p.mb-4 La humedad del suelo corresponde a la cantidad de agua que se encuentra almacenada en sus poros. Su contenido varía de acuerdo con las características del suelo, la textura, la estructura, la profundidad, las condiciones climáticas y el aporte de agua proveniente de la lluvia o el riego.
        .cajon.c01.p-4.mb-4
          p.mb-0 La determinación de la humedad permite conocer la cantidad de agua presente en el suelo y reconocer sus condiciones antes de realizar las labores agrícolas. Para ello, se utilizan diferentes índices que expresan el contenido de agua en relación con la masa o el volumen de suelo.
        p.mb-0 El contenido de humedad puede expresarse principalmente de dos maneras:
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.c02.p-4.mb-0
          .row.align-items-center.mb-4(data-aos="flip-down")
            .col-auto.pe-0(style="z-index:2")
              figure
                img(src='@/assets/curso/ico.svg', style="width: 57px" ,alt='').m-auto
            .col-lg-auto.col-9.titulo01(style="z-index:1")
              .p-3
                h3.mb-0.ms-0 A) Humedad gravimétrica
          p.mb-4 Indica la relación entre la masa de agua contenida en una muestra de suelo y la masa del suelo seco. Se expresa generalmente como porcentaje y se calcula mediante la siguiente fórmula:
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-2
                  .row.justify-content-center.my-0
                    .col-auto
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-4
                        span.fw-bold.me-2.text-dark H<sub>g</sub> =
                        .fraccion.text-center
                          span.numerador.px-3.fw-bold M<sub>h</sub> - M<sub>s</sub>
                          span.denominador.px-3.fw-bold M<sub>s</sub>
                        span.fw-bold.ms-2.text-dark &times; 100
          p Donde:
          ul.lista-ul.mb-4
            li
              i.lista-ul__vineta
              p.mb-0 H<sub>g</sub>: humedad gravimétrica (%).
            li
              i.lista-ul__vineta
              p.mb-0 M<sub>h</sub>: masa del suelo húmedo.
            li
              i.lista-ul__vineta
              p.mb-0 M<sub>s</sub>: masa del suelo seco.
          p.mb-4 Por ejemplo: una muestra de suelo húmedo tiene una masa de 120 g y, después de secarse, su masa es de 100 g.
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-3
                  .row.justify-content-center.my-0
                    .col-12
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-2
                        span.fw-bold.me-2.text-dark H<sub>g</sub> =
                        .fraccion.text-center
                          span.numerador.px-3.fw-bold 120 - 100
                          span.denominador.px-3.fw-bold 100
                        span.fw-bold.ms-2.text-dark &times; 100
                    .col-12
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-2
                        span.fw-bold.text-dark H<sub>g</sub> = 20%
          p.mb-0 Esto significa que la muestra contiene 20 g de agua por cada 100 g de suelo seco.
    .row.justify-content-center.mb-4
      .col.col-12
        .cajon.cajon.c02.p-4.mb-0
          .row.align-items-center.mb-4(data-aos="flip-down")
            .col-auto.pe-0(style="z-index:2")
              figure
                img(src='@/assets/curso/ico.svg', style="width: 57px" ,alt='').m-auto
            .col-lg-auto.col-9.titulo01(style="z-index:1")
              .p-3
                h3.mb-0.ms-0 B) Humedad volumétrica
          p.mb-4 Expresa la relación entre el volumen de agua presente en el suelo y el volumen total de la muestra. Se representa generalmente como porcentaje y se calcula mediante la siguiente fórmula:
          .row.justify-content-center.mb-4
            .col.col-12.col-lg-10
              .cajon.c03.p-4.h-100.w-100
                .tarjeta.tarjeta--blanca.px-4.py-2
                  .row.justify-content-center.my-0
                    .col-auto
                      .formula-box.d-flex.align-items-center.flex-wrap.justify-content-center.p-4
                        span.fw-bold.me-2.text-dark H<sub>v</sub> =
                        .fraccion.text-center
                          span.numerador.px-3.fw-bold V<sub>a</sub>
                          span.denominador.px-3.fw-bold V<sub>s</sub>
                        span.fw-bold.ms-2.text-dark &times; 100
          p Donde:
          ul.lista-ul.mb-4
            li
              i.lista-ul__vineta
              p.mb-0 H<sub>v</sub>: humedad volumétrica (%).
            li
              i.lista-ul__vineta
              p.mb-0 V<sub>a</sub>: volumen de agua.
            li
              i.lista-ul__vineta
              p.mb-0 V<sub>s</sub>: volumen total de la muestra de suelo.
          p.mb-0 Este índice permite conocer qué proporción del volumen del suelo está ocupada por agua. También puede expresarse como una lámina de agua en milímetros por metro de profundidad del suelo. 
    p Los índices de humedad permiten comparar las condiciones del suelo y apoyar la toma de decisiones sobre las labores agrícolas. Su interpretación debe relacionarse con las características del terreno y con el comportamiento del suelo durante la operación de la maquinaria.
    p.mb-4 En la preparación mecanizada, conocer la humedad del suelo ayuda a:
    .row.justify-content-center.mb-4
      .col-12.col-lg-10
        .cajon.c03.p-4.h-100.w-100
          .row.justify-content-center
            .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
              figure
                img(src='@/assets/curso/temas/t2/img02.svg', alt='')
            .col.col-lg-8.col-12.order-lg-1.order-2
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Identificar condiciones de exceso o déficit de humedad.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Reconocer si el suelo presenta condiciones que pueden dificultar la labranza.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Prevenir problemas asociados con la compactación y el deterioro de la estructura.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Seleccionar los equipos e implementos adecuados.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Favorecer el uso eficiente de la maquinaria y el combustible.
    .row.justify-content-center.align-items-center.mb-0
      .col.col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t2/img03.svg', alt='')
      .col.col-lg-9.col-12.order-lg-2.order-2
        p.mb-4 Es importante tener en cuenta que un mismo contenido de humedad puede producir comportamientos diferentes según la textura y la estructura del suelo. Por esta razón, los índices de humedad deben complementarse con la observación de las condiciones del terreno y la evaluación de su estado físico antes de iniciar las labores.
        .cajon.c05.p-4.mb-0
          p.mb-0 Los principales estados de humedad que se consideran en el suelo son la saturación, la capacidad de campo, el punto de marchitez permanente y la condición de suelo seco.
    separador
    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Saturación del suelo
    p.mb-4 La saturación del suelo es el estado en el que prácticamente todos los espacios porosos se encuentran ocupados por agua, desplazando el aire que normalmente circula entre las partículas del suelo. Esta condición puede presentarse después de lluvias intensas, inundaciones o aplicaciones excesivas de agua mediante sistemas de riego.
    .bloque-texto-g.bl01.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img04.jpg')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Cuando el suelo alcanza la saturación, el agua ocupa tanto los poros grandes como los pequeños. En estas condiciones, el exceso de agua comienza a desplazarse hacia las capas inferiores por efecto de la gravedad, proceso conocido como drenaje o percolación. La velocidad de este movimiento depende de factores como la textura, la estructura, la compactación y las condiciones de drenaje del terreno.
    p.mb-4 Las características de un suelo saturado son:
    .row.justify-content-strench.mb-4
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img05.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 Prácticamente todos los poros están llenos de agua.
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img06.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 Presenta muy poco aire disponible en los espacios porosos.
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img07.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 Puede presentarse agua libre sobre la superficie o encharcamientos.
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img08.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 Al tomar una muestra y presionarla con la mano, puede liberar agua.
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img09.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 Presenta condiciones de baja aireación que pueden afectar el desarrollo de las raíces.
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img10.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 Puede dificultar el tránsito y la operación de maquinaria agrícola.
    p.mb-4 La ejecución de labores agrícolas en suelos saturados puede ocasionar diferentes dificultades, tanto en el terreno como en el funcionamiento de la maquinaria:
    .row.justify-content-center.mb-4
      .col-12.col-lg-10
        .cajon.c03.p-4.h-100.w-100
          .row.justify-content-center
            .colcol-12
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-3 <b>Compactación</b>: el tránsito de maquinaria pesada puede comprimir el suelo húmedo y reducir el espacio poroso.
                li 
                  i.fas.fa-seedling
                  p.mb-3 <b>Deformación del terreno</b>: el paso de las ruedas o los implementos puede producir huellas profundas, hundimientos y alteraciones de la superficie.
                li 
                  i.fas.fa-seedling
                  p.mb-3 <b>Dificultades de tracción</b>: las ruedas pueden presentar deslizamiento, lo que disminuye la eficiencia de la operación.
                li 
                  i.fas.fa-seedling
                  p.mb-3 <b>Adherencia del suelo</b>: el material puede pegarse a los implementos, dificultando su funcionamiento y aumentando la resistencia al avance.
                li 
                  i.fas.fa-seedling
                  p.mb-0 <b>Deterioro de la estructura</b>: la labranza en condiciones de exceso de humedad puede generar terrones compactos y afectar la distribución de los agregados del suelo.
    p Cuando el terreno presenta condiciones de saturación, se recomienda aplazar las labores mecanizadas hasta que el exceso de agua haya drenado y el suelo alcance condiciones apropiadas de humedad. También es importante identificar posibles problemas de drenaje, evitar el tránsito innecesario de maquinaria y evaluar la consistencia del terreno antes de iniciar las operaciones.
    p.mb-4 La saturación no debe confundirse con la capacidad de campo. En la primera, prácticamente todos los poros están ocupados por agua; en la segunda, parte del agua ha drenado por gravedad y los poros grandes comienzan a contener aire. Esta diferencia es fundamental para determinar el momento adecuado de realizar las labores agrícolas.
    figure.mb-0
      img(src='@/assets/curso/temas/t2/img11.png', alt='') 
    .cajon.c01.p-4.mb-4
      p.mb-0 Después de varios días de lluvia, un lote agrícola presenta charcos y el suelo se encuentra muy blando. Al ingresar con un tractor, las ruedas se hunden y dejan huellas profundas. En estas condiciones, realizar labores de preparación puede generar compactación y deterioro de la estructura del suelo. Por ello, es necesario esperar a que el exceso de agua drene y evaluar nuevamente las condiciones del terreno.
    p.mb-0 Un suelo saturado no presenta condiciones adecuadas para la mayoría de las labores mecanizadas de preparación, por lo que es necesario evaluar su humedad antes de permitir el ingreso de maquinaria.
    separador
    #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.3 Capacidad de campo
    .row.justify-content-center.mb-4
      .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
        figure
          img(src='@/assets/curso/temas/t2/img12.svg', alt='')
      .col.col-lg-11.col-12.order-lg-2.order-2
        p.mb-0 La capacidad de campo es la cantidad de agua que permanece retenida en el suelo después de que el exceso de agua ha drenado por acción de la gravedad. Esta condición se presenta luego de que un suelo ha sido humedecido completamente y ha transcurrido un periodo de drenaje, que puede variar según la textura, la estructura y las características del terreno. Durante este proceso, los poros de mayor tamaño liberan parte del agua y permiten nuevamente la circulación del aire, mientras que los poros más pequeños conservan humedad.
    p.mb-4 Las características de un suelo en capacidad de campo son:
    .row.justify-content-center.mb-4
      .row.justify-content-center
        .col.col-lg-4.col-8.col-md-6.mb-lg-0.mb-3.order-lg-2.order-1
          figure
            img(src='@/assets/curso/temas/t2/img13.svg', alt='')
        .col.col-lg-8.col-12.order-lg-1.order-2
          .cajon.c03.p-4
            ul.lista-ul--color.lista-ul.mb-0
              li 
                i.fas.fa-seedling
                p.mb-0 Ha perdido gran parte del agua que drenaba libremente por gravedad.
              li 
                i.fas.fa-seedling
                p.mb-0 Conserva humedad en sus poros, especialmente en los de menor tamaño.
              li 
                i.fas.fa-seedling
                p.mb-0 Presenta agua disponible para la absorción de las raíces.
              li 
                i.fas.fa-seedling
                p.mb-0 Mantiene una proporción de aire y agua en sus espacios porosos.
              li 
                i.fas.fa-seedling
                p.mb-0 No presenta las condiciones de encharcamiento propias de un suelo saturado.
              li 
                i.fas.fa-seedling
                p.mb-0 Su contenido de humedad depende de la textura, la estructura y la materia orgánica.
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t2/img14.png', alt='')
      .col.col-lg-8.col-12.order-lg-2.order-2
        .cajon.c02.color-primario.p-4.mb-4
          p.mb-0 Conocer la capacidad de campo permite comprender cómo se comporta el agua en el suelo y establecer criterios para evaluar las condiciones antes de realizar las labores de preparación. Cuando el suelo conserva una humedad apropiada, puede presentar mejores condiciones de consistencia y trabajabilidad, lo que facilita la acción de los implementos agrícolas.
        p.mb-4 Sin embargo, alcanzar la capacidad de campo no significa que todos los suelos estén automáticamente en condiciones óptimas para la labranza. Es necesario considerar la textura, la estructura, el tipo de implemento y la humedad real del terreno.
        p.mb-0 Entre los aspectos que deben tenerse en cuenta se encuentran:
    .row.justify-content-center
      .col-xl-4.col-lg-4.col-md-10.col-12.mb-xl-0
        .crd_hover_txt.mb-4(data-aos="flip-left")(@mouseover="mostrarIndicador = true")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t2/img15.jpg", alt="")
          .crd_hover_txt--body
            h5.t1.mb-3 Consistencia del suelo
            h5.t2.mb-2 Consistencia del suelo
            p.mb-0 Permite reconocer si el terreno presenta condiciones adecuadas para ser trabajado sin generar deformaciones excesivas.
      .col-xl-4.col-lg-4.col-md-10.col-12.mb-xl-0
        .crd_hover_txt.mb-4(data-aos="flip-left")(@mouseover="mostrarIndicador = true")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t2/img16.jpg", alt="")
          .crd_hover_txt--body
            h5.t1.mb-3 Resistencia al paso de los implementos
            h5.t2.mb-2 Resistencia al paso de los implementos
            p.mb-0 Influye en la fuerza de tracción que requiere la maquinaria durante la operación.
      .col-xl-4.col-lg-4.col-md-10.col-12.mb-xl-0
        .crd_hover_txt.mb-4(data-aos="flip-left")(@mouseover="mostrarIndicador = true")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t2/img17.jpg", alt="")
          .crd_hover_txt--body
            h5.t1.mb-3 Formación de terrones
            h5.t2.mb-2 Formación de terrones
            p.mb-0 Una humedad inadecuada puede favorecer la formación de terrones grandes y dificultar la preparación del terreno.
      .col-xl-4.col-lg-4.col-md-10.col-12.mb-xl-0
        .crd_hover_txt.mb-4(data-aos="flip-left")(@mouseover="mostrarIndicador = true")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t2/img18.jpg", alt="")
          .crd_hover_txt--body
            h5.t1.mb-3 Compactación
            h5.t2.mb-2 Compactación
            p.mb-0 Trabajar el suelo cuando presenta exceso de humedad puede ocasionar deformaciones y compactación por el tránsito de maquinaria.
      .col-xl-4.col-lg-4.col-md-10.col-12.mb-xl-0
        .crd_hover_txt.mb-4(data-aos="flip-left")(@mouseover="mostrarIndicador = true")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/temas/t2/img19.jpg", alt="")
          .crd_hover_txt--body
            h5.t1.mb-3 Eficiencia de la operación
            h5.t2.mb-2 Eficiencia de la operación
            p.mb-0 Seleccionar el momento adecuado para realizar la labranza contribuye al aprovechamiento de la maquinaria y al uso eficiente del combustible.
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-10.col-12
        .cajon.c04.p-4.mb-0
          .row.justify-content-center.align-items-center
            .col.col-lg-auto.col-6.col-md-6.order-lg-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t2/img20.svg', alt='')
            .col.col-lg-10.col-12.order-lg-2.order-2
              p.mb-4 Después de una lluvia, un terreno permanece húmedo durante un periodo de tiempo. A medida que el exceso de agua drena hacia las capas inferiores, el suelo conserva parte de la humedad en sus poros. Cuando alcanza la capacidad de campo, presenta una condición diferente a la saturación, pues ya no contiene el exceso de agua que se desplaza libremente por gravedad.
              p.mb-0 Antes de iniciar la preparación mecanizada, el operario debe comprobar la consistencia y la humedad del terreno para determinar si las condiciones permiten trabajar sin afectar su estructura.
    p.mb-0 La capacidad de campo representa una condición de retención de agua después del drenaje gravitacional. Su reconocimiento ayuda a evaluar la humedad del suelo y a tomar decisiones sobre el momento oportuno para realizar las labores agrícolas.
    separador
    #t_2_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.4 Punto de marchitez permanente
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t2/img21.png', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        .cajon.c04.p-4.mb-4
          p.mb-0 El punto de marchitez permanente (PMP) es el nivel de humedad del suelo en el que las plantas ya no pueden absorber suficiente agua para satisfacer sus necesidades y se marchitan de manera irreversible. Esta condición se presenta cuando el agua restante se encuentra retenida con tanta fuerza en las partículas del suelo que las raíces no pueden extraerla.
        p.mb-4 Cuando el suelo alcanza este punto, las plantas pierden su capacidad de mantener la turgencia de sus tejidos y no logran recuperarse, incluso cuando se encuentran en un ambiente con alta humedad, si no reciben nuevamente agua a través del suelo.
        p.mb-0 Las características de un suelo en el punto de marchitez permanente son:
    .row.justify-content-center.mb-4
      .col-12.col-lg-10
        .cajon.c03.p-4.h-100.w-100
          .row.justify-content-center
            .col.col-lg-3.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
              figure
                img(src='@/assets/curso/temas/t2/img22.svg', alt='')
            .col.col-lg-9.col-12.order-lg-2.order-2
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Presenta un contenido de humedad muy bajo.
                li 
                  i.fas.fa-seedling
                  p.mb-0 El agua restante se encuentra fuertemente retenida por las partículas del suelo.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Las raíces tienen dificultades para absorber el agua disponible.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Las plantas presentan marchitez persistente y pérdida de turgencia.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Al tacto, el suelo puede sentirse casi seco o ligeramente húmedo.
                li 
                  i.fas.fa-seedling
                  p.mb-0 La disponibilidad de agua para el crecimiento de los cultivos es prácticamente nula.
    p.mb-4 Cuando el suelo se aproxima al punto de marchitez permanente, las plantas experimentan estrés hídrico, lo que puede afectar sus procesos fisiológicos y su desarrollo. Entre los principales efectos se encuentran:
    .row.justify-content-center.mb-4
      .row.justify-content-center
        .col.col-lg-4.col-8.col-md-6.mb-lg-0.mb-3.order-lg-2.order-1
          figure
            img(src='@/assets/curso/temas/t2/img23.jpg', alt='')
        .col.col-lg-6.col-12.order-lg-1.order-2
          .cajon.c03.p-4
            ul.lista-ul--color.lista-ul.mb-0
              li 
                i.fas.fa-seedling
                p.mb-0 Marchitez de hojas y tallos.
              li 
                i.fas.fa-seedling
                p.mb-0 Disminución del crecimiento y desarrollo vegetal.
              li 
                i.fas.fa-seedling
                p.mb-0 Reducción de la actividad fotosintética.
              li 
                i.fas.fa-seedling
                p.mb-0 Dificultad para absorber nutrientes disueltos en el agua.
              li 
                i.fas.fa-seedling
                p.mb-0 Disminución de la productividad de los cultivos.
              li 
                i.fas.fa-seedling
                p.mb-0 En casos severos, pérdida irreversible de las plantas.
    p Las condiciones de humedad también influyen en el comportamiento del suelo durante las operaciones mecanizadas. Cuando el terreno presenta un contenido de agua muy bajo, puede aumentar su dureza y resistencia a la penetración de los implementos, especialmente en suelos arcillosos y compactados.
    p.mb-4 Esta condición puede ocasionar:
    .row.justify-content-center.mb-4
      .row.justify-content-center
        .col.col-lg-4.col-8.col-md-6.mb-lg-0.mb-3.order-lg-1.order-1
          figure
            img(src='@/assets/curso/temas/t2/img24.jpg', alt='')
        .col.col-lg-6.col-12.order-lg-2.order-2
          .cajon.c03.p-4
            ul.lista-ul--color.lista-ul.mb-0
              li.mb-3 
                i.fas.fa-seedling
                p.mb-0 Mayor resistencia al avance de los implementos.
              li.mb-3 
                i.fas.fa-seedling
                p.mb-0 Incremento de la fuerza de tracción requerida por la maquinaria.
              li.mb-3 
                i.fas.fa-seedling
                p.mb-0 Formación de terrones grandes y difíciles de desintegrar.
              li.mb-3 
                i.fas.fa-seedling
                p.mb-0 Mayor consumo de combustible durante las labores.
              li.mb-3
                i.fas.fa-seedling
                p.mb-0 Dificultades para obtener una preparación uniforme del terreno.
    p.mb-4 Por esta razón, es importante evaluar las condiciones de humedad antes de iniciar las labores de preparación y evitar trabajar el suelo cuando presente condiciones extremas de sequedad que dificulten la operación.
    .bloque-texto-g.bloque-texto-g--inverso.bl01.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-up")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img25.jpg')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 En un cultivo que ha permanecido durante un periodo prolongado sin recibir lluvias ni riego, el suelo pierde progresivamente su humedad debido a la evaporación y a la absorción de agua por las raíces. Cuando alcanza el punto de marchitez permanente, las plantas presentan marchitez irreversible y el agua que permanece en el suelo ya no puede ser aprovechada por ellas.
    p.mb-4 La capacidad de campo y el punto de marchitez permanente representan dos límites importantes para comprender la disponibilidad de agua en el suelo. La diferencia entre ambos determina el intervalo de humedad aprovechable por las plantas, como se presenta a continuación:
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col-lg-10.col-12
        .titulo-sexto.color-acento-contenido
          h5 Figura 1.
          span Relación entre el agua disponible para las plantas y la capacidad de campo según el tipo de suelo
      .row.justify-content-center
        .col-10
          figure.desktop
            img(src='@/assets/curso/temas/t2/img26.svg', alt='La figura 1 presenta la relación entre el contenido de agua del suelo y su textura. Identifica la capacidad de campo, el punto de marchitez permanente, el agua disponible para las plantas, el agua no disponible y la pérdida de agua por drenaje.')
      .col-12
        figure.movil
          img.mb-4(src='@/assets/curso/temas/t2/img27.svg', alt='La figura 1 presenta la relación entre el contenido de agua del suelo y su textura. Identifica la capacidad de campo, el punto de marchitez permanente, el agua disponible para las plantas, el agua no disponible y la pérdida de agua por drenaje.')
          .col-auto
            a.anexo.mb-5(:href="obtenerLink('/downloads/Figura 1.pdf')" target="_blank")
              .anexo__icono
                img(src="@/assets/bullets/icono-pdf.svg")
              .anexo__texto
                p Anexo. Relación entre el agua disponible para las plantas y la capacidad de campo según el tipo de suelo
    p.mb-0 El punto de marchitez permanente representa el límite inferior del agua aprovechable por las plantas. Su reconocimiento permite comprender los efectos del déficit hídrico y la importancia de conservar condiciones adecuadas de humedad en los sistemas productivos agrícolas.
    separador
    #t_2_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.5 Condición de suelo seco
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t2/img28.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-1.order-2
        p.mb-4 La condición de suelo seco se presenta cuando el contenido de agua en el suelo es bajo debido a la pérdida de humedad por evaporación, transpiración de las plantas y ausencia de aportes suficientes de agua mediante lluvias o riego. En este estado, el agua disponible para las plantas disminuye y las partículas del suelo pueden presentar una mayor cohesión, lo que influye en su consistencia y resistencia al trabajo de los implementos agrícolas.
        .cajon.c04.p-4.mb-0
          .row.justify-content-center
            .col.col-lg-auto.col-6.col-md-6.order-lg-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t2/img29.svg', alt='')
            .col.col-lg-10.col-12.order-lg-2.order-2
              p.mb-0 El comportamiento del suelo seco depende de sus características físicas, especialmente de la textura y la estructura. Por ejemplo, los suelos arenosos tienden a perder agua con mayor rapidez, mientras que los suelos arcillosos pueden endurecerse considerablemente cuando disminuye su contenido de humedad.
    p.mb-4 Las características de un suelo seco son:
    .row.justify-content-center.mb-4
      .col-12.col-lg-10
        .cajon.c03.p-4.h-100.w-100
          .row.justify-content-center
            .col.col-lg-3.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3
              figure
                img(src='@/assets/curso/temas/t2/img30.svg', alt='')
            .col.col-lg-9.col-12.order-lg-1.order-2
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Presenta bajo contenido de humedad.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Su superficie puede tener una apariencia suelta, polvorienta o agrietada, según el tipo de suelo.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Puede presentar mayor dureza y resistencia a la penetración de los implementos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Los suelos arcillosos pueden formar terrones duros y compactos.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Disminuye la disponibilidad de agua para las raíces de las plantas.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Puede aumentar la susceptibilidad del suelo a la erosión por acción del viento.
    p.mb-4 La ejecución de labores agrícolas en condiciones de baja humedad puede incrementar la dificultad de preparación del terreno y afectar el rendimiento de la maquinaria. Entre los principales efectos se encuentran:
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-10.position-relative.mb-4.mb-lg-0
        .crd.crd--avatarHorizontal.crd--first.py-3.mb-0
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/img31.svg", alt="alt").img60
            .col
              p.mb-0 <b>Mayor resistencia al laboreo</b>: el suelo puede ofrecer mayor oposición al corte y desplazamiento de los implementos.
        .crd.crd--avatarHorizontal.py-3.mb-0
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/img32.svg", alt="alt").img60
            .col
              p.mb-0 <b>Formación de terrones</b>: especialmente en suelos arcillosos, la labranza puede generar bloques de gran tamaño que dificultan la preparación del terreno.
        .crd.crd--avatarHorizontal.py-3.mb-0
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/img33.svg", alt="alt").img60
            .col
              p.mb-0 <b>Incremento del consumo de combustible</b>: la maquinaria puede requerir mayor fuerza de tracción para realizar las operaciones.
        .crd.crd--avatarHorizontal.py-3.mb-0
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/img34.svg", alt="alt").img60
            .col
              p.mb-0 <b>Desgaste de los implementos</b>: el trabajo sobre suelos endurecidos puede aumentar el esfuerzo mecánico y el desgaste de las piezas.
        .crd.crd--avatarHorizontal.py-3.mb-0
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/img35.svg", alt="alt").img60
            .col
              p.mb-0 <b>Dificultad para obtener una preparación uniforme</b>: las condiciones de sequedad pueden afectar la calidad de la superficie y el tamaño de los agregados obtenidos.
    p Antes de iniciar las operaciones mecanizadas, es necesario evaluar el grado de humedad, la dureza y la consistencia del terreno. Cuando el suelo presenta condiciones extremas de sequedad, especialmente si está endurecido, puede ser conveniente esperar la llegada de lluvias o realizar un riego controlado, cuando sea viable, para favorecer condiciones apropiadas de humedad.
    p.mb-4 También es importante seleccionar los implementos de acuerdo con las características del suelo, ajustar la profundidad de trabajo y evitar realizar operaciones innecesarias que incrementen el consumo de combustible o deterioren su estructura.
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-10.col-12
        .cajon.c04.p-4.mb-0
          .row.justify-content-center
            .col.col-lg-auto.col-6.col-md-6.order-lg-2.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t2/img36.svg', alt='')
            .col.col-lg-10.col-12.order-lg-1.order-2
              p.mb-0 En un terreno agrícola que ha permanecido varias semanas sin recibir lluvias, la superficie puede presentar grietas y los primeros centímetros del suelo pueden encontrarse endurecidos. Al ingresar con un tractor y un implemento de labranza, se requiere mayor esfuerzo para penetrar y trabajar el terreno, lo que puede incrementar el consumo de combustible y favorecer la formación de terrones grandes.
    p.mb-0 Las condiciones de suelo seco pueden aumentar la resistencia al laboreo y dificultar la preparación mecanizada. Por ello, es necesario evaluar la humedad y las características físicas del terreno antes de seleccionar el momento y los equipos para realizar las labores agrícolas.
    separador
    #t_2_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.6 Criterios para determinar las condiciones adecuadas de labranza
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/t2/img37.png', alt='')
      .col.col-lg-8.col-12.order-lg-2.order-2
        p.mb-3 Determinar el momento adecuado para realizar las labores de labranza es fundamental para garantizar una preparación eficiente del suelo y evitar su deterioro. Para ello, es necesario evaluar el contenido de humedad, la textura, la estructura y la consistencia del terreno, así como las condiciones ambientales y los requerimientos de la maquinaria agrícola.
        .cajon.c04.p-4.mb-0
          p.mb-0 Un suelo con humedad apropiada para la labranza debe presentar una consistencia que permita el trabajo de los implementos sin generar deformaciones excesivas, compactación o formación de terrones difíciles de desintegrar. Por esta razón, antes de iniciar las operaciones mecanizadas, se deben considerar diferentes criterios técnicos que permitan establecer si el terreno está en condiciones de ser trabajado.
    p.mb-4 Los principales criterios para determinar las condiciones de labranza son:
    .row.justify-content-center.align-items-center.mb-4(data-aos="flip-up")
      .col-lg-10.col-12.mb-lg-0
        LineaTiempoD.color-acento-botones.especial
          .row(numero="1" titulo="Contenido de humedad del suelo")
            .col-12.mb-4.mb-md-0
              p Es uno de los factores más importantes para determinar el momento de realizar la labranza. Se debe identificar si el suelo presenta exceso, disponibilidad adecuada o déficit de humedad:
              ul.lista-ul.mb-4
                li
                  i.lista-ul__vineta
                  p.mb-0 Cuando está saturado, puede presentar adherencia a los implementos, hundimiento de las ruedas y compactación.
                li
                  i.lista-ul__vineta
                  p.mb-0 Cuando tiene una humedad apropiada, puede desintegrarse con mayor facilidad durante el trabajo mecánico.
                li
                  i.lista-ul__vineta
                  p.mb-0 Cuando está demasiado seco, puede ofrecer mayor resistencia a la penetración de los implementos y favorecer la formación de terrones.
          .row(numero="2" titulo="Textura del suelo")
            .col-12.mb-4.mb-md-0
              p La proporción de arena, limo y arcilla influye en la retención de agua, la consistencia y la facilidad para realizar las labores agrícolas. Se presenta en:
              ul.lista-ul.mb-4
                li
                  i.lista-ul__vineta
                  p.mb-0 Suelos arenosos: presentan drenaje rápido y menor cohesión entre sus partículas.
                li
                  i.lista-ul__vineta
                  p.mb-0 Suelos francos: generalmente ofrecen condiciones favorables para la labranza cuando tienen una humedad apropiada.
                li
                  i.lista-ul__vineta
                  p.mb-0 Suelos arcillosos: retienen mayor cantidad de agua y pueden presentar alta adherencia cuando están húmedos y mayor dureza cuando están secos.
          .row(numero="3" titulo="Consistencia y estructura del suelo")
            .col-12.mb-4.mb-md-0
              p.mb-0 Se debe evaluar la facilidad con la que el suelo puede desintegrarse y conservar una estructura adecuada durante las operaciones. Un suelo con condiciones favorables para la labranza tiende a desmenuzarse sin formar bloques excesivamente grandes ni convertirse en una masa pegajosa. También es importante identificar zonas compactadas que puedan dificultar la penetración de los implementos.
          .row(numero="4" titulo="Condiciones de transitabilidad del terreno")
            .col-12.mb-4.mb-md-0
              p.mb-0 Antes de ingresar con maquinaria agrícola, es necesario evaluar la capacidad del terreno para soportar el tránsito de los equipos sin generar hundimientos, huellas profundas o compactación. Se deben considerar la humedad, la pendiente, las características de la superficie y el peso de la maquinaria que se utilizará.
          .row(numero="5" titulo="Tipo de labor e implementos agrícolas")
            .col-12.mb-4.mb-md-0
              p.mb-0 La selección del momento adecuado también depende de la operación que se va a realizar y de las características de los equipos. Por ejemplo, las labores de arado, rastrillado, cincelado y nivelación requieren condiciones específicas de humedad y consistencia. Por esta razón, se deben considerar la profundidad de trabajo, el tipo de implemento, la potencia del tractor y las condiciones del terreno.
          .row(numero="6" titulo="Condiciones climáticas")
            .col-12.mb-4.mb-md-0
              p.mb-0 Las lluvias, la temperatura, la radiación solar y la evaporación influyen en los cambios de humedad del suelo. Por ello, es importante considerar el comportamiento del clima antes de programar las labores mecanizadas.
    p.mb-4 La evaluación puede realizarse mediante observación directa, pruebas manuales y herramientas de medición. Estos métodos permiten reconocer las condiciones del terreno y apoyar la toma de decisiones antes de iniciar la labranza.
    .row.justify-content-center.mb-4(data-aos="flip-up")
      .col.col-12.col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 2.
          span Métodos para evaluar la humedad y las condiciones del suelo
        .tabla-a.color-acento-contenido
          table
            thead
              tr
                th(data-aos="fade-down")(style= "width: 20%") Método
                th(data-aos="fade-down")(style= "width: 50%") Descripción
                th(data-aos="fade-down")(style= "width: 30%") Utilidad
            tbody
              tr
                td.td-c01(data-aos="fade-down") Evaluación visual
                td.td-c01(data-aos="fade-down") Consiste en observar el color, la presencia de agua superficial, las grietas y las condiciones generales del terreno.
                td.td-c01(data-aos="fade-down") Permite identificar condiciones evidentes de exceso o déficit de humedad.
              tr
                td(data-aos="fade-down") Prueba manual de consistencia
                td(data-aos="fade-down") Consiste en tomar una porción de suelo y presionarla con los dedos para reconocer su cohesión, plasticidad y facilidad de desintegración.
                td(data-aos="fade-down") Ayuda a identificar si el suelo está demasiado húmedo, seco o presenta una consistencia apropiada.
              tr
                td.td-c01(data-aos="fade-down") Medición de humedad gravimétrica
                td.td-c01(data-aos="fade-down") Se determina mediante el pesaje del suelo húmedo y seco después de un proceso de secado controlado.
                td.td-c01(data-aos="fade-down") Permite calcular el contenido de humedad del suelo.
              tr
                td(data-aos="fade-down") Sensores de humedad
                td(data-aos="fade-down") Son dispositivos electrónicos que permiten estimar el contenido de agua del suelo mediante diferentes principios de medición.
                td(data-aos="fade-down") Facilitan el seguimiento de la humedad en diferentes profundidades y sectores del terreno.
    p.mb-4 Una práctica sencilla consiste en tomar una pequeña porción de suelo y presionarla con la mano para reconocer su comportamiento, de la siguiente manera:
    .row.justify-content-strench.mb-4
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img38.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 <b>Suelo demasiado húmedo</b>: se adhiere a los dedos, conserva una consistencia pegajosa y puede liberar agua al ejercer presión.
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img39.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 <b>Suelo con humedad intermedia</b>: puede formar un agregado al presionarlo, pero se desintegra con relativa facilidad al manipularlo.
      .col-lg-4.col-12
        figure.mb-0
          img(src='@/assets/curso/temas/t2/img40.jpg', alt='') 
        .cajon.c01.p-4.mb-4
          p.mb-0 <b>Suelo demasiado seco</b>: se desmorona con facilidad o presenta una consistencia dura y compacta, dependiendo de su textura.
    p Esta prueba es orientativa y debe complementarse con la evaluación de las características del terreno, ya que el comportamiento varía según la textura y la estructura del suelo.
    p.mb-4 Antes de realizar la preparación mecanizada del terreno, es conveniente:
    .row.justify-content-center.mb-4
      .col-12.col-lg-10
        .cajon.c03.p-4.h-100.w-100
          .row.justify-content-center
            .col.col-12
              ul.lista-ul--color.lista-ul.mb-0
                li 
                  i.fas.fa-seedling
                  p.mb-0 Evaluar la humedad del suelo en diferentes sectores del lote.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Identificar zonas con encharcamiento, compactación o condiciones de sequedad excesiva.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Reconocer la textura y consistencia del terreno.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Seleccionar los implementos de acuerdo con las características del suelo y la labor requerida.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Comprobar que el terreno permita el tránsito seguro de la maquinaria.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Evitar operaciones cuando las condiciones de humedad puedan generar compactación o deterioro de la estructura.
                li 
                  i.fas.fa-seedling
                  p.mb-0 Ajustar la profundidad y los parámetros de operación de los equipos según las condiciones encontradas.
    .row.justify-content-center.align-items-center.mb-4
      .col.col-lg-10.col-12
        .cajon.c04.p-4.mb-0
          .row.justify-content-center.align-items-center
            .col.col-lg-auto.col-6.col-md-6.order-lg-1.mb-lg-0.mb-3.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t2/img41.svg', alt='')
            .col.col-lg-10.col-12.order-lg-2.order-2
              p.mb-4 Un operario debe realizar la preparación mecanizada de un lote destinado al establecimiento de un cultivo. Antes de ingresar con el tractor, realiza una evaluación de la humedad en diferentes sectores del terreno. Identifica que algunas zonas presentan exceso de agua, mientras que otras tienen una consistencia adecuada y permiten que el suelo se desintegre con facilidad al manipularlo.
              p.mb-0 A partir de esta evaluación, decide aplazar las labores en las áreas húmedas y programar la operación cuando el terreno alcance condiciones apropiadas. De esta manera, evita daños en la estructura del suelo y favorece el rendimiento de la maquinaria.
    p.mb-0 Determinar las condiciones adecuadas de labranza requiere evaluar la humedad, la textura, la consistencia y la transitabilidad del suelo. Una decisión oportuna permite mejorar la eficiencia de las operaciones mecanizadas y contribuir a la conservación del recurso suelo.
</template>
<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>
<style lang="sass">
.crd--avatarHorizontal
  position: relative
  padding-right: 2rem
  padding-left: 1.5rem
  background-color: transparent // Para que mande el fondo del pseudo-elemento ::before
  & > *
    position: relative
  h5
    color: #12263F
  p
    margin-bottom: 0
  &::before
    position: absolute
    content: ''
    top: 0
    right: 0
    width: calc(100% - 40px) // Ajuste correcto del ancho restando el espacio del avatar
    height: 100%
    background-color: #EEFFDB // Tono verde claro base para las tarjetas intermedias
  &:nth-child(even)::before
    background-color: #F8EDD3 !important // Color par (Beige)
  @media (max-width: 1000px)
    padding-right: 1.5rem
    &::before
      width: 100%
.crd--first
  &::before
    border-top-left-radius: 25px
.crd--last
  &::before
    border-bottom-left-radius: 25px
</style>
