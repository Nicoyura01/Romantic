// Configuración de cada página personalizada.
// Cada pedido es un link con ?d=<datos codificados>, así una sola web sirve para todos los clientes.

export const TEMAS = {
  sanvalentin: { nombre: "San Valentín", emoji: "❤️" },
  navidad: { nombre: "Navidad", emoji: "🎄" },
  aniversario: { nombre: "Aniversario", emoji: "💍" },
  anionuevo: { nombre: "Año Nuevo", emoji: "🥂" },
};

// Valores por defecto: la página original (sin ?d= se ve igual que antes).
export const POR_DEFECTO = {
  tema: "sanvalentin",
  pregunta: "¿Ely, quieres ser mi San Valentín?",
  mensaje: "Quiero que seas el amor de mi vida y celebrar todos los siguientes a tu lado.",
  si: "¡Claro que sí!",
  no: "No, gracias",
  final: "SERÁS LA MUJER MÁS AMADA DEL UNIVERSO",
  firma: "Avy Jorrāelan",
  iniciales: "N & E",
};

// Ejemplos listos para mostrar a clientes (demos de venta).
export const EJEMPLOS = {
  navidad: {
    tema: "navidad",
    pregunta: "¿Pasarías la Navidad conmigo?",
    mensaje: "Este año el mejor regalo bajo el árbol eres tú.",
    si: "¡Sí, obvio!",
    no: "No",
    final: "ERES MI REGALO FAVORITO 🎁",
    firma: "Con todo mi amor",
    iniciales: "T & Y",
  },
  aniversario: {
    tema: "aniversario",
    pregunta: "¿Seguimos escribiendo nuestra historia?",
    mensaje: "Un año más a tu lado y todavía me pones nervioso.",
    si: "¡Para siempre!",
    no: "Mmm, no",
    final: "FELIZ ANIVERSARIO, AMOR",
    firma: "Te amo",
    iniciales: "T & Y",
  },
  anionuevo: {
    tema: "anionuevo",
    pregunta: "¿Empezamos el año juntos?",
    mensaje: "Mi único propósito para este año es seguir eligiéndote.",
    si: "¡Brindemos!",
    no: "Paso",
    final: "QUE ESTE AÑO SEA NUESTRO 🥂",
    firma: "Feliz Año Nuevo",
    iniciales: "T & Y",
  },
};

export function codificar(datos) {
  const bytes = new TextEncoder().encode(JSON.stringify(datos));
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodificar(texto) {
  try {
    const b64 = texto.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

export function leerConfig(search = window.location.search) {
  const params = new URLSearchParams(search);
  const ejemplo = params.get("ejemplo");
  const datos = params.get("d") ? decodificar(params.get("d")) : null;
  const base = ejemplo && EJEMPLOS[ejemplo] ? EJEMPLOS[ejemplo] : {};
  const config = { ...POR_DEFECTO, ...base, ...(datos || {}) };
  if (!TEMAS[config.tema]) config.tema = POR_DEFECTO.tema;
  return config;
}

export function crearLink(datos) {
  const url = new URL(window.location.href);
  url.search = "?d=" + codificar(datos);
  url.hash = "";
  return url.toString();
}
