export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRecord extends CartaInput {
  id: string;
  respuesta: string;
  creadaEn: string;
}

type PlantillaSanta = (datos: {
  nombre: string;
  ciudad: string;
  extracto: string;
}) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad, extracto }) =>
    `¡Ho, ho, ho! Querido/a ${nombre} desde ${ciudad}:

Muchas gracias por tu hermosa carta ("${extracto}"). Apenas llegó al Polo Norte, los elfos del taller dejaron sus martillos de juguete para leerla junto a la chimenea.

Rodolfo ya está practicando su vuelo nocturno y su nariz roja brilla más que nunca para guiar nuestro trineo hacia ${ciudad} esta Nochebuena. Sigue compartiendo alegría con quienes te rodean.

Con todo cariño navideño,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `¡Feliz Navidad anticipada, ${nombre}!

Tu carta viajó veloz desde ${ciudad} hasta mi escritorio cubierto de nieve. Te agradezco de corazón tus palabras ("${extracto}") y el cariño que pusiste al escribirlas.

Mientras termino de revisar la lista de deseos con una taza de chocolate caliente, los elfos ya están preparando el trineo y ajustando los cascabeles para que Rodolfo ilumine la ruta sobre ${ciudad}.

Un abrazo gigante desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `¡Hola, ${nombre} de ${ciudad}!

¡Qué alegría recibir noticias tuyas! Gracias por tomarte el tiempo de enviarme esta carta ("${extracto}"). Aquí en el taller, los elfos aplaudieron entusiasmados al escuchar tu mensaje.

Nuestro trineo ya reluce recién pulido y Rodolfo está descansando junto al establo para tener energía de sobra cuando sobrevolemos los cielos de ${ciudad}. Nunca dejes de creer en la magia de estas fechas.

Con los mejores deseos festivos,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `Querido/a ${nombre}, allá en ${ciudad}:

Recibí tu carta con una gran sonrisa ("${extracto}") y quiero agradecerte sinceramente por compartir tus ilusiones conmigo. Cartas como la tuya llenan de calor todo el Polo Norte.

Los elfos ya anotaron cada detalle en el gran libro dorado, mientras el trineo y Rodolfo esperan listos para emprender el viaje más especial del año rumbo a ${ciudad}.

¡Que la paz y la alegría iluminen tu hogar!
Santa Claus`,
];

function crearExtracto(carta: string, max = 75): string {
  const limpia = carta.replace(/\s+/g, " ").trim();
  if (limpia.length <= max) return limpia;
  return `${limpia.slice(0, max - 1).trimEnd()}…`;
}

function seleccionarIndice(semilla: string, total: number): number {
  let hash = 0;
  for (let i = 0; i < semilla.length; i += 1) {
    hash = (hash * 31 + semilla.charCodeAt(i)) >>> 0;
  }
  return hash % total;
}

/**
 * Genera una respuesta cálida y festiva de Santa Claus en español.
 * Función pura y desacoplada para poder sustituirse fácilmente en el futuro
 * por una llamada a un modelo de IA.
 */
export function generarRespuesta({ nombre, ciudad, carta }: CartaInput): string {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const extracto = crearExtracto(carta);
  const indice = seleccionarIndice(
    `${nombreLimpio}|${ciudadLimpia}|${carta}`,
    PLANTILLAS_SANTA.length
  );

  return PLANTILLAS_SANTA[indice]({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    extracto,
  });
}

const MAX_CARTAS_EN_MEMORIA = 50;

const globalStore = globalThis as typeof globalThis & {
  __cartasSanta?: CartaRecord[];
};

function getStore(): CartaRecord[] {
  if (!globalStore.__cartasSanta) {
    globalStore.__cartasSanta = [];
  }
  return globalStore.__cartasSanta;
}

export function guardarCarta(
  input: CartaInput,
  respuesta: string
): CartaRecord {
  const registro: CartaRecord = {
    id: crypto.randomUUID(),
    nombre: input.nombre.trim(),
    ciudad: input.ciudad.trim(),
    carta: input.carta.trim(),
    respuesta,
    creadaEn: new Date().toISOString(),
  };

  const store = getStore();
  store.unshift(registro);
  if (store.length > MAX_CARTAS_EN_MEMORIA) {
    store.length = MAX_CARTAS_EN_MEMORIA;
  }

  return registro;
}

export function obtenerCartasRecientes(): CartaRecord[] {
  return [...getStore()];
}
