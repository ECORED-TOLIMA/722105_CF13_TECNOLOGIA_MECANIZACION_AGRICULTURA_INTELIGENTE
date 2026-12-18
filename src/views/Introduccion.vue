<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    p.mb-4 La preparación de suelos agrícolas constituye una etapa fundamental para el establecimiento y desarrollo de los cultivos, ya que permite adecuar las condiciones del terreno y favorecer el aprovechamiento de los recursos disponibles. Para realizar estas labores de manera eficiente, es necesario considerar las características del suelo, sus condiciones de humedad, el manejo de los residuos vegetales y las técnicas de adecuación y nivelación de terrenos.
    .row.justify-content-center.mb-4
      .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3
        figure
          img(src='@/assets/curso/temas/intro/img01.jpg', alt='')
      .col.col-lg-8.col-12.order-lg-2.order-2
        .cajon.cajon.color-secundario.p-4.mb-4
          p.mb-0 En este componente formativo se abordará la ejecución de labores de preparación del suelo mediante el uso de maquinaria, equipos e implementos agrícolas, incluyendo tecnologías de agricultura de precisión. Asimismo, se estudiarán los criterios técnicos y agroecológicos para evaluar el rendimiento de las labores, identificar fallas y aplicar ajustes y correctivos durante el proceso.
        p(data-aos="fade-down") Finalmente, se reconocerá la importancia de los registros de operación, la elaboración de informes y la implementación de acciones de mejora, con el propósito de optimizar los procesos de preparación de suelos agrícolas, promover el uso eficiente de los recursos y contribuir a la productividad y sostenibilidad de los sistemas agropecuarios.
        p.mb-0 Para complementar la comprensión de los temas abordados, se recomienda acceder al siguiente video.
    .row.justify-content-center.align-items-center.mb-0
      .col-lg-12
        figure
          .video
            iframe(width="560" height="315" src="https://www.youtube.com/embed/Q-1dshVaVUA?si=sBn8vQfcwcEAgY6m" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
</template>
<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>
<style lang="sass"></style>
