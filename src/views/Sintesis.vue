<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p El componente formativo aborda las labores previas a la preparación del suelo, considerando la prelabranza, la limpieza del terreno y el manejo, incorporación y disposición de residuos vegetales. Asimismo, desarrolla los criterios para determinar las condiciones adecuadas de humedad, la adecuación y nivelación de terrenos agrícolas, y el uso, configuración, calibración y mantenimiento de maquinaria, equipos e implementos para la preparación de suelos, incluidos los sistemas de agricultura de precisión. También contempla la aplicación de normas de seguridad y salud en el trabajo, la evaluación del rendimiento y la eficiencia de las labores mecanizadas, el control del área trabajada y del consumo de combustible, así como la identificación de fallas y la aplicación de ajustes y correctivos. Finalmente, comprende el registro y análisis de los resultados, la elaboración de informes y la implementación y verificación de acciones de mejora para optimizar los procesos de preparación del suelo agrícola.
    .row.justify-content-center
      .col-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg", alt="En la síntesis se presentan las labores previas a la preparación del suelo, las condiciones de humedad, la adecuación y nivelación de terrenos agrícolas, y la operación de maquinaria, equipos e implementos. También se incluyen los aspectos relacionados con la seguridad y salud en el trabajo, la evaluación de las labores mecanizadas y la implementación de acciones de mejora para optimizar los procesos de preparación del suelo agrícola.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis
</template>
<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>
<style lang="sass"></style>
