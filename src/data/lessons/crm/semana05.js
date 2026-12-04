const IMG = "/images/crm/semana05/";

const semana05 = {
  id: "crm-semana-05",
  courseId: "crm",
  number: 5,

  title: "Comunicación efectiva y automatizada",
  subtitle: "Mensajes persuasivos y plantillas de comunicación en CRM",

  duration: 120,
  breakMinutes: 10,

  objective:
    "Diseñar mensajes comerciales claros, empáticos y personalizados mediante plantillas y campos dinámicos en CRM, fortaleciendo la comunicación, el seguimiento y la fidelización de clientes.",

  challenge: "¿Cómo automatizar la comunicación sin perder el trato humano?",

  project: {
    name: "Sistema de comunicación comercial en CRM",
    description:
      "Diseñar mensajes comerciales persuasivos y plantillas reutilizables para el proyecto CRM desarrollado durante el semestre.",
    deliverable:
      "Cuatro mensajes corregidos, una plantilla personalizada y evidencias de configuración en Bitrix24.",
    restriction:
      "Utilizar contactos ficticios o autorizados. No realizar envíos comerciales masivos durante el laboratorio.",
  },

  schedule: [
    {
      time: "00–10",
      title: "Introducción y desafío",
      minutes: 10,
    },
    {
      time: "10–30",
      title: "Comunicación persuasiva y errores comerciales",
      minutes: 20,
    },
    {
      time: "30–50",
      title: "Taller grupal de comunicación comercial",
      minutes: 20,
    },
    {
      time: "50–60",
      title: "Receso",
      minutes: 10,
    },
    {
      time: "60–80",
      title: "Construcción de plantillas dinámicas",
      minutes: 20,
    },
    {
      time: "80–105",
      title: "Laboratorio práctico en Bitrix24",
      minutes: 25,
    },
    {
      time: "105–115",
      title: "Presentación de resultados",
      minutes: 10,
    },
    {
      time: "115–120",
      title: "Trabajo autónomo y reflexión",
      minutes: 5,
    },
  ],

  rubric: [
    {
      criterion: "Identificación de errores comerciales",
      points: 10,
    },
    {
      criterion: "Corrección de los cuatro mensajes",
      points: 20,
    },
    {
      criterion: "Claridad, empatía, personalización y acción",
      points: 20,
    },
    {
      criterion: "Construcción de plantilla dinámica",
      points: 15,
    },
    {
      criterion: "Configuración y prueba en Bitrix24",
      points: 20,
    },
    {
      criterion: "Evidencias y justificación",
      points: 10,
    },
    {
      criterion: "Reflexión final",
      points: 5,
    },
  ],

  homework: {
    title: "Trabajo autónomo 5: Portafolio de comunicación CRM",

    modality: "Individual",

    delivery: "T5_APELLIDO_NOMBRE.pdf",

    deadline: "Según la fecha establecida en Moodle",

    objective:
      "Construir un portafolio de tres mensajes comerciales personalizados mediante herramientas CRM.",

    instructions: [
      "Crear un mensaje de bienvenida para un nuevo cliente.",
      "Crear un mensaje de seguimiento después de una reunión.",
      "Crear un mensaje de fidelización o agradecimiento.",
      "Utilizar campos dinámicos cuando estén disponibles.",
      "Aplicar claridad, empatía, personalización y acción.",
      "Incluir una captura de cada plantilla.",
      "Explicar brevemente por qué cada mensaje es persuasivo.",
      "Exportar el portafolio en formato PDF.",
      "Subir el documento al aula virtual.",
    ],
  },

  slides: [
    {
      id: 1,
      kind: "cover",
      block: "CRM · SEMANA 05",
      title: "Comunicación efectiva y automatizada",
      subtitle: "Crear mensajes y plantillas automáticas en CRM",
      body: "Construye relaciones comerciales mediante mensajes personalizados y procesos de comunicación eficientes.",
      image: `/public/images/gestion/semana5/Diapositiva_01.png`,
    },

    {
      id: 2,
      kind: "statement",
      block: "INTRODUCCIÓN · 5 MIN",
      title: "Comunicar no es hablar, es conectar",
      accent: "EL CLIENTE ES UNA PERSONA",
      body: "En la semana anterior trabajamos estrategias de fidelización. Ahora aprenderemos a fortalecer esas relaciones mediante una comunicación comercial clara, oportuna y personalizada.",
      quote:
        "Automatizar una conversación no significa dejar de comprender a la persona que recibe el mensaje.",
      question:
        "¿Qué diferencia existe entre informar a un cliente y conectar con él?",
      image: `/public/images/gestion/semana5/Diapositiva_02.png`,
    },

    {
      id: 3,
      kind: "statement",
      block: "DESAFÍO INICIAL · 5 MIN",
      title:
        "¿Cuándo fue la última vez que un mensaje te hizo sentir importante como cliente?",
      accent: "EXPERIENCIA DEL CLIENTE",
      body: "Recuerda una experiencia positiva de atención comercial. Identifica qué elementos del mensaje generaron confianza.",
      quote:
        "Un cliente puede recordar cómo fue tratado incluso después de olvidar lo que compró.",
      question:
        "¿Fue importante el nombre, el tono, la rapidez o la solución recibida?",
      note: "Solicitar la participación de tres estudiantes.",
      image: `/public/images/gestion/semana5/Diapositiva_03.png`,
    },

    {
      id: 4,
      kind: "statement",
      block: "FUNDAMENTOS · 5 MIN",
      title: "¿Qué es comunicación persuasiva?",
      accent: "PERSUADIR NO ES MANIPULAR",
      body: "Es la habilidad de transmitir mensajes que generan confianza y motivan una acción mediante argumentos relevantes, comprensibles y honestos.",
      quote:
        "Un mensaje persuasivo presenta una solución que tiene sentido para el cliente.",
      question: "¿Puede un mensaje ser persuasivo sin ofrecer descuentos?",
      image: `/public/images/gestion/semana5/Diapositiva_04.png`,
    },

    {
      id: 5,
      kind: "table",
      block: "FUNDAMENTOS · 5 MIN",
      title: "Los cuatro pilares de un mensaje efectivo",
      image: `/public/images/gestion/semana5/Diapositiva_05.png`,
      subtitle: "Claridad, empatía, personalización y acción",

      columns: ["Elemento", "Qué significa", "Ejemplo"],

      rows: [
        [
          "Claridad",
          "El mensaje se entiende sin esfuerzo.",
          "Te ofrezco una demostración de 10 minutos para que conozcas cómo organizar tus reportes.",
        ],
        [
          "Empatía",
          "Comprender las necesidades del cliente.",
          "Sabemos que ahorrar tiempo es importante para tu equipo.",
        ],
        [
          "Personalización",
          "Adaptar el mensaje al contexto del cliente.",
          "Hola Santiago, considerando que trabajas con equipos remotos, quiero compartirte esta herramienta.",
        ],
        [
          "Acción",
          "Finalizar con un siguiente paso concreto.",
          "¿Podemos agendar una llamada de 15 minutos esta semana?",
        ],
      ],
    },

    {
      id: 6,
      kind: "table",
      block: "ANÁLISIS · 5 MIN",
      title: "Errores comunes en comunicación comercial",
      image: `/public/images/gestion/semana5/Diapositiva_06.png`,
      columns: ["Error", "Consecuencia", "Ejemplo incorrecto"],

      rows: [
        [
          "Mensajes impersonales",
          "El cliente percibe un envío masivo.",
          "Estimado cliente, ofrecemos nuestros servicios.",
        ],
        [
          "Exceso de tecnicismos",
          "El cliente no comprende el beneficio.",
          "Nuestro sistema integra microservicios y API RESTful.",
        ],
        [
          "Falta de seguimiento",
          "Se pierde una oportunidad comercial.",
          "Enviar una cotización y no volver a contactar.",
        ],
        [
          "Promesas incumplidas",
          "Se deteriora la confianza.",
          "Entregaremos mañana, aunque el plazo no está confirmado.",
        ],
      ],
    },

    {
      id: 7,
      kind: "statement",
      block: "CASO EMPRESARIAL · 5 MIN",
      title: "Amazon: comunicar mediante experiencias",
      accent: "STORYTELLING Y EXPERIENCIA",

      body: "El caso presentado muestra cómo Amazon utiliza mensajes de bienvenida y recursos narrativos para conectar los beneficios de compra con situaciones cotidianas.",
      quote:
        "Una historia puede ayudar al cliente a comprender cómo un producto encaja en su vida.",
      question:
        "¿Cómo adaptarías esta estrategia a los mensajes de bienvenida de tu empresa?",
      note: "Analizar el material audiovisual presentado por el docente.",
      image: `/public/images/gestion/semana5/Diapositiva_07.png`,
    },

    {
      id: 8,
      kind: "crm05-message-correction",
      block: "TALLER GRUPAL · 20 MIN",
      title: "Transforma los mensajes comerciales",
      subtitle: "Identifica errores y construye mensajes persuasivos.",
    },

    {
      id: 9,
      kind: "break",
      block: "RECESO · 10 MIN",
      title: "Descanso",
      subtitle: "Regresamos para construir plantillas CRM.",
    },

    {
      id: 10,
      kind: "statement",
      block: "FUNDAMENTOS TÉCNICOS · 5 MIN",
      title: "Plantillas y campos dinámicos",
      accent: "PERSONALIZACIÓN A ESCALA",
      body: "Una plantilla permite reutilizar una estructura de comunicación. Los campos dinámicos incorporan información del contacto, como su nombre, empresa o fecha de interacción.",
      quote:
        "La plantilla organiza el mensaje; los datos del CRM permiten adaptarlo a cada cliente.",
      question: "¿Qué ocurre si el campo del nombre está vacío?",
      image: `/public/images/gestion/semana5/Diapositiva_10.png`,
    },

    {
      id: 11,
      kind: "crm05-template-builder",
      block: "LABORATORIO INTERACTIVO · 15 MIN",
      title: "Constructor de plantillas personalizadas",
      subtitle: "Diseña un mensaje y comprueba sus campos dinámicos.",
    },

    {
      id: 12,
      kind: "crm05-bitrix-lab",
      block: "LABORATORIO BITRIX24 · 20 MIN",
      title: "Configura tu plantilla en Bitrix24",
      subtitle: "Creación, personalización, prueba y evidencias.",
    },

    {
      id: 13,
      kind: "statement",
      block: "AUTOMATIZACIÓN · 5 MIN",
      title: "Automatizar sin perder el trato humano",
      accent: "EL CONTEXTO IMPORTA",
      body: "Antes de automatizar un mensaje, debemos definir su destinatario, propósito, momento de envío y condiciones para detener el seguimiento.",
      quote:
        "No todos los clientes necesitan recibir el mismo mensaje en el mismo momento.",
      question:
        "¿Qué debería ocurrir si el cliente ya respondió o solicitó no recibir más mensajes?",
      image: `/public/images/gestion/semana5/Diapositiva_13.png`,
    },

    {
      id: 14,
      kind: "present",
      block: "PRESENTACIÓN · 10 MIN",
      title: "Presenta tu estrategia de comunicación",
      subtitle: "Demuestra cómo mejoraste los mensajes.",
      image: `/public/images/gestion/semana5/Diapositiva_14.png`,
      body: "Cada equipo presenta una corrección comercial y demuestra el funcionamiento de su plantilla personalizada.",

      items: [
        "Mensaje original y mensaje corregido.",
        "Justificación de los cambios.",
        "Campos dinámicos utilizados.",
        "Evidencia de la práctica en Bitrix24.",
        "Condiciones para un seguimiento adecuado.",
      ],
    },

    {
      id: 15,
      kind: "homework",
      block: "TRABAJO AUTÓNOMO · 3 MIN",
      title: "Portafolio de tres mensajes efectivos",
      subtitle: "Bienvenida, seguimiento y fidelización.",

      body: "Crear tres plantillas comerciales personalizadas y documentar sus características persuasivas.",

      instructions: [
        "Mensaje de bienvenida.",
        "Mensaje de seguimiento después de una reunión.",
        "Mensaje de fidelización o agradecimiento.",
        "Capturas de las plantillas.",
        "Justificación de cada mensaje.",
        "Entrega: T5_APELLIDO_NOMBRE.pdf",
      ],

      image: `/public/images/gestion/semana5/Diapositiva_15.png`,
    },

    {
      id: 16,
      kind: "statement",
      block: "REFLEXIÓN FINAL · 2 MIN",
      title: "Cada palabra construye confianza",
      accent: "RELACIONES COMERCIALES DURADERAS",
      body: "La comunicación efectiva combina tecnología, conocimiento del cliente y responsabilidad comercial.",
      quote: "Automatiza las tareas repetitivas, no la empatía.",
      question:
        "¿Qué diferencia existe entre un mensaje automatizado y uno que conecta?",
      image: `/public/images/gestion/semana5/Diapositiva_16.png`,
    },
  ],
};

export default semana05;
