export const REVISION_LEGAL = "diciembre de 2026";

export const AVISO_LEGAL =
  "Cálculo de referencia, no constituye asesoría legal.";

export const URL_POLITICA_PRIVACIDAD =
  "https://calculadora-prestaciones-gt.netlify.app/";

export interface TarjetaInformativa {
  titulo: string;
  texto: string;
  articulo: string;
  revision: string;
}

export const TEXTOS_SABIAS_QUE = {
  titulo: "Sabías que...",
  volverMenu: "‹ Menú principal",
  aviso:
    "Reúne las fechas de tu contrato y tus comprobantes de pago antes de empezar un cálculo. Ten a mano tus últimos seis salarios para consultarlos cuando los ingreses en Prestaciones.",
  etiquetaRevision: "Revisado:",
} as const;

export const TARJETAS_SABIAS_QUE: readonly TarjetaInformativa[] = [
  {
    titulo: "La indemnización incluye aguinaldo y bono 14",
    texto:
      "Para calcular la indemnización se toma en cuenta el promedio de lo devengado en los últimos seis meses y la parte proporcional de aguinaldo y bono 14: 1/12 de cada uno por año trabajado.",
    articulo:
      "Código de Trabajo, Art. 82; Decreto 42-92, Art. 4; Decreto 76-78, Art. 9",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Bono 14: período y pago",
    texto:
      "El bono 14 cubre del 1 de julio al 30 de junio y se paga durante la primera quincena de julio. Si la relación laboral termina antes, se paga la parte proporcional del tiempo trabajado en el período.",
    articulo: "Decreto 42-92, Arts. 1, 2 y 3",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Aguinaldo: período y pago",
    texto:
      "El aguinaldo cubre del 1 de diciembre al 30 de noviembre. Se paga 50% en la primera quincena de diciembre y 50% en la segunda quincena de enero; al terminar el contrato se paga la parte proporcional.",
    articulo: "Decreto 76-78, Arts. 1, 2 y 5",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Vacaciones: 15 días por año",
    texto:
      "Por cada año de servicio continuo corresponden 15 días hábiles de vacaciones, es decir 1.25 días por mes. Al terminar el contrato, las vacaciones pendientes se compensan en dinero.",
    articulo: "Código de Trabajo, Arts. 130, 133 y 134",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Horas extras: recargo del 50%",
    texto:
      "Las horas trabajadas fuera de la jornada ordinaria se pagan con un recargo del 50% sobre el valor de la hora ordinaria. La app usa jornada diurna de 8 horas, mixta de 7 y nocturna de 6.",
    articulo: "Código de Trabajo, Art. 121",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Salario líquido: IGSS y bonificación",
    texto:
      "La cuota laboral del IGSS equivale al 4.83% del salario ordinario. La bonificación incentivo de Q. 250.00 mensuales no paga IGSS ni forma parte de la base de las prestaciones.",
    articulo:
      "Ley Orgánica del IGSS (Decreto 295); Decretos 78-89 y 37-2001",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Si no te pagaron bono 14 o aguinaldo",
    texto:
      "Si el empleador no te pagó el bono 14 o el aguinaldo de un año, debe pagarlos junto con la indemnización y las demás prestaciones que correspondan. Al terminar la relación laboral también debe cubrirse la parte proporcional del período en curso.",
    articulo:
      "Decreto 42-92, Arts. 1, 3 y 4; Decreto 76-78, Arts. 1, 5 y 9",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Salario ordinario en Guatemala",
    texto:
      "Revisa tu boleta de pago o contrato: el salario ordinario es el sueldo base devengado por la jornada ordinaria antes de IGSS e ISR, sin sumar la bonificación incentivo de Q. 250.00 ni horas extras.",
    articulo: "Código de Trabajo, Art. 88",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Comisiones regulares como parte del salario ordinario",
    texto:
      "Cuando las comisiones se pactan y se reciben de forma habitual, forman parte del salario ordinario para calcular prestaciones y demás derechos laborales.",
    articulo: "Código de Trabajo, Art. 88, Decreto 1441",
    revision: REVISION_LEGAL,
  },
  {
    titulo: "Tipos de comisiones habituales",
    texto:
      "Las comisiones habituales pueden ser por ventas, cobros o recuperación de cartera, producción o destajo, y bonos por cumplimiento de metas.",
    articulo: "Código de Trabajo, Art. 88; Decreto 1441",
    revision: REVISION_LEGAL,
  },
];

export interface SeccionPolitica {
  titulo: string;
  parrafos: readonly string[];
}

export const POLITICA_PRIVACIDAD = {
  titulo: "Política de Privacidad",
  volverMenu: "‹ Menú principal",
  actualizado: "Última actualización: diciembre de 2026",
  urlPublica: URL_POLITICA_PRIVACIDAD,
  introduccion:
    "Esta política describe cómo maneja la información la aplicación Calculadora de Prestaciones.",
  secciones: [
    {
      titulo: "Datos que ingresas",
      parrafos: [
        "Los datos que escribes en la app (fechas, salarios, horas, vacaciones y el texto que redactes en Contacto) se procesan únicamente en tu dispositivo para mostrar cálculos o preparar un correo.",
        "La app no requiere cuentas ni inicio de sesión, no envía esos datos a un servidor y no los guarda en una base de datos.",
      ],
    },
    {
      titulo: "Cálculos",
      parrafos: [
        "Los resultados se generan localmente con fines referenciales. No constituyen asesoría legal ni sustituyen la revisión de un profesional o de la autoridad laboral.",
      ],
    },
    {
      titulo: "Anuncios",
      parrafos: [
        "Cuando la app muestre anuncios, estos pueden ser provistos por Google AdMob. El proveedor de anuncios puede tratar identificadores del dispositivo y datos de uso conforme a sus propias políticas.",
        "La app no combina los datos que ingresas para tus cálculos con la información de los anuncios.",
      ],
    },
    {
      titulo: "Contacto",
      parrafos: [
        "Al usar la pantalla de Contacto, la app solo prepara un mensaje en tu aplicación de correo. El envío lo decides tú y se rige por los términos de tu proveedor de correo.",
        "No existe un servidor de la app que reciba o almacene tus mensajes.",
      ],
    },
    {
      titulo: "Permisos y seguridad",
      parrafos: [
        "La app no solicita acceso a contactos, ubicación, cámara, micrófono ni almacenamiento para realizar los cálculos.",
        "Como los cálculos no se guardan ni se transmiten, no hay una base de datos de la app que proteger. Cuida el acceso a tu dispositivo y revisa la información antes de enviar un correo.",
      ],
    },
    {
      titulo: "Cambios en esta política",
      parrafos: [
        "Esta política puede actualizarse para reflejar cambios en la app. La fecha de última actualización se muestra en esta pantalla.",
      ],
    },
  ] as readonly SeccionPolitica[],
};

export const CORREO_CONTACTO = "inquisidor720@gmail.com";

export const TEXTOS_CONTACTO = {
  titulo: "Contacto",
  volverMenu: "‹ Menú principal",
  introduccion:
    "Puedes enviarnos tus comentarios o preguntas, y trataremos de responderte a la brevedad.",
  nombre: "Nombre (opcional)",
  nombreMarcador: "Tu nombre",
  correo: "Correo electrónico (opcional)",
  correoMarcador: "nombre@ejemplo.com",
  mensaje: "Mensaje",
  mensajeMarcador: "Escribe tu pregunta o sugerencia",
  enviar: "Enviar mensaje",
  nota: "Se abrirá tu aplicación de correo con el mensaje listo para enviar.",
  asuntoCorreo: "Contacto · Calculadora de Prestaciones",
  errorCorreo:
    "Revisa el formato del correo, por ejemplo nombre@correo.com.",
  errorMensaje: "Escribe tu pregunta o sugerencia.",
  avisoExito:
    "Se abrió tu aplicación de correo con el mensaje listo para enviar.",
  avisoError:
    "No se pudo abrir la aplicación de correo. Tu mensaje no se envió; puedes intentarlo de nuevo.",
} as const;
