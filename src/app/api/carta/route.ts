import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { guardarCartaEnFirestore } from "@/lib/firestore";

const MODELO_SANTA = "gemini-3.8-flash";
const VERTEX_PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT ?? "gdp-event-z7gtgv";
const VERTEX_LOCATION = "global";
const MAX_CARTA_CARACTERES = 500;

const ai = new GoogleGenAI({
  vertexai: true,
  project: VERTEX_PROJECT_ID,
  location: VERTEX_LOCATION,
});

interface RespuestaSantaGenerada {
  respuesta: string;
  indice_portarse_bien: number;
  razon_portarse_bien: string;
}

function normalizarIndicePortarseBien(valor: unknown): number {
  if (typeof valor !== "number" || !Number.isFinite(valor)) {
    return 85;
  }
  return Math.max(0, Math.min(100, Math.round(valor)));
}

async function generarRespuestaSanta(datos: {
  nombre: string;
  ciudad: string;
  carta: string;
}): Promise<RespuestaSantaGenerada> {
  const response = await ai.models.generateContent({
    model: MODELO_SANTA,
    contents: `Nombre: ${datos.nombre}\nCiudad: ${datos.ciudad}\nCarta:\n${datos.carta}`,
    config: {
      systemInstruction:
        "Eres Santa Claus tomándote un descanso con una taza de chocolate caliente para responder cartas en español. " +
        "Escribe un mensaje alegre, divertido y muy personalizado para Nombre, hasta Ciudad. " +
        "Comenta con buen humor y entusiasmo lo que escribió en su carta. " +
        "Cuenta una breve anécdota graciosa que acaba de ocurrir en el taller, como que los elfos hicieron una guerra de bolas de nieve o que Rodolfo estuvo practicando sus aterrizajes en los tejados. " +
        "Limítate a 2 o 3 párrafos ágiles y llenos de energía festiva, y cierra con una despedida cariñosa firmada por Santa Claus. " +
        "Además, haz una estimación humorística de qué tan bien se portó el autor según su carta: " +
        "devuelve 'indice_portarse_bien' como un entero del 0 al 100 (porcentaje de Ángel) y 'razon_portarse_bien' como una mini-razón chistosa de 3 o 4 palabras (ej. 'Mucho chocolate, pocas peleas').",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          respuesta: {
            type: Type.STRING,
            description: "La respuesta completa y festiva de Santa Claus en español.",
          },
          indice_portarse_bien: {
            type: Type.INTEGER,
            description: "Porcentaje entero del 0 al 100 de qué tan bien se portó (Ángel).",
          },
          razon_portarse_bien: {
            type: Type.STRING,
            description: "Mini-razón chistosa de 3 o 4 palabras.",
          },
        },
        required: ["respuesta", "indice_portarse_bien", "razon_portarse_bien"],
      },
    },
  });

  const rawText = response.text?.trim();
  if (!rawText) {
    throw new Error("El modelo no devolvió texto en la respuesta.");
  }

  let parsed: Partial<RespuestaSantaGenerada>;
  try {
    parsed = JSON.parse(rawText) as Partial<RespuestaSantaGenerada>;
  } catch {
    throw new Error("El modelo devolvió un JSON inválido.");
  }

  const respuesta = parsed.respuesta?.trim();
  if (!respuesta) {
    throw new Error("El modelo no devolvió texto en el campo respuesta.");
  }

  const razon =
    typeof parsed.razon_portarse_bien === "string" &&
    parsed.razon_portarse_bien.trim()
      ? parsed.razon_portarse_bien.trim()
      : "Espíritu navideño aprobado";

  return {
    respuesta,
    indice_portarse_bien: normalizarIndicePortarseBien(
      parsed.indice_portarse_bien
    ),
    razon_portarse_bien: razon,
  };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser JSON válido." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Datos inválidos en la solicitud." },
      { status: 400 }
    );
  }

  const { nombre, ciudad, carta } = body as Record<string, unknown>;

  if (
    typeof nombre !== "string" ||
    typeof ciudad !== "string" ||
    typeof carta !== "string"
  ) {
    return NextResponse.json(
      { error: "Los campos nombre, ciudad y carta deben ser texto." },
      { status: 400 }
    );
  }

  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const cartaLimpia = carta.trim();

  if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
    return NextResponse.json(
      { error: "Por favor completa tu nombre, tu ciudad y tu carta para Santa." },
      { status: 400 }
    );
  }

  if (cartaLimpia.length > MAX_CARTA_CARACTERES) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres.`,
      },
      { status: 400 }
    );
  }

  let resultadoSanta: RespuestaSantaGenerada;
  try {
    resultadoSanta = await generarRespuestaSanta({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
    });
  } catch (err) {
    console.error("Error al generar respuesta con Vertex AI:", err);
    return NextResponse.json(
      {
        error:
          "No se pudo conectar con la oficina de Santa en Vertex AI. Inténtalo de nuevo en unos momentos.",
      },
      { status: 502 }
    );
  }

  let id = crypto.randomUUID();
  let createdAt = new Date().toISOString();

  try {
    const guardado = await guardarCartaEnFirestore({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
      respuesta: resultadoSanta.respuesta,
      indice_portarse_bien: resultadoSanta.indice_portarse_bien,
      razon_portarse_bien: resultadoSanta.razon_portarse_bien,
    });
    id = guardado.id;
    createdAt = guardado.createdAt;
  } catch (err) {
    console.error("Error al guardar la carta en Firestore:", err);
  }

  return NextResponse.json(
    {
      carta: {
        id,
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        respuesta: resultadoSanta.respuesta,
        createdAt,
        indice_portarse_bien: resultadoSanta.indice_portarse_bien,
        razon_portarse_bien: resultadoSanta.razon_portarse_bien,
      },
      respuesta: resultadoSanta.respuesta,
    },
    { status: 201 }
  );
}
