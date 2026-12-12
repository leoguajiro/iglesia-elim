/* Eventos de la Iglesia Elim — UN SOLO LUGAR PARA AÑADIR EVENTOS.
   Para añadir un evento nuevo: copia un bloque {...} , pégalo al
   principio de la lista, cambia id, titulo, fecha, descripcion,
   portada y fotos. Las fotos van en la carpeta assets/ .
   Recuerda añadir título, descripción y captions al diccionario de idioma.js.
   fecha: escribe la fecha como quieras, por ejemplo "6 de diciembre de 2026".
   Si no sabes la fecha todavía, déjala en "" y no se muestra fecha.
   portada: la foto que se ve en la tarjeta de la pantalla principal.
   fotos: todas las fotos de ese evento, en el orden en que quieres verlas.
*/
var EVENTS = [
  {
    id: "servicio-bautismo",
    titulo: "Servicio de Bautismo",
    fecha: "",
    lugar: "Templo Elim",
    descripcion: "Servicio de bautismo en la iglesia: vidas nuevas en Cristo, con la familia de fe reunida para celebrar.",
    portada: "assets/bautismo-servicio-04.jpg",
    fotos: [
      { src: "assets/bautismo-servicio-01.jpg", caption: "Bautismo en el bautisterio" },
      { src: "assets/bautismo-servicio-02.jpg", caption: "La congregación reunida en el servicio" },
      { src: "assets/bautismo-servicio-03.jpg", caption: "Bautismo en el bautisterio" },
      { src: "assets/bautismo-servicio-04.jpg", caption: "Los bautizados junto al pastor" }
    ]
  },
  {
    id: "cafe-con-jesus",
    titulo: "Café con Jesús",
    fecha: "",
    lugar: "Quemado de Güines",
    descripcion: "Café gratuito, conversación y oración con personas de la comunidad. Visión para evangelizar.",
    portada: "assets/cafe-con-jesus-01.jpg",
    fotos: [
      { src: "assets/cafe-con-jesus-01.jpg", caption: "Sirviendo café en el parque" },
      { src: "assets/cafe-con-jesus-02.jpg", caption: "Conversando con personas de la comunidad" },
      { src: "assets/cafe-con-jesus-03.jpg", caption: "Compartiendo café y literatura" },
      { src: "assets/cafe-con-jesus-04.jpg", caption: "El equipo de Café con Jesús" },
      { src: "assets/cafe-con-jesus-05.jpg", caption: "Tablero 'Mi Petición' y cartel de Café con Jesús" },
      { src: "assets/cafe-con-jesus-06.jpg", caption: "Sirviendo café a las personas del parque" },
      { src: "assets/cafe-con-jesus-07.jpg", caption: "Una persona deja su petición" },
      { src: "assets/cafe-con-jesus-08.jpg", caption: "Ofreciendo café y oración" }
    ]
  },
  {
    id: "bautismo-mar",
    titulo: "Bautismo en el mar",
    fecha: "",
    lugar: "",
    descripcion: "Vidas nuevas en Cristo: bautismos en el mar, a lo largo de los años.",
    portada: "assets/bautismo-mar.jpg",
    fotos: [
      { src: "assets/bautismo-mar.jpg", caption: "Bautismo en el mar" }
    ]
  },
  {
    id: "alabanza-adoracion",
    titulo: "Alabanza y adoración",
    fecha: "",
    lugar: "Templo Elim",
    descripcion: "Servicios, alabanza y celebraciones: así se vive la fe en Elim.",
    portada: "assets/alabanza.jpg",
    fotos: [
      { src: "assets/templo-exterior.jpg", caption: "El templo Elim por fuera" },
      { src: "assets/alabanza.jpg", caption: "Grupo de alabanza durante un servicio" },
      { src: "assets/congregacion.jpg", caption: "La congregación reunida en el templo" },
      { src: "assets/interior-templo.jpg", caption: "Interior del templo Elim" },
      { src: "assets/altar.jpg", caption: "Miembros de la iglesia junto al altar" }
    ]
  },
  {
    id: "ninos-oracion",
    titulo: "Niños y oración",
    fecha: "",
    lugar: "Templo Elim",
    descripcion: "Los más pequeños también tienen su espacio para cantar, aprender de la Biblia y crecer en la fe, y la iglesia ora unos por otros.",
    portada: "assets/ninos.jpg",
    fotos: [
      { src: "assets/ninos.jpg", caption: "Niños de la iglesia participando en un servicio" },
      { src: "assets/oracion.jpg", caption: "Miembros de la iglesia orando unos por otros" }
    ]
  }
];
