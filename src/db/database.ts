import { obtenerDbCloudflare } from "./cloudflare";

export async function obtenerBaseDeDatosCloudflare() {
  if (process.env.NODE_ENV === "development") {
    const { db } = await import("./index");
    return db;
  }

  return obtenerDbCloudflare();
}
