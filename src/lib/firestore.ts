import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";

const FIRESTORE_PROJECT_ID =
  process.env.GOOGLE_CLOUD_PROJECT ?? "gdp-event-z7gtgv";
const COLECCION_CARTAS = "cartas";

export interface CartaFirestoreInput {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  indice_portarse_bien: number;
  razon_portarse_bien?: string;
}

export interface CartaRecienteResumen {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  indice_portarse_bien: number;
  razon_portarse_bien?: string;
}

const INDICE_POR_DEFECTO = 85;

function normalizarIndice(valor: unknown): number {
  if (typeof valor !== "number" || !Number.isFinite(valor)) {
    return INDICE_POR_DEFECTO;
  }
  return Math.max(0, Math.min(100, Math.round(valor)));
}

const globalForFirestore = globalThis as typeof globalThis & {
  __firestoreClient?: Firestore;
};

function getFirestoreClient(): Firestore {
  if (!globalForFirestore.__firestoreClient) {
    globalForFirestore.__firestoreClient = new Firestore({
      projectId: FIRESTORE_PROJECT_ID,
    });
  }
  return globalForFirestore.__firestoreClient;
}

function normalizarTimestamp(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

/**
 * Guarda una carta y la respuesta de Santa en la colección `cartas` de Firestore.
 */
export async function guardarCartaEnFirestore(
  datos: CartaFirestoreInput
): Promise<{ id: string; createdAt: string }> {
  const db = getFirestoreClient();
  const docData: Record<string, unknown> = {
    nombre: datos.nombre,
    ciudad: datos.ciudad,
    carta: datos.carta,
    respuesta: datos.respuesta,
    indice_portarse_bien: normalizarIndice(datos.indice_portarse_bien),
    createdAt: FieldValue.serverTimestamp(),
  };

  if (datos.razon_portarse_bien) {
    docData.razon_portarse_bien = datos.razon_portarse_bien;
  }

  const docRef = await db.collection(COLECCION_CARTAS).add(docData);

  return {
    id: docRef.id,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Obtiene las cartas más recientes ordenadas por `createdAt` descendente,
 * devolviendo únicamente `id`, `nombre`, `ciudad`, `respuesta` y `createdAt`.
 */
export async function obtenerCartasRecientesFirestore(
  limite = 20
): Promise<CartaRecienteResumen[]> {
  const db = getFirestoreClient();
  const snapshot = await db
    .collection(COLECCION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .select(
      "nombre",
      "ciudad",
      "respuesta",
      "createdAt",
      "indice_portarse_bien",
      "razon_portarse_bien"
    )
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt: normalizarTimestamp(data.createdAt),
      indice_portarse_bien: normalizarIndice(data.indice_portarse_bien),
      ...(typeof data.razon_portarse_bien === "string" &&
      data.razon_portarse_bien.trim()
        ? { razon_portarse_bien: data.razon_portarse_bien.trim() }
        : {}),
    };
  });
}
