import { obtenerAuthCloudflare } from "@/lib/auth-cloudflare";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import BotonCerrarSesion from "@/app/components/BotonCerrarSesion";
import { obtenerBaseDeDatosCloudflare } from "@/src/db/database";
import { clientes } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import ControlesSuscripcion from "./ControlesSuscripcion";

export default async function PerfilPage() {
  const auth = await obtenerAuthCloudflare();
  const db = await obtenerBaseDeDatosCloudflare();
  
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }
  const suscripcion = await db
    .select()
    .from(clientes)
    .where(eq(clientes.userId, session.user.id))
    .get();
  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Mi perfil</h1>
      <p>Nombre: {session.user.name}</p>
      <p>Correo: {session.user.email}</p>
      <h2>Mi suscripción</h2>

      {suscripcion ? (
        <>
          <p>Plan contratado: {suscripcion.planId}</p>
          <ControlesSuscripcion estado={suscripcion.estadoSuscripcion} />
        </>
      ) : (
        <p>No tienes ninguna suscripción registrada.</p>
      )}
      <BotonCerrarSesion />
    </main>
  );
}
