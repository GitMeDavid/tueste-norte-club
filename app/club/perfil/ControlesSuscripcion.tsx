"use client";

import { useRef, useState } from "react";
import type { clientes } from "@/src/db/schema";
import { pausarSuscripcion, reanudarSuscripcion } from "./actions";

type EstadoSuscripcion = typeof clientes.$inferSelect.estadoSuscripcion;
type Resultado = Awaited<ReturnType<typeof pausarSuscripcion>>;

export default function ControlesSuscripcion({ estado }: { estado: EstadoSuscripcion }) {
  const [procesando, setProcesando] = useState(false);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const operacionEnCurso = useRef(false);
  const pausada = estado === "pausada";
  const etiqueta = pausada ? "Reanudar suscripción" : "Pausar suscripción";

  async function cambiarEstado() {
    if (operacionEnCurso.current) return;

    const pregunta = pausada
      ? "¿Quieres reanudar tu suscripción? Volverá a estar disponible para futuros envíos."
      : "¿Quieres pausar tu suscripción? Los pedidos ya generados se mantendrán y no habrá nuevos envíos mientras esté pausada.";

    if (!window.confirm(pregunta)) return;

    operacionEnCurso.current = true;
    setProcesando(true);
    setResultado(null);

    try {
      const accion = pausada ? reanudarSuscripcion : pausarSuscripcion;
      setResultado(await accion());
    } catch {
      setResultado({
        ok: false,
        mensaje: "No se pudo completar la operación. Vuelve a intentarlo.",
      });
    } finally {
      operacionEnCurso.current = false;
      setProcesando(false);
    }
  }

  return (
    <div>
      <p>Estado de la suscripción: {pausada ? "Pausada" : "Activa"}</p>
      {pausada && <p>La suscripción no está disponible para futuros envíos.</p>}
      <button
        type="button"
        onClick={cambiarEstado}
        aria-disabled={procesando}
        className="mt-4 rounded bg-amber-900 px-4 py-2 text-white aria-disabled:cursor-wait aria-disabled:opacity-70"
      >
        {etiqueta}
      </button>
      <p role="status">
        {procesando ? "Actualizando suscripción…" : resultado?.ok ? resultado.mensaje : null}
      </p>
      <p role="alert">{resultado?.ok === false ? resultado.mensaje : null}</p>
    </div>
  );
}
