# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva en español donde las personas pueden escribir y enviar su carta navideña al Polo Norte y recibir de inmediato una postal aérea personalizada con la respuesta de Santa Claus, además de consultar las cartas recientes enviadas en el buzón.

---

## 2. Stack técnico

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, `output: "standalone"`, `cacheComponents: true`)
- **UI y lenguaje:** React `19.3.1`, TypeScript `^5`
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/turbopack` `4.3.3`) y CSS personalizado en [globals.css](src/app/globals.css)
- **Tipografía:** `next/font/google` con `Berkshire_Swash` (títulos de cuento) y `Nunito` (textos y formularios)
- **Backend / API:** Route Handler de Next.js (`/api/carta`) con `GET` y `POST`
- **Contenedor:** Docker multi-etapa basado en `node:22-alpine` listo para Google Cloud Run (puerto `8080`)
- **Linting:** ESLint `^10` con `eslint-config-next` `16.5.1`

---

## 3. Funcionalidades

### Formulario (*Escribe tu carta*)
- Campos: **Tu nombre** (`maxLength: 80`), **Tu ciudad** (`maxLength: 80`) y **Tu carta para Santa** (`maxLength: 500`, con contador de caracteres en tiempo real).
- **Sugerencias rápidas:** 4 botones con frases predefinidas (*Deseo para mi familia*, *Saludo a Rodolfo y los elfos*, *Agradecimiento navideño*, *Un deseo especial*) que se insertan o concatenan en el texto de la carta respetando el límite de 500 caracteres.
- Validación en cliente y servidor (campos obligatorios no vacíos y longitud máxima de 500 caracteres) con mensajes de error accesibles (`role="alert"`).
- Estado de carga animado mientras se envía la carta (`POST /api/carta`).

### Postal (*Postal de Santa*)
- Al enviar la carta, se muestra automáticamente la respuesta de Santa dentro de una tarjeta con estilo de **postal aérea** (borde diagonal rojo, blanco y azul mediante `.airmail-border`).
- Incluye encabezado *Correo Aéreo • Polo Norte*, destinatario (`nombre` y `ciudad`), sello decorativo (*Sello Oficial — Polo Norte ❄️*), cuerpo de respuesta y fecha/hora de recepción formateada en `es-MX`.
- Si aún no se ha enviado ni seleccionado ninguna carta, muestra un estado vacío con instrucciones.

### Cartas recientes (*Cartas recientes (N)*)
- Pestaña con el conteo en vivo de las cartas almacenadas (`GET /api/carta` con `Cache-Control: no-store`).
- Lista desplazable con nombre, ciudad, fecha, extracto de la carta y un botón **Ver postal de respuesta →** que carga esa postal en la pestaña *Postal de Santa*.

---

## 4. Estructura de archivos

```text
correspondencia-de-santa-v1/
├── Dockerfile                    # Imagen multi-etapa para producción en Cloud Run (puerto 8080)
├── next.config.ts                # Configuración Next.js (output: "standalone", Turbopack)
├── package.json                  # Dependencias y scripts (dev, build, start, lint)
├── AGENTS.md                     # Reglas de Next.js para agentes
├── SPEC.md                       # Especificación técnica del proyecto
├── public/                       # Recursos estáticos públicos
└── src/
    ├── app/
    │   ├── layout.tsx            # Layout raíz, metadatos y fuentes (Berkshire_Swash, Nunito)
    │   ├── globals.css           # Estilos globales, cielo invernal, animaciones y borde airmail
    │   ├── page.tsx              # Interfaz principal (formulario, buzón, pestañas e insignia)
    │   └── api/
    │       └── carta/
    │           └── route.ts      # API REST: GET (listar cartas) y POST (validar y responder)
    ├── components/
    │   └── WinterDecor.tsx       # Decoraciones SVG cartoon/anime (cielo, nieve, elfo, acebo, galleta)
    └── lib/
        └── santa.ts              # Generador de respuestas de Santa y almacén en memoria
```

---

## 5. Cómo correr en local

Requisitos: Node.js 20+ (recomendado Node.js 22) y `npm`.

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

Otros comandos útiles:
- Verificar ESLint: `npm run lint`
- Compilar para producción: `npm run build`
- Iniciar build de producción en local: `npm run start`

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye un [Dockerfile](Dockerfile) configurado con `output: "standalone"`, usuario no-root `nextjs` y exposición en el puerto `8080` (`HOSTNAME="0.0.0.0"`). También existen `.dockerignore` y `.gcloudignore`.

### Opción A: Despliegue directo desde el código fuente
```bash
gcloud run deploy correspondencia-de-santa \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

### Opción B: Construir imagen con Cloud Build y desplegar
```bash
gcloud builds submit --tag gcr.io/TU_PROYECTO_ID/correspondencia-de-santa
gcloud run deploy correspondencia-de-santa \
  --image gcr.io/TU_PROYECTO_ID/correspondencia-de-santa \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas deterministas:** En [src/lib/santa.ts](src/lib/santa.ts), `generarRespuesta()` selecciona una de 4 plantillas cálidas en español mediante un hash simple sobre `nombre|ciudad|carta` e incluye un extracto de hasta 75 caracteres. Se diseñó como una función pura y desacoplada para facilitar su reemplazo futuro por un modelo de IA.
- **Almacenamiento en memoria (`globalThis.__cartasSanta`):** Las cartas se guardan en un arreglo en memoria del proceso Node.js con un límite máximo de **50 registros** (`MAX_CARTAS_EN_MEMORIA = 50`). Esto evita depender de una base de datos en esta primera versión, aunque implica que los datos se pierden al reiniciar el servidor o escalar a múltiples instancias en Cloud Run.
- **Estética cartoon/anime invernal sin librerías externas de iconos/animación:** Todas las ilustraciones (cielo nocturno con nubes, destellos dorados, copos de nieve, tapas de nieve, elfo, acebo y galleta de jengibre) se implementaron con SVG en [WinterDecor.tsx](src/components/WinterDecor.tsx) y CSS en [globals.css](src/app/globals.css), manteniendo el bundle ligero y con soporte para `prefers-reduced-motion`.
- **Modo `standalone` en Next.js:** Configurado en [next.config.ts](next.config.ts) para producir imágenes Docker pequeñas y rápidas de arrancar en Cloud Run.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda:** Reemplazar la lógica de plantillas en `generarRespuesta()` ([src/lib/santa.ts](src/lib/santa.ts)) por una integración con un LLM (por ejemplo, Gemini API) que genere respuestas únicas y contextuales manteniendo un tono festivo y seguro.
- **Guardar las cartas de forma permanente:** Sustituir el almacén en memoria (`globalThis.__cartasSanta`) por una base de datos persistente (como Cloud Firestore, Cloud SQL / PostgreSQL o Supabase) para conservar el historial entre reinicios y entre múltiples réplicas en Cloud Run.
- **Pruebas automatizadas:** Agregar pruebas unitarias (validación y generación de respuestas en `santa.ts` y `route.ts`) y pruebas end-to-end del flujo completo de envío y lectura de postales.
- **Moderación y límites de tasa (rate limiting):** Incorporar protección contra spam y filtrado de contenido antes de persistir cartas públicas en producción.
