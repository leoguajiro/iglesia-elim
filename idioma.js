/* Idioma ES/EN — Iglesia Elim.
   Español por defecto. El botón #langBtn (ES | EN) cambia toda la
   página a inglés y guarda la preferencia en localStorage
   (iglesia-elim-lang), igual en index.html y eventos.html.
   El español original de cada nodo se guarda para poder volver. */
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
    "Ver horarios de servicios": "See service times",
    "Congregación de la Iglesia Elim reunida en el templo": "Elim Church congregation gathered in the sanctuary",

    /* Nosotros */
    "Pastores Alejandro García & Gretel Mozas": "Pastors Alejandro García & Gretel Mozas",
    "Pastores de la iglesia desde el 10 de abril de 2024": "Pastors of the church since April 10, 2024",
    "Pastores Alejandro García y Gretel Mozas con su familia en la iglesia": "Pastors Alejandro García and Gretel Mozas with their family at church",
    "Una casa de fe con las puertas abiertas": "A house of faith with open doors",
    "La Iglesia Pentecostal Elim sirve a la comunidad de Quemado de Güines desde el 16 de agosto de 1994. Somos una familia de fe que se reúne para adorar, orar y escuchar la Palabra de Dios, y que también sale a ayudar a los necesitados, llevando alimentos y acompañamiento a quienes más lo necesitan.":
      "Iglesia Pentecostal Elim has served the community of Quemado de Güines since August 16, 1994. We are a family of faith that gathers to worship, pray, and hear the Word of God, and that also goes out to help those in need, bringing food and companionship to those who need it most.",
    "Hoy la iglesia es pastoreada por Alejandro García y Gretel Mozas, quienes continúan la obra que comenzaron los pastores fundadores hace más de tres décadas. Si estás buscando un lugar donde acercarte a Dios, aquí tienes un hogar.":
      "Today the church is pastored by Alejandro García and Gretel Mozas, who carry on the work the founding pastors began more than three decades ago. If you are looking for a place to draw near to God, you have a home here.",
    "Año de fundación": "Year founded",
    "Etapas pastorales": "Pastoral seasons",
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
    "Esta semana en Elim": "This week at Elim",
    "Nuestras reuniones semanales son el corazón de la iglesia. Para actividades especiales, vigilias o celebraciones, escríbenos por WhatsApp y te confirmamos fecha y hora.":
      "Our weekly gatherings are the heart of the church. For special activities, vigils, or celebrations, message us on WhatsApp and we will confirm the date and time.",
    "Sábado": "Saturday",
    "5:00 a. m.": "5:00 a.m.",
    "Servicio de la mañana (hasta las 10:00 a. m.)": "Morning service (until 10:00 a.m.)",
    "Domingo": "Sunday",
    "Servicio principal para toda la familia": "Main service for the whole family",
    "3:00 / 8:00 p. m.": "3:00 / 8:00 p.m.",
    "Reunión entre semana — confirma el horario": "Midweek gathering — please confirm the time",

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
    "Ayudar también es sembrar": "Helping is also sowing",
    "«Dios ama al dador alegre» (2 Corintios 9:7). Escoge un proyecto, el monto que puedas y si quieres ayudar una sola vez o cada mes.":
      "“God loves a cheerful giver” (2 Corinthians 9:7). Choose a project, the amount you can give, and whether you would like to help once or every month.",
    "Vista previa:": "Preview:",
    "esta sección todavía no está conectada a ninguna cuenta de pago. Puedes probar cómo funcionaría, pero":
      "this section is not connected to any payment account yet. You can try out how it would work, but",
    "no se cobra nada": "nothing will be charged",
    "Comida para una familia": "Food for a family",
    "Ayuda a preparar alimentos y llevarlos a una familia que lo necesita.":
      "Help prepare meals and bring them to a family in need.",
    "sugerido": "suggested",
    "Escogido ✓": "Chosen ✓",
    "Escoger": "Choose",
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
    "Una sola vez": "One time",
    "Cada mes": "Every month",
    "Monto": "Amount",
    "Otro monto, el que puedas": "Another amount, whatever you can",
    "Forma de pago": "Payment method",
    "Tarjeta / Apple Pay / Google Pay": "Card / Apple Pay / Google Pay",
    "pago en línea, seguro": "secure online payment",
    "Tu nombre": "Your name",
    "(opcional)": "(optional)",
    "Tu nombre, si quieres que aparezca": "Your name, if you would like it to appear",
    "Quiero donar de forma anónima": "I want to give anonymously",
    "Tu nombre no aparecerá en ningún lado. Solo Dios lo sabrá.":
      "Your name will not appear anywhere. Only God will know.",
    "Resumen": "Summary",
    "Proyecto": "Project",
    "Frecuencia": "Frequency",
    "Donante": "Donor",
    "Sin nombre": "No name",
    "Anónimo": "Anonymous",
    "Donación": "Donation",
    "Vista previa: todavía no se cobra nada. Pago seguro con tarjeta, Apple Pay o Google Pay.":
      "Preview: nothing is charged yet. Secure payment by card, Apple Pay, or Google Pay.",
    "Esto es solo una vista previa.": "This is only a preview.",
    "La sección de donaciones aún no está conectada a ninguna cuenta de pago, así que no se cobró nada. Cuando esté lista, este mismo botón funcionará de verdad.":
      "The giving section is not connected to any payment account yet, so nothing was charged. When it is ready, this same button will work for real.",

    /* Transparencia */
    "Transparencia": "Transparency",
    "Cómo se usó tu ayuda": "How your gift was used",
    "Cada mes publicaremos aquí un resumen sencillo: cuánto se recibió, en qué se gastó y a cuántas personas se pudo ayudar, con fotos de la obra. Así puedes ver que tu ayuda llegó de verdad.":
      "Each month we will post a simple summary here: how much was received, what it was spent on, and how many people were helped, with photos of the work. That way you can see that your gift truly arrived.",
    "así se verá el resumen mensual cuando las donaciones estén activas. Los montos de abajo son solo un ejemplo, todavía no son datos reales.":
      "this is how the monthly summary will look once giving is active. The amounts below are only an example; they are not real figures yet.",
    "Comida para familias": "Food for families",
    "Alimentos preparados y entregados a familias de la comunidad.":
      "Meals prepared and delivered to families in the community.",
    "ejemplo del mes": "example for the month",
    "Café, conversación y oración con personas de la comunidad.":
      "Coffee, conversation, and prayer with people in the community.",
    "Ropa y zapatos reunidos, clasificados y entregados.":
      "Clothing and shoes gathered, sorted, and given away.",
    "Comida, artículos básicos y acompañamiento a personas mayores.":
      "Food, basic supplies, and companionship for older people.",
    "Útiles, meriendas y materiales para los niños.":
      "School supplies, snacks, and materials for the children.",
    "Donde más se necesitó": "Where it was needed most",
    "La necesidad más urgente atendida durante el mes.":
      "The most urgent need met during the month.",

    /* Contacto */
    "Visítanos o escríbenos": "Visit us or write to us",
    "Dirección": "Address",
    "Teléfonos / WhatsApp": "Phones / WhatsApp",
    "Correo de la iglesia": "Church email",
    "Escribir por WhatsApp": "Message us on WhatsApp",
    "Abrir en mapas": "Open in Maps",
    "Fachada de la Iglesia Pentecostal Elim, Calle 4ta Oeste #75, Quemado de Güines":
      "Front of Iglesia Pentecostal Elim, Calle 4ta Oeste #75, Quemado de Güines",

    /* Pie de página y noticias */
    "Desde 1994, una casa de fe para la comunidad.": "Since 1994, a house of faith for the community.",
    "Secciones": "Sections",
    "Recibe noticias": "Get church news",
    "Déjanos tu correo y te escribiremos con avisos de la iglesia.":
      "Leave us your email and we will write to you with church news.",
    "tu@correo.com": "you@email.com",
    "Tu correo electrónico": "Your email address",
    "Suscribirme": "Subscribe",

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

    /* Metadatos */
    "Iglesia Pentecostal Elim en Quemado de Güines, Villa Clara, Cuba. Horarios de servicios, historia desde 1994, galería, ministerios y contacto. Pastores Alejandro García y Gretel Mozas.":
      "Iglesia Pentecostal Elim in Quemado de Güines, Villa Clara, Cuba. Service times, history since 1994, gallery, ministries, and contact. Pastors Alejandro García and Gretel Mozas.",
    "Una casa de fe en Quemado de Güines, Villa Clara. Servicios sábados, domingos y martes. Todos son bienvenidos.":
      "A house of faith in Quemado de Güines, Villa Clara. Services on Saturdays, Sundays, and Tuesdays. Everyone is welcome."
  };

  /* Frases para textos compuestos (resumen, fechas con lugar, captions…) */
  var PHRASES = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });

  function translateString(s) {
    if (!s || !/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(s)) return s;
    var trimmed = s.trim();
    if (Object.prototype.hasOwnProperty.call(DICT, trimmed)) {
      return s.replace(trimmed, DICT[trimmed]);
    }
    var out = s;
    out = out.replace(/^(\s*)Donar (\$[\d.]+) cada mes(\s*)$/, "$1Give $2 monthly$3");
    out = out.replace(/^(\s*)Donar (\$[\d.]+)(\s*)$/, "$1Give $2$3");
    out = out.replace(/(\d+) fotos\b/g, "$1 photos");
    out = out.replace(/(\d+) foto\b/g, "$1 photo");
    out = out.replace(/ \/ mes\b/g, " / month");
    PHRASES.forEach(function (es) {
      if (es.length < 4) return;
      if (out.indexOf(es) !== -1) out = out.split(es).join(DICT[es]);
    });
    return out;
  }

  var lang = "es";
  try {
    var saved = window.localStorage.getItem("iglesia-elim-lang");
    if (saved === "en" || saved === "es") lang = saved;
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
      if (p.id === "langBtn") return false;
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
    applying = false;
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "es";
    try { window.localStorage.setItem("iglesia-elim-lang", lang); } catch (e) {}
    applyAll();
  }

  /* Textos dinámicos (resumen de donación, lightbox…): si el JS de la
     página escribe texto nuevo en español, se traduce al momento. */
  var observer = new MutationObserver(function (mutations) {
    if (applying) return;
    applying = true;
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
    applying = false;
  });

  function init() {
    var btn = document.getElementById("langBtn");
    if (btn) {
      btn.addEventListener("click", function (e) {
        var span = e.target.closest("[data-lang]");
        setLang(span ? span.getAttribute("data-lang") : (lang === "es" ? "en" : "es"));
      });
    }
    applyAll();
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
