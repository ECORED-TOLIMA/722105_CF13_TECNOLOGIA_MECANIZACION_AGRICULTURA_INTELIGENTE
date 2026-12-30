export default {
  global: {
    Name: 'Ejecución, evaluación y mejora de las labores de preparación de suelos agrícolas',
    Description:
      'El componente formativo aborda la ejecución de las labores de preparación de suelos agrícolas, considerando las condiciones de humedad, el manejo de residuos vegetales, la adecuación y nivelación de terrenos, así como la operación de maquinaria, equipos e implementos agrícolas y de agricultura de precisión. Asimismo, contempla la aplicación de medidas de seguridad y salud en el trabajo, la evaluación de las labores realizadas y la implementación de acciones de mejora, de acuerdo con criterios técnicos y agroecológicos.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Labores previas a la preparación del suelo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Labores de prelabranza',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Limpieza del terreno',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Residuos vegetales',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Manejo, incorporación y disposición de residuos vegetales',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo:
              'Usos y alternativas de disposición de los residuos vegetales',
            hash: 't_1_5',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Condiciones de humedad del suelo para la ejecución de labores',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Índices de humedad del suelo',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Saturación del suelo',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Capacidad de campo',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Punto de marchitez permanente',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Condición de suelo seco',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo:
              'Criterios para determinar las condiciones adecuadas de labranza',
            hash: 't_2_6',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Adecuación y nivelación de terrenos agrícolas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Hidrología',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Variables hidrológicas',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Aforos',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Obras para la adecuación de terrenos agrícolas',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Equipos de nivelación',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Partes y funcionamiento de los equipos de nivelación',
            hash: 't_3_6',
          },
          {
            numero: '3.7',
            titulo: 'Configuración, calibración y ajuste de equipos',
            hash: 't_3_7',
          },
          {
            numero: '3.8',
            titulo: 'Mantenimiento de equipos de nivelación',
            hash: 't_3_8',
          },
          {
            numero: '3.9',
            titulo: 'Interpretación de manuales técnicos',
            hash: 't_3_9',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo:
          'Operación de maquinaria, equipos e implementos para la preparación de suelos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo:
              'Equipos e implementos agrícolas para la preparación de suelos',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Equipos e implementos de agricultura de precisión',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Acople de equipos e implementos a la maquinaria agrícola',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Conexiones ISOBUS',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Sistemas de guiado',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo: 'Configuración y calibración de equipos e implementos',
            hash: 't_4_6',
          },
          {
            numero: '4.7',
            titulo: 'Operación y manejo de maquinaria, equipos e implementos',
            hash: 't_4_7',
          },
          {
            numero: '4.8',
            titulo: 'Manejo de archivos de operación',
            hash: 't_4_8',
          },
          {
            numero: '4.9',
            titulo:
              'Mantenimiento y actualización de equipos y sistemas tecnológicos',
            hash: 't_4_9',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo:
          'Seguridad y salud en el trabajo durante la preparación de suelos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Normativa de seguridad y salud en el trabajo',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo:
              'Elementos de protección personal y equipos para la atención de emergencias',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo:
              'Riesgos y medidas preventivas durante la operación de maquinaria agrícola',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo:
              'Matriz de compatibilidad y protocolos de seguridad para las labores mecanizadas',
            hash: 't_5_4',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Evaluación de las labores de preparación del suelo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Rendimiento y eficiencia de las labores mecanizadas',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Determinación del área laborada',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Consumo de combustible',
            hash: 't_6_3',
          },
          {
            numero: '6.4',
            titulo: 'Fallas en la preparación del suelo',
            hash: 't_6_4',
          },
          {
            numero: '6.5',
            titulo: 'Ajustes y correctivos durante la ejecución de las labores',
            hash: 't_6_5',
          },
          {
            numero: '6.6',
            titulo: 'Registros de operación',
            hash: 't_6_6',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo:
          'Implementación de acciones de mejora en la preparación del suelo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Informes de ejecución y evaluación de las labores',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo:
              'Técnicas de análisis para identificar oportunidades de mejora',
            hash: 't_7_2',
          },
          {
            numero: '7.3',
            titulo: 'Acciones y ciclos de mejora',
            hash: 't_7_3',
          },
          {
            numero: '7.4',
            titulo:
              'Evidencias para la implementación y verificación de acciones de mejora',
            hash: 't_7_4',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/722105_CF13_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Aforo',
      significado:
        'Procedimiento utilizado para determinar el caudal de agua que circula por un canal u otra conducción durante un periodo de tiempo.',
    },
    {
      termino: 'Agricultura de precisión',
      significado:
        'Conjunto de tecnologías que permiten gestionar las labores agrícolas mediante información georreferenciada y sistemas de control.',
    },
    {
      termino: 'Calibración',
      significado:
        'Proceso de comprobación y ajuste de los equipos para garantizar la precisión de sus mediciones y funcionamiento.',
    },
    {
      termino: 'Capacidad de campo',
      significado:
        'Contenido de agua que permanece en el suelo después de que el exceso de agua gravitacional ha drenado.',
    },
    {
      termino: 'Compactación',
      significado:
        'Condición en la que las partículas del suelo se comprimen, reduciendo los espacios porosos y dificultando la circulación del agua y el aire.',
    },
    {
      termino: 'Consumo de combustible',
      significado:
        'Cantidad de combustible utilizada por la maquinaria durante la ejecución de una labor agrícola.',
    },
    {
      termino: 'Eficiencia de campo',
      significado:
        'Relación entre el rendimiento real y el rendimiento teórico de una máquina agrícola, expresada generalmente en porcentaje.',
    },
    {
      termino: 'Guiado automático',
      significado:
        'Sistema tecnológico que controla la dirección de la maquinaria agrícola para seguir trayectorias previamente establecidas.',
    },
    {
      termino: 'Hidrología',
      significado:
        'Ciencia que estudia la distribución, circulación y comportamiento del agua en la superficie terrestre, el subsuelo y la atmósfera.',
    },
    {
      termino: 'Implemento agrícola',
      significado:
        'Equipo que se acopla a un tractor o máquina para realizar actividades como arado, rastrillado, subsolado y nivelación.',
    },
    {
      termino: 'ISOBUS',
      significado:
        'Estándar de comunicación basado en la norma ISO 11783 que facilita el intercambio de información entre tractores, implementos y dispositivos agrícolas compatibles.',
    },
    {
      termino: 'Labranza',
      significado:
        'Conjunto de operaciones mecánicas realizadas para modificar las condiciones físicas del suelo y adecuarlo para el establecimiento de los cultivos.',
    },
    {
      termino: 'Nivelación',
      significado:
        'Proceso de adecuación de la superficie del terreno mediante movimientos y distribución de suelo para alcanzar las pendientes y elevaciones requeridas.',
    },
    {
      termino: 'PHVA',
      significado:
        'Ciclo de mejora continua compuesto por cuatro etapas: planear, hacer, verificar y actuar.',
    },
  ],
  referencias: [
    {
      referencia:
        'Brouwer, C., Goffeau, A., & Heibloem, M. (1985). Irrigation water management: Training manual No. 1 - Introduction to irrigation. Food and Agriculture Organization of the United Nations.',
      link: 'https://www.fao.org/4/r4082e/r4082e00.htm',
    },
    {
      referencia: 'Congreso de Colombia. (1979). Ley 9 de 1979.',
      link: 'https://www.minsalud.gov.co/Normatividad_Nuevo/LEY%200009%20DE%201979.pdf',
    },
    {
      referencia: 'Congreso de Colombia. (2012). Ley 1562 de 2012.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=48365',
    },
    {
      referencia:
        'International Organization for Standardization. (2017). Tractors and machinery for agriculture and forestry - Serial control and communications data network - Part 1: General standard for mobile data communication (ISO 11783-1:2017).',
      link: '',
    },
    {
      referencia:
        'Ministerio de Trabajo y Seguridad Social. (1979). Resolución 2400 de 1979.',
      link: '',
    },
    {
      referencia: 'Ministerio de Trabajo. (2015). Decreto 1072 de 2015.',
      link: '',
    },
    {
      referencia: 'Ministerio de Trabajo. (2019). Resolución 0312 de 2019.',
      link: '',
    },
    {
      referencia:
        'USDA, Natural Resources Conservation Service. (2008). Soil quality indicators.',
      link: 'https://www.nrcs.usda.gov/sites/default/files/2022-10/nrcs142p2_051590.pdf',
    },
    {
      referencia:
        'USDA, Natural Resources Conservation Service. (2011). National agronomy manual (4th ed.).',
      link: 'https://www.nrcs.usda.gov/sites/default/files/2022-10/National-Agronomy-Manual.pdf',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez ',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción ',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Álvaro Puentes Molina',
          cargo: 'Instructor técnico',
          centro: 'Centro Agropecuario La Granja - Regional Tolima',
        },
        {
          nombre: 'Viviana Esperanza Herrera Quiñonez',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Juan Daniel Polanco Muñoz',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Sebastian Trujillo Afanador',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Gilberto Junior Rodríguez Rodríguez',
          cargo: 'Animador y productor multimedia',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Jorge Eduardo Rueda Peña',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Javier Mauricio Oviedo',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia Creative Commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
