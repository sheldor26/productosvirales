import { getSql } from "@/lib/db";
import { socialPosts } from "@/data/social-posts";

// Lee los links de /enlaces desde la tabla `enlaces` de Neon.
// Esquema y cómo agregar un link: scripts/db/007_enlaces.sql.

export interface Enlace {
  titulo: string;
  descripcion: string | null;
  url: string;
  imagen: string | null;
  // Opcionales: sin ellos la tarjeta sale sin el bloque de precio.
  precioAnterior: number | null;
  precioActual: number | null;
  descuentoPct: number | null;
  creadoEn: string; // ISO 8601
}

interface EnlaceRow {
  titulo: string;
  descripcion: string | null;
  url: string;
  imagen: string | null;
  precio_anterior: number | null;
  precio_actual: number | null;
  descuento_pct: number | null;
  creado_en: string | Date;
}

// "239.999" -> 239999 (los precios del archivo viejo están como texto con puntos).
function precioDeTexto(texto: string): number {
  return Number(texto.replace(/\./g, ""));
}

// Mientras la tabla no exista todavía (o no haya DATABASE_URL, por ejemplo en
// local sin storage), la página sigue mostrando lo del archivo de siempre en
// vez de romperse o quedar vacía. Una vez creada la tabla, esto no se usa.
function respaldoDesdeArchivo(): Enlace[] {
  const masNuevoPrimero = [...socialPosts].sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
  );
  return masNuevoPrimero.map((p) => ({
    titulo: p.title,
    descripcion: null,
    url: p.affiliateUrl,
    imagen: p.imageUrl,
    precioAnterior: precioDeTexto(p.oldPrice),
    precioActual: precioDeTexto(p.newPrice),
    descuentoPct: Number(p.offPct),
    creadoEn: p.postedAt,
  }));
}

// Solo links web: una fila con "javascript:..." o texto suelto no debe llegar
// a un href.
function esUrlWeb(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

/**
 * Links activos, el de `orden` más alto primero (la más nueva arriba).
 * Los errores de la base (que no sean "la tabla no existe") se propagan a
 * propósito: con la página en revalidación, Next sigue sirviendo la última
 * versión buena en vez de reemplazarla por una vacía.
 */
export async function getEnlaces(): Promise<Enlace[]> {
  const sql = getSql();
  if (!sql) return respaldoDesdeArchivo();

  let rows: EnlaceRow[];
  try {
    rows = (await sql`
      SELECT titulo, descripcion, url, imagen,
             precio_anterior, precio_actual, descuento_pct, creado_en
      FROM enlaces
      WHERE activo = true
      ORDER BY orden DESC, creado_en DESC
    `) as EnlaceRow[];
  } catch (err) {
    // 42P01 = la tabla `enlaces` todavía no existe (falta correr la migración).
    if ((err as { code?: string }).code === "42P01") {
      console.warn("[enlaces] la tabla `enlaces` no existe todavía; uso el archivo de respaldo");
      return respaldoDesdeArchivo();
    }
    throw err;
  }

  return rows
    .filter((r) => esUrlWeb(r.url))
    .map((r) => ({
      titulo: r.titulo,
      descripcion: r.descripcion,
      url: r.url,
      imagen: r.imagen,
      precioAnterior: r.precio_anterior,
      precioActual: r.precio_actual,
      descuentoPct: r.descuento_pct,
      creadoEn: new Date(r.creado_en).toISOString(),
    }));
}
