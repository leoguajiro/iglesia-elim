/* Idioma ES/EN — Iglesia Elim.
   Español por defecto. Los botones ES | EN cambian toda la página a
   inglés y guardan la preferencia en localStorage (iglesia-elim-lang),
   igual en index.html y eventos.html. También acepta ?lang=en / ?lang=es
   en la dirección (manda sobre lo guardado, sin guardarlo).
   REGLA DEL DICCIONARIO: todo texto visible nuevo en español necesita su
   entrada aquí, con el texto EXACTO tal como sale en la página. El nombre
   del donante (#sumDonor) nunca se traduce. Ver README.md. */
(function () {
  "use strict";

  var DICT = {
    /* Navegación y encabezado */
    "Inicio": "Home",
    "Nosotros": "About Us",
    "Pastores": "Pastors",
    "Servicios": "Services",
    "Eventos": "Events",
    "Recuerdos": "Memories",
    "Ministerios": "Ministries",
    "Donar": "Give",
    "Contacto": "Contact",
    "Abrir menú": "Open menu",
    "Cambiar tema claro u oscuro": "Switch light or dark theme",
    "Tema claro / oscuro": "Light / dark theme",
    "Navegación principal": "Main navigation",
    "Escribir a la iglesia por WhatsApp": "Message the church on WhatsApp",
    "Volver arriba": "Back to top",
    "Cambiar idioma / Change language": "Change language / Cambiar idioma",

    /* Hero */
    "«…doce fuentes de agua y setenta palmeras…»": "“…twelve springs of water and seventy palm trees…”",
    "Éxodo 15:27": "Exodus 15:27",
    "Congregación de la Iglesia Elim reunida en el templo": "Elim Church congregation gathered in the sanctuary",

    /* Nosotros */
    "Pastores Alejandro García & Gretel Mozas": "Pastors Alejandro García & Gretel Mozas",
    "El templo Elim en Quemado de Güines": "The Elim temple in Quemado de Güines",
    "Una casa de fe con las puertas abiertas": "A house of faith with open doors",
    "La Iglesia Pentecostal Elim sirve a la comunidad de Quemado de Güines desde el 16 de agosto de 1994. Somos una familia de fe que se reúne para adorar, orar y escuchar la Palabra de Dios, y que también sale a ayudar a los necesitados, llevando alimentos y acompañamiento a quienes más lo necesitan.":
      "Iglesia Pentecostal Elim has served the community of Quemado de Güines since August 16, 1994. We are a family of faith that gathers to worship, pray, and hear the Word of God, and that also goes out to help those in need, bringing food and companionship to those who need it most.",
    "Hoy la iglesia es pastoreada por Alejandro García y Gretel Mozas, quienes continúan la obra que comenzaron los pastores fundadores hace más de tres décadas. Si estás buscando un lugar donde acercarte a Dios, aquí tienes un hogar.":
      "Today the church is pastored by Alejandro García and Gretel Mozas, who carry on the work the founding pastors began more than three decades ago. If you are looking for a place to draw near to God, you have a home here.",
    "Año de fundación": "Year founded",
    "Etapas pastorales": "Pastoral terms",
    "Servicios cada semana": "Services each week",

    /* Pastores */
    "Nuestros Pastores": "Our Pastors",
    "Pastores actuales": "Current pastors",
    "Desde el 10 de abril de 2024": "Since April 10, 2024",
    "Pastores anteriores": "Previous pastors",
    "Pastor Nadir y Niurka": "Pastor Nadir and Niurka",
    "16 de agosto de 1994 – 2005": "August 16, 1994 – 2005",
    "Fundadores": "Founders",
    "Pastores Seigel y Caridad": "Pastors Seigel and Caridad",
    "Pastores Rolando y Nuris": "Pastors Rolando and Nuris",
    "Pastores Yurisbel y Yamila": "Pastors Yurisbel and Yamila",
    "Pastores Alejandro García y Gretel Mozas Pedraja con su familia": "Pastors Alejandro García and Gretel Mozas Pedraja with their family",
    "Pastor Nadir y Niurka con su familia, fundadores de la iglesia": "Pastor Nadir and Niurka with their family, founders of the church",

    /* Servicios */
    "Horarios de reunión": "Service times",
    "Te invitamos a reunirte con nosotros. Ven tal como eres: hay un lugar para ti y tu familia.":
      "We invite you to join us. Come just as you are: there is a place for you and your family.",
    "Sábados": "Saturdays",
    "5:00 a. m. – 10:00 a. m.": "5:00 a.m. – 10:00 a.m.",
    "Servicio de la mañana del sábado: un tiempo extendido de oración, alabanza y Palabra para comenzar el fin de semana en la presencia de Dios.":
      "Saturday morning service: an extended time of prayer, worship, and the Word to begin the weekend in God's presence.",
    "Domingos": "Sundays",
    "9:00 a. m.": "9:00 a.m.",
    "Nuestro servicio principal de la semana. Toda la familia reunida para adorar y escuchar el mensaje.":
      "Our main service of the week. The whole family gathered to worship and hear the message.",
    "Martes": "Tuesdays",
    "3:00 p. m. o 8:00 p. m.": "3:00 p.m. or 8:00 p.m.",
    "Reunión entre semana para seguir creciendo en la fe. Confirma el horario de la semana por WhatsApp o correo.":
      "Midweek gathering to keep growing in faith. Please confirm this week's time by WhatsApp or email.",

    /* Eventos (principal) */
    "Momentos de nuestra familia": "Moments from our family",
    "Servicios, bautismos, alabanza y celebraciones: así se vive la fe en Elim. Estos son los últimos eventos, toca uno para ver todas sus fotos.":
      "Services, baptisms, worship, and celebrations: this is how faith is lived at Elim. These are our latest events — tap one to see all its photos.",
    "Ver todos los eventos →": "See all events →",
    "Fecha por confirmar": "Date to be confirmed",
    "Fotos próximamente": "Photos coming soon",
    "Templo Elim": "Elim Temple",

    /* Recuerdos */
    "Recuerdos y testimonios": "Memories and testimonies",
    "Dios ha sido fiel en cada etapa": "God has been faithful in every season",
    "Más de treinta años de historia están llenos de vidas transformadas: bautismos en el mar, niños creciendo en la fe, familias restauradas y una comunidad que se sostiene en la oración.":
      "More than thirty years of history are filled with transformed lives: baptisms in the sea, children growing in faith, families restored, and a community sustained by prayer.",
    "Si tienes un testimonio de lo que Dios ha hecho en tu vida en la Iglesia Elim, o fotos y recuerdos de años pasados, nos encantaría conocerlos y compartirlos aquí.":
      "If you have a testimony of what God has done in your life at Iglesia Elim, or photos and memories from years past, we would love to hear them and share them here.",
    "Compartir por WhatsApp": "Share on WhatsApp",
    "Enviar por correo": "Send by email",
    "Nuestra casa": "Our home",
    "El templo Elim, donde la familia se reúne": "The Elim temple, where the family gathers",
    "Interior del templo Elim": "Inside the Elim temple",

    /* Esta semana */

    /* Ministerios */
    "Servimos juntos": "We serve together",
    "Cada persona tiene un lugar para servir. Estos son algunos de los ministerios que dan vida a la iglesia.":
      "Everyone has a place to serve. These are some of the ministries that bring the church to life.",
    "Alabanza y adoración": "Worship",
    "Músicos y cantores que guían a la congregación a adorar a Dios en cada servicio.":
      "Musicians and singers who lead the congregation in worshiping God at every service.",
    "Niños": "Children",
    "Los más pequeños también tienen su espacio para cantar, aprender de la Biblia y crecer en la fe.":
      "The little ones also have their own space to sing, learn from the Bible, and grow in faith.",
    "Oración": "Prayer",
    "Intercedemos unos por otros y por las necesidades de nuestra comunidad. Si necesitas oración, acércate: queremos orar por ti.":
      "We intercede for one another and for the needs of our community. If you need prayer, come closer: we want to pray for you.",
    "Ayuda al necesitado": "Helping those in need",
    "La fe también se vive fuera del templo: llevamos alimentos y ayuda a personas necesitadas de Quemado de Güines.":
      "Faith is also lived outside the temple: we bring food and help to people in need in Quemado de Güines.",
    "Grupo de alabanza de la Iglesia Elim durante un servicio": "Elim Church worship group during a service",
    "Niños de la iglesia participando en un servicio": "Church children taking part in a service",
    "Miembros de la iglesia orando unos por otros": "Church members praying for one another",
    "Miembros de la iglesia junto al altar del templo": "Church members by the temple altar",

    /* Donar / Ayudar */
    "Donar / Ayudar": "Give / Help",
    "Ayudar también es sembrar": "Your gift is a seed",
    "«Dios ama al dador alegre» (2 Corintios 9:7). Escoge un proyecto, el monto que puedas y si quieres ayudar una sola vez o cada mes.":
      "“God loves a cheerful giver” (2 Corinthians 9:7). Choose a project, the amount you can give, and whether you would like to help once or every month.",
    "Comida para una familia": "Food for a family",
    "Ayuda a preparar alimentos y llevarlos a una familia que lo necesita.":
      "Help prepare meals and bring them to a family in need.",
    "sugerido": "suggested",
    "Elige un proyecto": "Choose a project",
    "Primero elige un proyecto para continuar.": "Choose a project first to continue.",
    "Seleccionado ✓": "Selected ✓",
    "Seleccionar": "Select",
    "Café con Jesús": "Café con Jesús (Coffee with Jesus)",
    "Apoya el café gratuito, la conversación y la oración con personas de la comunidad.":
      "Support free coffee, conversation, and prayer with people in the community.",
    "Ropa y calzado": "Clothing and shoes",
    "Para reunir, clasificar y entregar ropa y zapatos a niños y adultos.":
      "To gather, sort, and give clothing and shoes to children and adults.",
    "Ayuda a ancianos": "Help for seniors",
    "Comida, artículos básicos y acompañamiento para una persona mayor sola o enferma.":
      "Food, basic supplies, and companionship for an older person who is alone or ill.",
    "Ayuda a niños": "Help for children",
    "Útiles, meriendas y materiales para los niños de la iglesia y la comunidad.":
      "School supplies, snacks, and materials for the children of the church and the community.",
    "Donde más se necesite": "Where it is needed most",
    "La iglesia usa la ayuda en la necesidad más urgente de ese momento.":
      "The church uses the gift for the most urgent need at that moment.",
    "¿Cada cuánto?": "How often?",
    "Una sola vez": "One-time",
    "Cada mes": "Every month",
    "Monto": "Amount",
    "Otro monto, el que puedas": "Another amount, whatever you can",
    "Forma de pago": "Payment method",
    "Tarjeta / Apple Pay / Google Pay": "Card / Apple Pay / Google Pay",
    "Tu nombre": "Your name",
    "(opcional)": "(optional)",
    "Tu nombre (opcional)": "Your name (optional)",
    "Quiero donar de forma anónima": "I want to give anonymously",
    "Tu nombre no se publicará. El procesador de pago y la persona administradora verán los datos del pago para procesarlo y enviarte el recibo.":
      "Your name will not be published. The payment processor and the administrator will see the payment details to process it and send you a receipt.",
    "Resumen": "Summary",
    "Proyecto": "Project",
    "Frecuencia": "Frequency",
    "Donante": "Donor",
    "Sin nombre": "No name",
    "Anónimo": "Anonymous",
    "Donación": "Donation",

    /* Transparencia */
    "Transparencia": "Transparency",
    "Cómo se usará tu ayuda": "How your gift will be used",
    "Publicaremos aquí cada mes un resumen sencillo: cuánto se recibió, en qué se usó y a cuántas personas se pudo ayudar, con fotos de la obra.":
      "Every month we will post a simple summary here: how much was received, what it was used for, and how many people were helped, with photos of the work.",
    "Ejemplo de resumen mensual": "Example monthly summary",
    "Así se verá el resumen mensual. Todavía no hay datos reales.":
      "This is how the monthly summary will look. There are no real figures yet.",
    "Recibido en el mes": "Received this month",
    "Usado en comida, café, ropa, ancianos y niños": "Used for food, coffee, clothing, seniors, and children",
    "Personas ayudadas": "People helped",
    "Tu elección de proyecto indica tu preferencia. Si esa necesidad ya está cubierta, la ayuda podrá usarse en otra necesidad parecida de la iglesia.":
      "Your project choice shows your preference. If that need is already covered, your gift may be used for another similar need of the church.",

    /* Contacto */
    "Visítanos o escríbenos": "Visit us or write to us",
    "Dirección": "Address",
    "Teléfonos / WhatsApp": "Phone / WhatsApp",
    "Correo de la iglesia": "Church email",
    "Escribir por WhatsApp": "Message us on WhatsApp",
    "Abrir en mapas": "Open in Maps",
    "Fachada de la Iglesia Pentecostal Elim, Calle 4ta Oeste #75, Quemado de Güines":
      "Front of Iglesia Pentecostal Elim, Calle 4ta Oeste #75, Quemado de Güines",

    /* Pie de página y noticias */
    "Desde 1994, una casa de fe para la comunidad.": "Since 1994, a house of faith for the community.",
    "Secciones": "Sections",

    /* Versículos del día */
    "Versículo del día: «Este es el día que hizo Jehová; nos gozaremos y alegraremos en él». — Salmo 118:24":
      "Verse of the day: “This is the day the Lord has made; we will rejoice and be glad in it.” — Psalm 118:24",
    "Versículo del día: «Jehová es mi pastor; nada me faltará». — Salmo 23:1":
      "Verse of the day: “The Lord is my shepherd; I shall not want.” — Psalm 23:1",
    "Versículo del día: «Todo lo puedo en Cristo que me fortalece». — Filipenses 4:13":
      "Verse of the day: “I can do all things through Christ who strengthens me.” — Philippians 4:13",
    "Versículo del día: «El amor nunca deja de ser». — 1 Corintios 13:8":
      "Verse of the day: “Love never fails.” — 1 Corinthians 13:8",
    "Versículo del día: «Estad quietos, y conoced que yo soy Dios». — Salmo 46:10":
      "Verse of the day: “Be still, and know that I am God.” — Psalm 46:10",
    "Versículo del día: «Yo soy el camino, y la verdad, y la vida». — Juan 14:6":
      "Verse of the day: “I am the way, the truth, and the life.” — John 14:6",
    "Versículo del día: «La paz os dejo, mi paz os doy». — Juan 14:27":
      "Verse of the day: “Peace I leave with you; my peace I give to you.” — John 14:27",

    /* Página de eventos */
    "Eventos — Iglesia Pentecostal Elim, Quemado de Güines": "Events — Iglesia Pentecostal Elim, Quemado de Güines",
    "Todos los eventos": "All events",
    "Cada evento guarda sus fotos en un solo lugar. Toca una foto para verla en grande.":
      "Each event keeps its photos in one place. Tap a photo to see it larger.",
    "¿Tienes fotos de un evento? Envíalas por": "Do you have photos from an event? Send them by",
    "y las añadimos aquí.": "and we will add them here.",
    "← Volver a la página principal": "← Back to the home page",
    "Cerrar": "Close",
    "Foto anterior": "Previous photo",
    "Foto en grande": "Large photo",
    "Foto siguiente": "Next photo",
    "Foto de la galería en grande": "Gallery photo shown large",
    "Aún no hay fotos publicadas de este evento.": "No photos have been posted for this event yet.",

    /* Eventos (eventos.js): títulos, descripciones y captions */
    "Servicio de Bautismo": "Baptism Service",
    "Servicio de bautismo en la iglesia: vidas nuevas en Cristo, con la familia de fe reunida para celebrar.":
      "Baptism service at the church: new lives in Christ, with the family of faith gathered to celebrate.",
    "Bautismo en el bautisterio": "Baptism in the baptistry",
    "La congregación reunida en el servicio": "The congregation gathered at the service",
    "Los bautizados junto al pastor": "Those baptized with the pastor",
    "Café gratuito, conversación y oración con personas de la comunidad. Visión para evangelizar.":
      "Free coffee, conversation, and prayer with people in the community. A vision to share the Gospel.",
    "Sirviendo café en el parque": "Serving coffee in the park",
    "Conversando con personas de la comunidad": "Talking with people in the community",
    "Compartiendo café y literatura": "Sharing coffee and literature",
    "El equipo de Café con Jesús": "The Café con Jesús (Coffee with Jesus) team",
    "Tablero 'Mi Petición' y cartel de Café con Jesús": "“My Prayer Request” board and Café con Jesús (Coffee with Jesus) sign",
    "Sirviendo café a las personas del parque": "Serving coffee to people in the park",
    "Una persona deja su petición": "A person leaves a prayer request",
    "Ofreciendo café y oración": "Offering coffee and prayer",
    "Bautismo en el mar": "Baptism in the sea",
    "Vidas nuevas en Cristo: bautismos en el mar, a lo largo de los años.":
      "New lives in Christ: baptisms in the sea over the years.",
    "Servicios, alabanza y celebraciones: así se vive la fe en Elim.":
      "Services, worship, and celebrations: this is how faith is lived at Elim.",
    "El templo Elim por fuera": "The Elim temple from outside",
    "Grupo de alabanza durante un servicio": "Worship group during a service",
    "La congregación reunida en el templo": "The congregation gathered in the temple",
    "Interior del templo Elim": "Inside the Elim temple",
    "Miembros de la iglesia junto al altar": "Church members by the altar",
    "Niños y oración": "Children and prayer",
    "Los más pequeños también tienen su espacio para cantar, aprender de la Biblia y crecer en la fe, y la iglesia ora unos por otros.":
      "The little ones also have their own space to sing, learn from the Bible, and grow in faith, and the church prays for one another.",

    /* Textos nuevos: hero, servicios, donación, pie, eventos */
    "Saltar al contenido": "Skip to content",
    "Iglesia Elim": "Elim Church",
    "Iglesia": "Church",
    "✝ Iglesia Pentecostal Elim": "✝ Elim Pentecostal Church",
    "Una familia de fe en Quemado de Güines: adoramos, oramos y servimos a nuestra comunidad desde 1994. Ven tal como eres.":
      "A family of faith in Quemado de Güines: we worship, pray, and serve our community since 1994. Come just as you are.",
    "Sábados 5:00 a. m. · Domingos 9:00 a. m. · Martes 3:00 o 8:00 p. m.":
      "Saturdays 5:00 a.m. · Sundays 9:00 a.m. · Tuesdays 3:00 or 8:00 p.m.",
    "Visítanos": "Visit us",
    "Ayudar": "Give",
    "Fachada del templo de la Iglesia Pentecostal Elim en Quemado de Güines":
      "Front of the Elim Pentecostal Church temple in Quemado de Güines",
    "Por dentro": "Inside",
    "Quemado de Güines, Villa Clara, Cuba": "Quemado de Güines, Villa Clara, Cuba",
    "Reunión entre semana para seguir creciendo en la fe.": "Midweek gathering to keep growing in faith.",
    "Confirma el horario de este martes por WhatsApp": "Confirm this Tuesday's time on WhatsApp",
    "Dirección:": "Address:",
    "Cómo llegar": "Get directions",
    "Para actividades especiales, vigilias o celebraciones, escríbenos por WhatsApp y te confirmamos fecha y hora.":
      "For special activities, vigils, or celebrations, message us on WhatsApp and we will confirm the date and time.",
    "Activa JavaScript para ver las fotos aquí, o entra a la": "Turn on JavaScript to see the photos here, or go to the",
    "página de eventos": "events page",
    "Pago seguro procesado por Stripe: tarjeta, Apple Pay o Google Pay. Recibirás tu recibo por correo.":
      "Secure payment processed by Stripe: card, Apple Pay, or Google Pay. You will receive your receipt by email.",
    "Monto mínimo $5.": "Minimum amount $5.",
    "Escribe un monto de $5 o más para donar.": "Enter an amount of $5 or more to give.",
    "Ese monto es mayor de $1,000. Revisa que sea correcto y pulsa el botón otra vez para continuar al pago seguro.":
      "That amount is over $1,000. Please check it is correct and press the button again to continue to secure payment.",
    "Donar ahora": "Donate now",
    "Las donaciones se reciben en una cuenta en Estados Unidos administrada por Leonardo Bernal en apoyo a la Iglesia Pentecostal Elim de Quemado de Güines, Cuba. En tu estado de cuenta aparecerá IGLESIA ELIM CUBA. Por ahora no son deducibles de impuestos en EE. UU.":
      "Donations are received in a United States account administered by Leonardo Bernal in support of Iglesia Pentecostal Elim in Quemado de Güines, Cuba. IGLESIA ELIM CUBA will appear on your statement. For now they are not tax-deductible in the United States.",
    "Pago seguro con Stripe. La donación mensual está disponible en $10, $25, $50 o $100 al mes; en la página de pago confirmas el monto final antes de pagar. Se puede cancelar en cualquier momento escribiendo a elimiglesiapentecostal@gmail.com.":
      "Secure payment with Stripe. Monthly giving is available at $10, $25, $50, or $100 per month; on the payment page you confirm the final amount before paying. It can be cancelled at any time by writing to elimiglesiapentecostal@gmail.com.",
    "El enlace de pago aún no está conectado. Escríbenos a elimiglesiapentecostal@gmail.com.":
      "The payment link is not connected yet. Write to us at elimiglesiapentecostal@gmail.com.",
    "Escríbenos": "Write to us",
    "Para avisos, horarios o pedir oración, escríbenos directamente. Te respondemos por el mismo medio.":
      "For news, service times, or prayer requests, write to us directly. We reply the same way.",
    "Índice de eventos": "Events index",
    "Ver foto en grande": "View photo larger",
    "Volver arriba ↑": "Back to top ↑",
    "Para ver las fotos de cada evento activa JavaScript. Nuestros eventos: Servicio de Bautismo, Café con Jesús, Bautismo en el mar, Alabanza y adoración, Niños y oración.":
      "Turn on JavaScript to see the photos from each event. Our events: Baptism Service, Café con Jesús (Coffee with Jesus), Baptism in the sea, Worship, Children and prayer.",
    "Pronto compartiremos fotos de nuestros eventos. Escríbenos por WhatsApp para saber más.":
      "We will share photos from our events soon. Message us on WhatsApp to learn more.",
    "foto": "photo",
    "fotos": "photos",

    /* Metadatos y títulos */
    "Iglesia Pentecostal Elim — Quemado de Güines, Cuba": "Elim Pentecostal Church — Quemado de Güines, Cuba",
    "Iglesia Pentecostal Elim en Quemado de Güines, Cuba. Servicios sábados, domingos y martes, historia desde 1994, eventos, ministerios y contacto.":
      "Elim Pentecostal Church in Quemado de Güines, Cuba. Services on Saturdays, Sundays, and Tuesdays, history since 1994, events, ministries, and contact.",
    "Fotos de los eventos de la Iglesia Pentecostal Elim en Quemado de Güines, Cuba: bautismos, Café con Jesús, alabanza, niños y oración.":
      "Photos from events at Elim Pentecostal Church in Quemado de Güines, Cuba: baptisms, Café con Jesús (Coffee with Jesus), worship, children, and prayer.",
    "Página no encontrada — Iglesia Pentecostal Elim": "Page not found — Elim Pentecostal Church",
    "Página no encontrada": "Page not found",
    "La página que buscas no existe o cambió de dirección.": "The page you are looking for does not exist or has moved.",
    "Volver a la página principal": "Back to the home page",
    "Ver eventos": "See events"
  };

  /* Frases para textos compuestos (resumen, fechas con lugar, captions…) */
  var PHRASES = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });

  function translateString(s) {
    if (!s || !/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(s)) return s;
    var trimmed = s.trim();
    if (Object.prototype.hasOwnProperty.call(DICT, trimmed)) {
      /* Función de reemplazo: el texto inglés puede llevar $10, $25…
         y como cadena String.replace los leería como patrones $. */
      return s.replace(trimmed, function () { return DICT[trimmed]; });
    }
    var out = s;
    out = out.replace(/(\d+) fotos\b/g, "$1 photos");
    out = out.replace(/(\d+) foto\b/g, "$1 photo");
    out = out.replace(/ \/ mes\b/g, " / month");
    /* Solo frases de varias palabras, con límites de palabra: una clave
       corta suelta («Iglesia», «Donar») nunca debe romper un texto largo
       que no casó exacto; esos textos se quedan en español, no a medias. */
    PHRASES.forEach(function (es) {
      if (es.length < 12 || es.indexOf(" ") === -1) return;
      if (out.indexOf(es) === -1) return;
      var re = new RegExp("(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])" +
        es.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
        "(?=$|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])", "g");
      out = out.replace(re, function (m, pre) { return pre + DICT[es]; });
    });
    return out;
  }

  var lang = "es";
  try {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    var saved = window.localStorage.getItem("iglesia-elim-lang");
    if (fromUrl === "en" || fromUrl === "es") lang = fromUrl;
    else if (saved === "en" || saved === "es") lang = saved;
  } catch (e) { /* localStorage no disponible: español por defecto */ }

  var originals = new Map();       /* nodo de texto -> español original */
  var attrOriginals = new Map();   /* elemento -> {atributo: español original} */
  var ATTRS = ["placeholder", "aria-label", "alt", "title", "content"];
  var applying = false;

  function isTranslatableNode(node) {
    var p = node.parentNode;
    while (p) {
      var tag = (p.tagName || "").toLowerCase();
      if (tag === "script" || tag === "style") return false;
      if (p.id === "langBtn" || p.id === "sumDonor") return false;
      p = p.parentNode;
    }
    return true;
  }

  function walkText(root, fn) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(fn);
  }

  function applyToTextNode(node) {
    if (!isTranslatableNode(node)) return;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    var original = originals.get(node);
    var desired = lang === "en" ? translateString(original) : original;
    if (node.nodeValue !== desired) node.nodeValue = desired;
  }

  function applyToAttrs(el) {
    if (el.id === "langBtn") return;
    ATTRS.forEach(function (attr) {
      if (!el.hasAttribute || !el.hasAttribute(attr)) return;
      if (attr === "content" && el.tagName !== "META") return;
      var store = attrOriginals.get(el);
      if (!store) { store = {}; attrOriginals.set(el, store); }
      if (!(attr in store)) store[attr] = el.getAttribute(attr);
      var original = store[attr];
      var desired = lang === "en" ? translateString(original) : original;
      if (el.getAttribute(attr) !== desired) el.setAttribute(attr, desired);
    });
  }

  function applyAll() {
    applying = true;
    try {
    document.documentElement.setAttribute("lang", lang);
    walkText(document.documentElement, applyToTextNode);
    document.querySelectorAll("*").forEach(applyToAttrs);
    var btn = document.getElementById("langBtn");
    if (btn) {
      btn.querySelectorAll("[data-lang]").forEach(function (span) {
        var active = span.getAttribute("data-lang") === lang;
        span.classList.toggle("active", active);
        span.setAttribute("aria-pressed", active ? "true" : "false");
      });
      btn.setAttribute("aria-label",
        lang === "en" ? "Change language / Cambiar idioma" : "Cambiar idioma / Change language");
    }
    } finally {
      applying = false;
      document.documentElement.classList.remove("lang-pending");
    }
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "es";
    try { window.localStorage.setItem("iglesia-elim-lang", lang); } catch (e) {}
    applyAll();
    document.dispatchEvent(new CustomEvent("iglesia-lang", { detail: { lang: lang } }));
  }

  /* Textos dinámicos (resumen de donación, lightbox…): si el JS de la
     página escribe texto nuevo en español, se traduce al momento. */
  var observer = new MutationObserver(function (mutations) {
    if (applying) return;
    applying = true;
    try {
    mutations.forEach(function (m) {
      if (m.type === "characterData") {
        var node = m.target;
        if (!isTranslatableNode(node)) return;
        var current = node.nodeValue;
        var known = originals.get(node);
        var knownTranslated = known != null ? translateString(known) : null;
        if (current !== known && current !== knownTranslated) {
          /* Texto nuevo escrito por la página: es el nuevo original. */
          originals.set(node, current);
        }
        var original = originals.get(node);
        var desired = lang === "en" ? translateString(original) : original;
        if (node.nodeValue !== desired) node.nodeValue = desired;
      } else if (m.type === "childList") {
        m.addedNodes.forEach(function (added) {
          if (added.nodeType === 3) applyToTextNode(added);
          else if (added.nodeType === 1) {
            walkText(added, applyToTextNode);
            applyToAttrs(added);
            added.querySelectorAll("*").forEach(applyToAttrs);
          }
        });
      } else if (m.type === "attributes") {
        var el = m.target;
        var store = attrOriginals.get(el) || {};
        var currentVal = el.getAttribute(m.attributeName);
        var knownVal = store[m.attributeName];
        if (currentVal !== knownVal &&
            currentVal !== (knownVal != null ? translateString(knownVal) : null)) {
          store[m.attributeName] = currentVal;
          attrOriginals.set(el, store);
        }
        applyToAttrs(el);
      }
    });
    } finally {
      applying = false;
    }
  });

  function init() {
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    applyAll();
    document.dispatchEvent(new CustomEvent("iglesia-lang", { detail: { lang: lang } }));
    observer.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  window.IglesiaLang = {
    get: function () { return lang; },
    set: setLang,
    t: function (s) { return lang === "en" ? translateString(s) : s; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
