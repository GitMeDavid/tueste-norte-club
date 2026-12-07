"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { obtenerAuthCloudflare } from "@/lib/auth-cloudflare";
import { obtenerBaseDeDatosCloudflare } from "@/src/db/database";
import { clientes } from "@/src/db/schema";

type EstadoSuscripcion = typeof clientes.$inferSelect.estadoSuscripcion;
type Resultado = { ok: boolean; mensaje: string };

async function cambiarEstadoSuscripcion(
  argumentos: unknown[],
  estadoAnterior: EstadoSuscripcion,
  estadoNuevo: EstadoSuscripcion,
): Promise<Resultado> {
  if (argumentos.length > 0) {
    return { ok: false, mensaje: "La operación no admite parámetros." };
  }

  try {
    const auth = await obtenerAuthCloudflare();
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user.id) {
      return {
        ok: false,
        mensaje: "Debes iniciar sesión para cambiar tu suscripción.",
      };
    }

    const db = await obtenerBaseDeDatosCloudflare();
    const resultado = await db
      .update(clientes)
      .set({ estadoSuscripcion: estadoNuevo })
      .where(
        and(
          eq(clientes.userId, session.user.id),
          eq(clientes.estadoSuscripcion, estadoAnterior),
        ),
      )
      .run();

    const filasModificadas =
      "changes" in resultado ? resultado.changes : resultado.meta.changes;
    if (filasModificadas === 0) {
      return {
        ok: false,
        mensaje: `No tienes una suscripción ${estadoAnterior} para realizar esta operación.`,
      };
    }
  } catch (error) {
    console.error("Error al cambiar el estado de la suscripción:", error);

    return {
      ok: false,
      mensaje: "No se pudo guardar el cambio de la suscripción.",
    };
  }

  revalidatePath("/club/perfil");

  return {
    ok: true,
    mensaje:
      estadoNuevo === "pausada"
        ? "Suscripción pausada."
        : "Suscripción reanudada.",
  };
}

export async function pausarSuscripcion(...argumentos: []): Promise<Resultado> {
  return cambiarEstadoSuscripcion(argumentos, "activa", "pausada");
}

export async function reanudarSuscripcion(
  ...argumentos: []
): Promise<Resultado> {
  return cambiarEstadoSuscripcion(argumentos, "pausada", "activa");
}
