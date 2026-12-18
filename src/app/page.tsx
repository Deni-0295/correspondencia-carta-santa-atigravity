"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CartoonElfBadge,
  CornerSnowCap,
  GingerbreadCookie,
  HollyCorner,
  SantaPostageStamp,
  SnowCapTop,
  StarCookie,
  WingedEnvelope,
  WinterSkyBackdrop,
} from "@/components/WinterDecor";

const MAX_CARACTERES = 500;

type TabActiva = "postal" | "recientes";

interface PostalSanta {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  indice_portarse_bien?: number;
  razon_portarse_bien?: string;
}

function obtenerPorcentajeAngel(indice?: number): number {
  if (typeof indice !== "number" || !Number.isFinite(indice)) {
    return 85;
  }
  return Math.max(0, Math.min(100, Math.round(indice)));
}

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-MX", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tabActiva, setTabActiva] = useState<TabActiva>("postal");
  const [postalActual, setPostalActual] = useState<PostalSanta | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<PostalSanta[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  const cargarRecientes = useCallback(async () => {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: PostalSanta[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial; se reintenta al enviar o cambiar de pestaña
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    let activo = true;
    fetch("/api/cartas", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cartas?: PostalSanta[] } | null) => {
        if (activo && data && Array.isArray(data.cartas)) {
          setCartasRecientes(data.cartas);
        }
      })
      .catch(() => {
        // Silencioso en carga inicial
      })
      .finally(() => {
        if (activo) setCargandoRecientes(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const manejarEnvio = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError("Por favor completa tu nombre, tu ciudad y tu carta para Santa.");
      return;
    }

    if (cartaLimpia.length > MAX_CARACTERES) {
      setError(`Tu carta no puede superar los ${MAX_CARACTERES} caracteres.`);
      return;
    }

    setEnviando(true);
    setTabActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: PostalSanta;
        respuesta?: string;
        error?: string;
      };

      const respuestaTexto = data.respuesta ?? data.carta?.respuesta;

      if (!res.ok || !respuestaTexto) {
        setError(
          data.error ?? "No pudimos entregar tu carta. Inténtalo de nuevo."
        );
        return;
      }

      const postalRecibida: PostalSanta = data.carta ?? {
        id: crypto.randomUUID(),
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        respuesta: respuestaTexto,
        createdAt: new Date().toISOString(),
      };

      setPostalActual(postalRecibida);
      setCarta("");
      await cargarRecientes();
    } catch {
      setError(
        "Ocurrió un problema de conexión con el Polo Norte. Inténtalo nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  };

  const caracteresRestantes = MAX_CARACTERES - carta.length;

  return (
    <div className="winter-night-sky relative flex min-h-screen flex-col overflow-x-hidden px-4 py-6 text-[#2b1b17] sm:px-6 lg:px-8">
      <WinterSkyBackdrop />

      {/* Header flotante estilo tarjeta invernal */}
      <header className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="relative rounded-2xl border border-white/25 bg-[#22255c]/75 px-5 py-4 shadow-[0_14px_35px_rgba(12,15,48,0.45)] backdrop-blur-md sm:px-7 sm:py-5">
          <CornerSnowCap side="left" className="absolute -top-3 left-3" />
          <CornerSnowCap side="right" className="absolute -top-3 right-3" />
          <CartoonElfBadge className="absolute -top-8 left-4 h-12 w-12" />
          <HollyCorner className="absolute -top-3 -right-2 rotate-12" />

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h1 className="font-display text-2xl tracking-wide text-[#fde68a] drop-shadow-[0_2px_8px_rgba(15,23,42,0.75)] sm:text-3xl">
                La Correspondencia de Santa
              </h1>
              <p className="mt-1 text-xs leading-relaxed font-medium text-[#e0e7ff]/90 sm:text-sm">
                Escribe tu carta navideña, envíala directo al taller y recibe
                una postal personalizada desde el Polo Norte.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#fde047]/80 bg-gradient-to-b from-[#ea580c] to-[#c2410c] px-4 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#fef9c3] shadow-[0_4px_14px_rgba(234,88,12,0.35)]">
                <span aria-hidden="true" className="text-[#fde047]">
                  ✦
                </span>
                <span>CORREO OFICIAL DEL POLO NORTE</span>
                <span aria-hidden="true" className="text-[#fde047]">
                  ✦
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/40 bg-[#181b4b]/75 px-3.5 py-1.5 text-xs font-semibold text-[#e0e7ff]">
                <span aria-hidden="true">✉️</span>
                <span>Entrega directa a la oficina de Santa Claus</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto my-7 w-full max-w-6xl flex-1">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[360px_1fr] lg:items-start">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="relative rounded-3xl border-2 border-[#ebd5b3] bg-[#fffaf0] p-5 shadow-[0_18px_40px_rgba(16,14,52,0.4)] sm:p-6"
          >
            <SnowCapTop />

            <div className="rounded-2xl border border-dashed border-[#e3cba4] bg-[#fffdf7]/80 p-4 sm:p-5">
              <div className="mb-4">
                <h2
                  id="titulo-formulario"
                  className="font-display flex items-center gap-2 text-2xl text-[#b91c1c]"
                >
                  <span>Escribe tu carta</span>
                  <span aria-hidden="true" className="text-xl">
                    ✉️
                  </span>
                </h2>
                <p className="mt-1 text-xs leading-relaxed font-medium text-[#5c4033] sm:text-sm">
                  Completa tus datos para que Santa sepa a dónde enviar tu
                  postal.
                </p>
              </div>

              <form onSubmit={manejarEnvio} className="space-y-3.5" noValidate>
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-1 block text-xs font-extrabold text-[#3f2720]"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    maxLength={80}
                    value={nombre}
                    onChange={(e) => {
                      setNombre(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Ej. Sofía"
                    className="w-full rounded-xl border border-[#dfc39b] bg-white px-3.5 py-2 text-sm font-medium text-[#2b1b17] placeholder:text-[#9c826b] focus:border-[#dc2626] focus:ring-3 focus:ring-[#dc2626]/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ciudad"
                    className="mb-1 block text-xs font-extrabold text-[#3f2720]"
                  >
                    Tu ciudad
                  </label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    required
                    maxLength={80}
                    value={ciudad}
                    onChange={(e) => {
                      setCiudad(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Ej. Santiago, Madrid, Bogotá"
                    className="w-full rounded-xl border border-[#dfc39b] bg-white px-3.5 py-2 text-sm font-medium text-[#2b1b17] placeholder:text-[#9c826b] focus:border-[#dc2626] focus:ring-3 focus:ring-[#dc2626]/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="carta"
                    className="mb-1 block text-xs font-extrabold text-[#3f2720]"
                  >
                    Tu carta para Santa
                  </label>
                  <textarea
                    id="carta"
                    name="carta"
                    required
                    rows={5}
                    maxLength={MAX_CARACTERES}
                    value={carta}
                    onChange={(e) => {
                      setCarta(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Querido Santa, este año me gustaría compartir..."
                    className="w-full resize-y rounded-xl border border-[#dfc39b] bg-white px-3.5 py-2.5 text-sm leading-relaxed font-medium text-[#2b1b17] placeholder:text-[#9c826b] focus:border-[#dc2626] focus:ring-3 focus:ring-[#dc2626]/15 focus:outline-none"
                  />
                  <div className="mt-1 flex justify-end">
                    <span
                      className={`text-[11px] font-bold ${
                        caracteresRestantes < 40
                          ? "text-[#dc2626]"
                          : "text-[#8a6f5a]"
                      }`}
                    >
                      {carta.length}/{MAX_CARACTERES}
                    </span>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#fca5a5] bg-[#fef2f2] px-3.5 py-2.5 text-xs font-bold text-[#991b1b]"
                  >
                    {error}
                  </div>
                )}

                <div className="relative pt-1">
                  <button
                    type="submit"
                    disabled={enviando}
                    className="flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-[#991b1b] bg-gradient-to-b from-[#fb5668] to-[#dc2626] px-5 py-3 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(220,38,38,0.35)] transition hover:from-[#fb7185] hover:to-[#b91c1c] focus:ring-4 focus:ring-[#ef4444]/35 focus:outline-none active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    <span aria-hidden="true" className="text-[#fde047]">
                      ✦
                    </span>
                    <span>
                      {enviando
                        ? "Enviando al Polo Norte..."
                        : "Enviar carta al Polo Norte"}
                    </span>
                    <span aria-hidden="true" className="text-[#fde047]">
                      ✦
                    </span>
                  </button>
                  <WingedEnvelope className="absolute -right-4 -bottom-4" />
                </div>
              </form>
            </div>
          </section>

          {/* Panel derecho: Buzón Postal Navideño */}
          <section
            aria-labelledby="titulo-buzon"
            className="relative rounded-3xl border-2 border-[#ebd5b3] bg-[#fffaf0] p-5 shadow-[0_18px_40px_rgba(16,14,52,0.4)] sm:p-6"
          >
            <SnowCapTop />
            <HollyCorner className="absolute -top-3 -right-3 rotate-12" />

            <div className="rounded-2xl border border-dashed border-[#e3cba4] bg-[#fffdf7]/80 p-4 sm:p-6">
              <div className="mb-4">
                <h2
                  id="titulo-buzon"
                  className="font-display text-2xl text-[#b47b2b] sm:text-3xl"
                >
                  Buzón Postal Navideño
                </h2>
                <p className="mt-1 text-xs font-medium text-[#5c4033] sm:text-sm">
                  Revisa la respuesta de Santa o explora las cartas recientes.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Opciones del buzón postal"
                className="mb-5 flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === "postal"}
                  onClick={() => setTabActiva("postal")}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                    tabActiva === "postal"
                      ? "bg-gradient-to-b from-[#fb5668] to-[#dc2626] text-white shadow-sm"
                      : "border border-[#cbd5e1] bg-[#eef2f9] text-[#475569] hover:bg-[#e2e8f0]"
                  }`}
                >
                  Postal de Santa
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === "recientes"}
                  onClick={() => {
                    setTabActiva("recientes");
                    void cargarRecientes();
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                    tabActiva === "recientes"
                      ? "bg-gradient-to-b from-[#fb5668] to-[#dc2626] text-white shadow-sm"
                      : "border border-[#cbd5e1] bg-[#eef2f9] text-[#475569] hover:bg-[#e2e8f0]"
                  }`}
                >
                  Cartas recientes ({cartasRecientes.length})
                </button>
              </div>

              {tabActiva === "postal" ? (
                enviando ? (
                  <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-[#fdf3dc] p-8 text-center">
                    <div
                      aria-hidden="true"
                      className="mb-4 flex h-16 w-16 animate-bounce items-center justify-center rounded-full border-2 border-[#fde047] bg-[#fef3c7] text-3xl shadow-sm"
                    >
                      🧝
                    </div>
                    <p className="text-lg font-extrabold text-[#b91c1c]">
                      Los elfos están entregando tu carta...
                    </p>
                    <p className="mt-2 max-w-sm text-sm font-medium text-[#5c4033]">
                      Rodolfo y el equipo postal están sellando tu sobre rumbo
                      al Polo Norte.
                    </p>
                  </div>
                ) : postalActual ? (
                  <div className="relative rounded-2xl bg-[#fdf3dc] p-4 sm:p-6">
                    <article className="airmail-border rounded-xl p-2 shadow-md">
                      <div className="rounded-lg bg-[#fffdf7] p-5 sm:p-6">
                        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-extrabold tracking-[0.12em] text-[#b91c1c] uppercase sm:text-sm">
                              CORREO AÉREO • POLO NORTE
                            </p>
                            <div className="mt-1.5 space-y-0.5 text-xs text-[#2b1b17] sm:text-sm">
                              <p>
                                <strong className="font-extrabold">Para:</strong>{" "}
                                {postalActual.nombre}
                              </p>
                              <p>
                                <strong className="font-extrabold">
                                  Destino:
                                </strong>{" "}
                                {postalActual.ciudad}
                              </p>
                            </div>
                          </div>

                          <SantaPostageStamp />
                        </div>

                        <div className="whitespace-pre-line text-sm leading-relaxed font-medium text-[#2b1b17]">
                          {postalActual.respuesta}
                        </div>

                        <div className="mt-5 flex flex-wrap items-end justify-between gap-3 pt-2">
                          <span className="text-[11px] font-semibold text-[#8a6f5a]">
                            Recibida el {formatearFecha(postalActual.createdAt)}
                          </span>
                          <p className="font-display text-2xl text-[#3f2720]">
                            Santa Claus{" "}
                            <span aria-hidden="true" className="text-base text-[#d97706]">
                              ✦
                            </span>
                          </p>
                        </div>
                      </div>
                    </article>

                    <div className="pointer-events-none absolute -bottom-3 -left-2 flex items-end gap-0.5">
                      <GingerbreadCookie className="h-12 w-12 -rotate-12" />
                      <StarCookie className="h-8 w-8 rotate-12" />
                    </div>
                  </div>
                ) : (
                  <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-[#fdf3dc] p-8 text-center">
                    <span aria-hidden="true" className="mb-3 text-4xl">
                      📮
                    </span>
                    <h3 className="text-lg font-extrabold text-[#3f2720]">
                      Tu buzón está esperando
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed font-medium text-[#5c4033]">
                      Completa el formulario de la izquierda y presiona{" "}
                      <strong className="font-extrabold text-[#b91c1c]">
                        Enviar carta al Polo Norte
                      </strong>{" "}
                      para recibir aquí la postal de Santa.
                    </p>
                  </div>
                )
              ) : cargandoRecientes && cartasRecientes.length === 0 ? (
                <div className="flex min-h-[340px] items-center justify-center rounded-2xl bg-[#fdf3dc] p-8 text-sm font-semibold text-[#5c4033]">
                  Cargando cartas recientes del buzón...
                </div>
              ) : cartasRecientes.length === 0 ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-[#fdf3dc] p-8 text-center">
                  <span aria-hidden="true" className="mb-3 text-3xl">
                    ❄️
                  </span>
                  <p className="text-base font-extrabold text-[#3f2720]">
                    Aún no hay cartas recientes en el buzón
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#5c4033]">
                    Sé la primera persona en enviar una carta a Santa hoy.
                  </p>
                </div>
              ) : (
                <ul className="no-scrollbar max-h-[420px] space-y-3 overflow-y-auto rounded-2xl bg-[#fdf3dc] p-4">
                  {cartasRecientes.map((item) => {
                    const angel = obtenerPorcentajeAngel(
                      item.indice_portarse_bien
                    );
                    const travesura = 100 - angel;

                    return (
                      <li
                        key={item.id}
                        className="rounded-xl border border-[#e8d5b7] bg-[#fffdf7] p-4 transition hover:border-[#dc2626]/50"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-extrabold text-[#b91c1c]">
                            {item.nombre}{" "}
                            <span className="font-semibold text-[#5c4033]">
                              desde {item.ciudad}
                            </span>
                          </p>
                          <span className="text-xs font-semibold text-[#6d4c3d]">
                            {formatearFecha(item.createdAt)}
                          </span>
                        </div>

                        <div className="mt-2.5 rounded-lg border border-[#f1e1c8] bg-[#fef9ee] px-3 py-2">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                            <span className="inline-flex items-center gap-1 text-[#15803d]">
                              <span aria-hidden="true">😇</span>
                              <span>{angel}% Ángel</span>
                              <span className="text-[#8a6f5a]">/</span>
                              <span className="text-[#b91c1c]">
                                {travesura}% Travesura
                              </span>
                              <span aria-hidden="true">😈</span>
                            </span>
                            {item.razon_portarse_bien && (
                              <span className="rounded-full bg-[#fde68a]/60 px-2 py-0.5 text-[11px] font-bold text-[#78350f]">
                                {item.razon_portarse_bien}
                              </span>
                            )}
                          </div>
                          <div
                            aria-label={`${angel}% Ángel y ${travesura}% Travesura`}
                            className="mt-1.5 flex h-2 w-full overflow-hidden rounded-full bg-[#fecaca]"
                          >
                            <div
                              className="h-full rounded-l-full bg-gradient-to-r from-[#22c55e] to-[#16a34a] transition-all"
                              style={{ width: `${angel}%` }}
                            />
                          </div>
                        </div>

                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed font-medium text-[#2b1b17]">
                          {item.respuesta}
                        </p>
                        <div className="mt-3 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              setPostalActual(item);
                              setTabActiva("postal");
                            }}
                            className="text-xs font-extrabold text-[#15803d] underline-offset-2 hover:underline"
                          >
                            Ver postal de respuesta →
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="relative z-10 pb-2 pt-1">
        <div className="mx-auto flex max-w-6xl justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#bbf7d0] bg-gradient-to-b from-[#4ade80] to-[#16a34a] px-5 py-1.5 text-xs font-extrabold text-[#052e16] shadow-[0_6px_20px_rgba(22,163,74,0.45)] sm:text-sm">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#fde047] shadow-[0_0_8px_#fde047]"
            />
            <span>Taller en operación: Rodolfo y los elfos en línea</span>
            <span aria-hidden="true">🏮</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
