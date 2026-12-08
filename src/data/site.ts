// Datos del negocio: se editan aquí y se actualizan en toda la web.

export const site = {
  url: "https://nightstage.es",
  name: "NIGHTSTAGE",
  displayName: "NIGHT STAGE",
  tagline: "DJ para eventos en Madrid",
  phone: "685 221 949",
  phoneHref: "tel:+34685221949",
  phoneInternational: "+34685221949",
  whatsappNumber: "34685221949",
  email: "info@nightstage.es",
  streetAddress: "Calle de Alcántara, 19",
  addressLocality: "Madrid",
  addressRegion: "Comunidad de Madrid",
  postalCode: "28006",
  mapsReviewsUrl:
    "https://www.google.com/maps/place/NIGHT+STAGE/@40.4275766,-3.6765617,17z/data=!4m8!3m7!1s0xd422956ba086689:0x50c9273485d0b549!8m2!3d40.4275725!4d-3.6739868!9m1!1b1!16s%2Fg%2F11z0yqvgtg?authuser=0&entry=ttu",
  mapsProfileUrl: "https://maps.google.com/?cid=5821227099889907017",
  // Valoración del perfil de Google Maps (8/12/2026). Actualizar a mano si cambia.
  googleRating: "5,0",
  googleReviewCount: 13,
  ogImage: "/og-image.jpg",
  heroPoster: "/hero-poster.jpg",
} as const;

// Datos del titular para el aviso legal y la política de privacidad.
export const owner = {
  name: "Julio de Santa Ana Reina",
  nif: "02571396L",
  address: "Calle de Alcántara 19, 6º izquierda, 28006 Madrid",
  email: site.email,
  phone: site.phone,
  activity: "Servicios de DJ, sonido, iluminación y producción de eventos",
} as const;

export const fullAddress = `${site.streetAddress}, ${site.postalCode} ${site.addressLocality}`;
export const emailHref = `mailto:${site.email}`;

export function whatsappHref(message = "Hola, me gustaría consultar disponibilidad para un evento.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  group: "dj" | "tecnica";
  eyebrow: string;
  title: string;
  copy: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  includes: { title: string; text: string }[];
  steps: string[];
  faqs: Faq[];
};

const reservar = `Llama al ${site.phone}, escribe por WhatsApp o a ${site.email} con la fecha, el lugar y el tipo de evento. Te confirmamos la disponibilidad y te preparamos una propuesta.`;

const precio = `El precio depende de la fecha, el lugar, las horas de servicio, el aforo y el sonido y la iluminación necesarios. Cuéntanos tu evento y te preparamos un presupuesto a medida.`;

export const services: Service[] = [
  {
    slug: "dj-bodas-madrid",
    group: "dj",
    eyebrow: "Bodas",
    title: "DJ para bodas en Madrid",
    copy: "Ceremonia, cóctel, cena y fiesta con una sesión pensada para acompañar cada tramo del día.",
    metaTitle: "DJ para bodas en Madrid | NIGHTSTAGE",
    metaDescription: `DJ para bodas en Madrid: ceremonia, cóctel, cena y baile con sonido e iluminación profesional. Consulta disponibilidad para tu fecha: ${site.phone}.`,
    h1: "DJ para bodas en Madrid",
    intro:
      "Una boda tiene momentos muy distintos y cada uno pide una música diferente. NIGHTSTAGE prepara la sesión con vosotros y se encarga del sonido y de la iluminación para que solo tengáis que disfrutar.",
    includes: [
      {
        title: "Ceremonia y cóctel",
        text: "Música de ambiente y sonido claro para que se oiga todo bien, desde la entrada hasta el primer brindis.",
      },
      {
        title: "Cena",
        text: "Volumen cuidado para que se pueda conversar, con los momentos clave del evento coordinados.",
      },
      {
        title: "Baile y fiesta",
        text: "Selección adaptada a vuestros invitados: edades, estilos y la energía que queráis en la pista.",
      },
      {
        title: "Sonido e iluminación",
        text: "Equipo dimensionado según el espacio y el aforo, con escenas de luz para la entrada, el primer baile y el cierre.",
      },
    ],
    steps: [
      "Nos contáis la fecha, el lugar y el plan del día",
      "Preparamos la lista con vuestros imprescindibles y lo que no queréis que suene",
      "Revisamos el espacio y los horarios para dimensionar sonido e iluminación",
      "Montamos con tiempo y cuidamos la pista hasta el cierre",
    ],
    faqs: [
      { question: "¿Cuánto cuesta un DJ para una boda en Madrid?", answer: precio },
      {
        question: "¿Podemos elegir las canciones?",
        answer:
          "Sí. Preparamos la sesión con vuestras canciones imprescindibles y las que no queréis que suenen.",
      },
      {
        question: "¿Trabajáis en fincas, hoteles y restaurantes?",
        answer:
          "Sí, en Madrid capital y alrededores. Revisamos el espacio y el horario para ajustar el montaje.",
      },
      { question: "¿Cómo reservo mi fecha?", answer: reservar },
    ],
  },
  {
    slug: "dj-eventos-empresa-madrid",
    group: "dj",
    eyebrow: "Empresa",
    title: "DJ para eventos corporativos",
    copy: "Ambientación elegante para cenas, presentaciones, networking y celebraciones de equipo en Madrid.",
    metaTitle: "DJ para eventos de empresa en Madrid | NIGHTSTAGE",
    metaDescription: `DJ y sonido para eventos corporativos en Madrid: cenas de empresa, presentaciones, networking y celebraciones de equipo. Pide propuesta: ${site.phone}.`,
    h1: "DJ para eventos de empresa en Madrid",
    intro:
      "Un evento de empresa necesita música y sonido que acompañen sin robar protagonismo. NIGHTSTAGE adapta la sesión al formato, al público y al horario de tu evento.",
    includes: [
      {
        title: "Cenas y fiestas de empresa",
        text: "Música para cada tramo: recepción, cena y pista, con la energía que encaje con tu equipo o tus clientes.",
      },
      {
        title: "Presentaciones y networking",
        text: "Ambientación discreta y sonido claro para que el evento fluya.",
      },
      {
        title: "Celebraciones de equipo",
        text: "Aniversarios, cierres de año y encuentros de empresa, en salas, hoteles o espacios privados.",
      },
      {
        title: "Sonido e iluminación",
        text: "Montaje ajustado al espacio y al aforo, con iluminación de ambiente que respete la imagen de tu marca.",
      },
    ],
    steps: [
      "Nos cuentas el formato, el aforo y el horario del evento",
      "Preparamos la música y los tiempos con tu agenda",
      "Dimensionamos sonido e iluminación para el espacio",
      "Nos encargamos del montaje y del cierre",
    ],
    faqs: [
      { question: "¿Cuánto cuesta un DJ para un evento de empresa en Madrid?", answer: precio },
      {
        question: "¿Podéis emitir factura a la empresa?",
        answer: `Sí, emitimos factura. Escríbenos a ${site.email} con los datos fiscales de tu empresa.`,
      },
      {
        question: "¿Trabajáis en salas, hoteles y oficinas?",
        answer:
          "Sí, en Madrid capital y alrededores. Ajustamos el equipo al espacio y al horario disponible para el montaje.",
      },
      { question: "¿Cómo pido una propuesta?", answer: reservar },
    ],
  },
  {
    slug: "dj-fiestas-privadas-madrid",
    group: "dj",
    eyebrow: "Celebraciones",
    title: "DJ para fiestas privadas",
    copy: "Cumpleaños, comuniones y celebraciones con música adaptable por edades, energía y estilo.",
    metaTitle: "DJ para fiestas privadas en Madrid | NIGHTSTAGE",
    metaDescription: `DJ para cumpleaños, comuniones y fiestas privadas en Madrid, con sonido e iluminación. Consulta disponibilidad y precio: ${site.phone}.`,
    h1: "DJ para fiestas privadas en Madrid",
    intro:
      "Cumpleaños, comuniones, aniversarios o una fiesta con amigos: la música tiene que funcionar para todos los que estáis. NIGHTSTAGE ajusta estilos, edades y energía al ambiente de tu celebración.",
    includes: [
      {
        title: "Cumpleaños y aniversarios",
        text: "Sesión pensada para quien celebra y para sus invitados, con los temas que no pueden faltar.",
      },
      {
        title: "Comuniones y fiestas familiares",
        text: "Música adaptable por edades, con volumen y horarios que encajen con una celebración familiar.",
      },
      {
        title: "Fiestas en espacios privados",
        text: "Terrazas, salones, fincas o locales: dimensionamos el equipo según el espacio.",
      },
      {
        title: "Sonido e iluminación",
        text: "Potencia ajustada al aforo y luces de ambiente para que la pista tenga presencia visual.",
      },
    ],
    steps: [
      "Nos cuentas qué celebras, dónde y cuántos sois",
      "Preparamos música y tiempos según edades y estilos",
      "Ajustamos sonido e iluminación al espacio",
      "Cuidamos la pista hasta el final de la fiesta",
    ],
    faqs: [
      { question: "¿Cuánto cuesta un DJ para una fiesta privada en Madrid?", answer: precio },
      {
        question: "¿Se puede mezclar música para distintas edades?",
        answer:
          "Sí. Preparamos la sesión para que funcione con invitados de distintas edades y vamos adaptando el estilo a lo que pida la pista.",
      },
      {
        question: "¿Ponéis el equipo de sonido e iluminación?",
        answer:
          "Sí. El servicio incluye cabina DJ, sonido adaptado al espacio e iluminación de ambiente.",
      },
      { question: "¿Cómo consulto disponibilidad?", answer: reservar },
    ],
  },
  {
    slug: "alquiler-sonido-iluminacion-madrid",
    group: "tecnica",
    eyebrow: "Alquiler técnico",
    title: "Alquiler de sonido e iluminación",
    copy: "Equipo de audio, iluminación, efectos, vídeo e infraestructura para tu evento.",
    metaTitle: "Alquiler de sonido e iluminación en Madrid | NIGHTSTAGE",
    metaDescription: `Alquiler de sonido, iluminación, pantallas LED y efectos para eventos en Madrid, con técnico y montaje si lo necesitas. Pide presupuesto: ${site.phone}.`,
    h1: "Alquiler de sonido e iluminación en Madrid",
    intro:
      "Tanto si necesitas solo el material como si prefieres que nos ocupemos de todo, NIGHTSTAGE alquila equipo de audio, iluminación, vídeo e infraestructura para eventos en Madrid y alrededores.",
    includes: [
      {
        title: "Audio",
        text: "PA, monitores, micrófonos inalámbricos, in-ear, mesas de sonido y cabinas DJ.",
      },
      {
        title: "Iluminación",
        text: "Cabezas móviles, wash, beam, PAR LED, hazer y máquinas de humo.",
      },
      {
        title: "Efectos FX",
        text: "Confeti, CO2, chispas frías, humo bajo y máquina de espuma.",
      },
      {
        title: "Vídeo e infraestructura",
        text: "Pantallas LED, TVs, proyectores, cámaras y switchers, además de truss, tarimas, cableado y corriente.",
      },
    ],
    steps: [
      "Nos cuentas el tipo de evento, el espacio y el aforo",
      "Te proponemos el equipo necesario, con técnico si lo quieres",
      "Acordamos montaje, horarios y recogida",
      "Montamos y comprobamos todo antes del evento",
    ],
    faqs: [
      { question: "¿Cuánto cuesta alquilar sonido e iluminación en Madrid?", answer: precio },
      {
        question: "¿Qué equipo se puede alquilar?",
        answer:
          "Audio, iluminación, efectos, pantallas y vídeo, e infraestructura como truss, tarimas y cableado. Dinos qué necesitas y te preparamos el presupuesto.",
      },
      {
        question: "¿Se puede contratar también el técnico y el montaje?",
        answer:
          "Sí. Podemos incluir técnicos de sonido, iluminación o vídeo y encargarnos del montaje y el desmontaje.",
      },
      { question: "¿Cómo pido un presupuesto?", answer: reservar },
    ],
  },
  {
    slug: "produccion-tecnica-eventos-madrid",
    group: "tecnica",
    eyebrow: "Producción técnica",
    title: "Producción técnica de eventos",
    copy: "Sonido, iluminación, vídeo y escenario con un equipo técnico que monta, opera y desmonta.",
    metaTitle: "Producción técnica de eventos en Madrid | NIGHTSTAGE",
    metaDescription: `Producción técnica de eventos en Madrid: técnicos de sonido, iluminación y vídeo, stage manager y montaje de escenario. Pide presupuesto: ${site.phone}.`,
    h1: "Producción técnica de eventos en Madrid",
    intro:
      "Un evento se nota cuando todo suena, se ve y funciona a su hora. NIGHTSTAGE pone el equipo técnico, con sonido, iluminación, vídeo y escenario, para que tú te ocupes de tus invitados.",
    includes: [
      {
        title: "Sonido",
        text: "Técnicos de sonido FOH y de monitores e in-ear, ajuste de PA, mesas digitales y sonorización de conciertos, bodas y eventos corporativos.",
      },
      {
        title: "Iluminación",
        text: "Técnico de iluminación, diseño y programación de shows, operación en directo y diseño visual de escena.",
      },
      {
        title: "Vídeo y pantallas",
        text: "Técnicos de LED y procesadores, visuales para DJs, realización multicámara, videowall y streaming de eventos.",
      },
      {
        title: "Escenario y producción",
        text: "Stage manager, coordinación técnica y regiduría, montaje y desmontaje y producción integral del evento.",
      },
    ],
    steps: [
      "Nos cuentas el formato del evento, el espacio y el horario",
      "Definimos las necesidades técnicas y el equipo humano",
      "Montamos y probamos antes de que lleguen los invitados",
      "Operamos durante el evento y desmontamos al terminar",
    ],
    faqs: [
      { question: "¿Cuánto cuesta la producción técnica de un evento en Madrid?", answer: precio },
      {
        question: "¿Qué incluye la producción técnica?",
        answer:
          "Equipo humano y material de sonido, iluminación, vídeo y escenario, con coordinación técnica, montaje y desmontaje. Se ajusta a cada evento.",
      },
      {
        question: "¿Trabajáis en conciertos, bodas y eventos de empresa?",
        answer:
          "Sí. Cubrimos sonorización de conciertos, bodas y eventos corporativos en Madrid y alrededores.",
      },
      { question: "¿Cómo pido un presupuesto?", answer: reservar },
    ],
  },
  {
    slug: "dj-hoteles-beach-clubs-madrid",
    group: "tecnica",
    eyebrow: "Hoteles y beach clubs",
    title: "DJ y música para hoteles y beach clubs",
    copy: "DJ residente, música ambiente premium, rooftop y eventos sunset con producción técnica.",
    metaTitle: "DJ para hoteles y beach clubs en Madrid | NIGHTSTAGE",
    metaDescription: `DJ residente, música ambiente premium y eventos sunset para hoteles, rooftops y beach clubs en Madrid, con producción técnica. Consulta: ${site.phone}.`,
    h1: "DJ para hoteles y beach clubs en Madrid",
    intro:
      "La música define cómo se vive un hotel, un rooftop o un beach club. NIGHTSTAGE aporta DJ residente, música ambiente y el equipo técnico para que cada servicio tenga el ambiente que encaja con vuestra marca.",
    includes: [
      {
        title: "DJ residente",
        text: "Sesiones regulares adaptadas al ritmo del local, al público y a cada franja del día.",
      },
      {
        title: "Música ambiente premium",
        text: "Selección musical cuidada para recepción, restaurante, terraza y zonas comunes.",
      },
      {
        title: "Eventos sunset y rooftop",
        text: "Sonido pensado para terrazas y eventos al atardecer, con el volumen y la calidad que cada espacio pide.",
      },
      {
        title: "Producción y visuales",
        text: "Técnicos de evento, producción semanal, visuales y branding musical del hotel.",
      },
    ],
    steps: [
      "Conocemos el espacio, el público y la marca",
      "Diseñamos la propuesta musical y técnica",
      "Instalamos y probamos el equipo",
      "Programamos la producción semanal y los eventos especiales",
    ],
    faqs: [
      {
        question: "¿Podéis ser el DJ residente de nuestro hotel o local?",
        answer:
          "Sí. Ofrecemos DJ residente y producción semanal. Cuéntanos el formato y la frecuencia que buscáis.",
      },
      { question: "¿Cuánto cuesta un DJ para un hotel o beach club en Madrid?", answer: precio },
      {
        question: "¿Os encargáis también del sonido y las luces?",
        answer:
          "Sí. Podemos aportar técnicos de evento y equipo de sonido, iluminación y visuales adaptado al espacio.",
      },
      { question: "¿Cómo empezamos?", answer: reservar },
    ],
  },
];

export const homeSteps = [
  { title: "Escuchamos el plan del evento", text: "Fecha, lugar, aforo, horarios y el ambiente que buscas." },
  { title: "Preparamos música y tiempos", text: "Estilos, momentos clave y transiciones, con tu agenda en la mano." },
  { title: "Montamos sonido e iluminación", text: "Equipo dimensionado según el espacio y el aforo." },
  { title: "Cuidamos la pista hasta el cierre", text: "Lectura de la sala en directo y ajustes hasta el último tema." },
];

export const homeFaqs: Faq[] = [
  {
    question: "¿Qué incluye el servicio de DJ para eventos en Madrid?",
    answer:
      "Incluye preparación musical, cabina DJ, sonido adaptado al espacio, iluminación de ambiente y coordinación de los momentos clave del evento.",
  },
  {
    question: "¿Trabajáis en bodas y eventos de empresa?",
    answer:
      "Sí. NIGHTSTAGE cubre bodas, eventos corporativos, fiestas privadas, comuniones, cumpleaños y celebraciones en Madrid y alrededores.",
  },
  {
    question: "¿Cuánto cuesta contratar un DJ para eventos en Madrid?",
    answer: precio,
  },
  {
    question: "¿Cómo puedo consultar disponibilidad?",
    answer: `Puedes llamar al ${site.phone}, escribir por WhatsApp o a ${site.email}, o rellenar el formulario con la fecha, el lugar y el tipo de evento para recibir una propuesta ajustada.`,
  },
];

// Reseñas de Google que quieras mostrar en la web (copiadas tal cual desde Google Maps).
// Si la lista está vacía, la sección solo enlaza al perfil de Google.
export type Review = { author: string; rating: number; text: string; when?: string };
export const reviews: Review[] = [];


// ---------- Portada: áreas de servicio (catálogo de servicios) ----------

export type Area = {
  n: string;
  title: string;
  intro?: string;
  groups?: { label: string; text: string }[];
  min?: number;
  text?: string;
  links?: { label: string; href: string }[];
};

const pageLinks = (group: Service["group"]) =>
  services
    .filter((service) => service.group === group)
    .map((service) => ({ label: service.h1, href: `/${service.slug}/` }));

const pageLink = (slug: string) => {
  const service = services.find((item) => item.slug === slug);
  return service ? [{ label: service.h1, href: `/${service.slug}/` }] : [];
};

export const areas: Area[] = [
  {
    n: "01",
    title: "Producción técnica de eventos",
    intro:
      "Un equipo técnico que monta, opera y desmonta, para que el evento suene y se vea como lo has imaginado.",
    groups: [
      {
        label: "Sonido",
        text: "Técnicos de sonido FOH y de monitores e in-ear. Ajuste de PA, mesas digitales, sonorización de conciertos, bodas y eventos corporativos. Sonido para DJs, streaming y sonido híbrido.",
      },
      {
        label: "Iluminación",
        text: "Técnico de iluminación, diseño y programación de shows (Dashlight, Sunlite), operación en directo, timecode y diseño visual de escena.",
      },
      {
        label: "Vídeo y pantallas",
        text: "Técnicos de LED y procesadores, Resolume y visuales para DJs, realización multicámara, videowall, gestión de pantallas y streaming de eventos.",
      },
      {
        label: "Escenario y producción",
        text: "Stage manager, coordinación técnica y regiduría, hospitality técnico, montaje y desmontaje, producción integral del evento.",
      },
    ],
    links: pageLink("produccion-tecnica-eventos-madrid"),
  },
  {
    n: "02",
    title: "DJs y artistas",
    intro: "Sesiones y música en directo para cada tipo de público y de espacio.",
    groups: [
      {
        label: "DJs",
        text: "Bodas premium, corporativo, clubs, remember, urbano, techno / house, open format, hoteles, beach clubs y eventos privados.",
      },
      {
        label: "Artistas",
        text: "Cantantes, saxofonistas, violinistas LED, percusionistas, live acts y animación musical.",
      },
      {
        label: "Shows",
        text: "DJ + saxo, DJ + violinista, DJ + percusión, DJ show completo y espectáculos temáticos.",
      },
    ],
    links: pageLinks("dj"),
  },
  {
    n: "03",
    title: "Alquiler técnico",
    intro: "Equipo para tu evento, con montaje o sin él.",
    min: 170,
    groups: [
      { label: "Audio", text: "PA, monitores, micrófonos inalámbricos, in-ear, mesas de sonido y cabinas DJ." },
      { label: "Iluminación", text: "Cabezas móviles, wash, beam, PAR LED, hazer y máquinas de humo." },
      { label: "FX", text: "Confeti, CO2, chispas frías, humo bajo y máquina de espuma." },
      { label: "Vídeo", text: "Pantallas LED, TVs, proyectores, cámaras y switchers." },
      { label: "Infraestructura", text: "Truss, tarimas, cableado y corriente." },
    ],
    links: pageLink("alquiler-sonido-iluminacion-madrid"),
  },
  {
    n: "04",
    title: "Eventos corporativos",
    text: "Sonido de conferencia y microfonía, pantallas, streaming, DJ corporate, iluminación decorativa y producción técnica integral para presentaciones, cenas y celebraciones de equipo.",
  },
  {
    n: "05",
    title: "Bodas premium",
    text: "Tres paquetes y extras para la ceremonia, el cóctel y la fiesta.",
    links: [{ label: "Ver paquetes", href: "#bodas" }],
  },
  {
    n: "06",
    title: "Hoteles y beach clubs",
    text: "DJ residente, música ambiente premium, técnicos de evento, producción semanal, visuales, sonido para rooftop, eventos sunset y branding musical del hotel.",
    links: pageLink("dj-hoteles-beach-clubs-madrid"),
  },
  {
    n: "07",
    title: "Instalaciones audiovisuales",
    text: "Sonido para restaurantes y gimnasios, iluminación arquitectónica, sistemas para hoteles, cabinas DJ fijas, LED fijo y sistemas audiovisuales.",
  },
  {
    n: "08",
    title: "Contenido y media",
    text: "Aftermovies, reels de evento, fotografía, vídeo recap y streaming multicámara.",
  },
  {
    n: "09",
    title: "Consultoría para eventos",
    text: "Diseño técnico, rider técnico, planos de escenario, consultoría audiovisual y dirección técnica externa.",
  },
];

export const weddingPackages = [
  { id: "silver", name: "SILVER", items: ["DJ de bodas", "Sonido"] },
  { id: "gold", name: "GOLD", items: ["Todo lo de Silver", "Iluminación"] },
  {
    id: "platinum",
    name: "PLATINUM",
    items: ["Todo lo de Gold", "Vídeo", "FX", "Ceremonia", "Técnico dedicado"],
  },
];

export const weddingExtras = [
  "Sonido de ceremonia",
  "Micrófonos",
  "Saxo",
  "Hora loca",
  "Confeti",
  "Chispas frías",
  "Pantallas",
  "Audiovisuales",
];

export const marqueeWords = ["DJ", "Sonido", "Iluminación", "Vídeo", "Escenario", "Efectos", "Producción"];

export const eventTypes = [
  "Boda",
  "Evento de empresa",
  "Fiesta privada",
  "Hotel o beach club",
  "Alquiler técnico",
  "Otro",
];

export const needs = [
  "DJ",
  "Sonido",
  "Iluminación",
  "Vídeo y pantallas",
  "Escenario y producción",
  "Efectos especiales",
  "Alquiler de equipo",
  "Otro",
];
