import type { Metadata } from "next";
import Image from "next/image";
import { baseOpenGraph } from "@/lib/site-og";
import { AffiliateLink } from "@/components/affiliate/AffiliateLink";
import { SwitchBlock } from "@/components/feed/SwitchBlock";
import { couponDiscountFor, getApplicableCoupon } from "@/lib/coupons";
import { getEnlaces, type Enlace } from "@/lib/enlaces";

// Página pensada como bio-link para Threads/X/Instagram: quien la abre viene
// de un celular, casi siempre. Los links viven en la tabla `enlaces` de Neon
// (scripts/db/007_enlaces.sql): agregar o apagar uno es tocar la base, sin
// deploy. La página se regenera sola como mucho cada 60 segundos, así que
// "últimas 24hs" sigue siendo real con un minuto de margen.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Enlaces",
  description:
    "Los productos que posteamos en las últimas 24 horas en Threads, X e Instagram, más nuestros links.",
  alternates: {
    canonical: "https://productosvirales.com.ar/enlaces",
  },
  openGraph: {
    ...baseOpenGraph,
    title: "ProductosVirales — Enlaces",
    description: "Lo que posteamos hoy, en un solo lugar.",
    url: "https://productosvirales.com.ar/enlaces",
  },
  robots: {
    // Contenido rotativo de 24hs: no tiene sentido que Google la indexe y
    // muestre en resultados de búsqueda un snapshot que va a estar vacío
    // o desactualizado unas horas después.
    index: false,
    follow: true,
  },
};

const SOCIAL_LINKS = [
  { label: "Sitio", href: "https://productosvirales.com.ar" },
  { label: "Instagram", href: "https://www.instagram.com/productosvirales.ok" },
  { label: "Threads", href: "https://www.threads.com/@productosvirales.com.ar" },
  { label: "X", href: "https://x.com/productosvirale" },
  { label: "Telegram (bajas de precio)", href: "https://t.me/productosvirales_argentina" },
];

const DAY_MS = 24 * 60 * 60 * 1000;

// creado_en en el futuro (typo de zona horaria al cargar el dato a mano) no
// debe colar el producto como "recién posteado". El intento anterior
// (Math.max(0, ...) directo acá) no lo lograba: un negativo clampeado a 0
// sigue siendo "< DAY_MS" en el filtro de recentPosts, así que el post
// igual se colaba y se mostraba como "Posteado hace 0 min" — hallazgo real
// de la auditoría (trio-auditor, Codex, 2026-11-07). Ahora esta función
// devuelve el valor crudo (puede ser negativo) y cada lugar que la usa
// decide qué hacer con un futuro: el filtro de recentPosts lo excluye
// explícitamente, timeAgoLabel lo clampea solo para mostrar.
function msSincePosted(isoDate: string): number {
  return Date.now() - new Date(isoDate).getTime();
}

function timeAgoLabel(isoDate: string): string {
  const diffMs = Math.max(0, msSincePosted(isoDate));
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 60) return `Posteado hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Posteado hace ${hours} h`;
  const days = Math.floor(hours / 24);
  return `Hace ${days} ${days === 1 ? "día" : "días"}`;
}

// 339499 -> "339.499" (puntos de miles, como se muestra en ML).
function formatPesos(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Las fotos de ML pasan por next/image (miniatura liviana). Si alguien carga a
// mano en la tabla una imagen de otro sitio, next/image rompería TODA la página
// ("hostname not configured"); esas se muestran con un <img> común.
function esHostDeImagenConfigurado(src: string): boolean {
  try {
    const host = new URL(src).hostname;
    return (
      host === "mlstatic.com" ||
      host.endsWith(".mlstatic.com") ||
      host.endsWith(".mitiendanube.com")
    );
  } catch {
    return false;
  }
}

function ProductCard({ enlace, stale }: { enlace: Enlace; stale: boolean }) {
  // Misma fuente de cupones que el resto del sitio (`src/data/coupons.ts`),
  // así actualizar el cupón del día en un solo archivo también actualiza
  // /enlaces. Nunca fuerza ni combina productos para que un cupón "entre":
  // solo se muestra cuando ESE producto solo ya supera la compra mínima.
  const price = enlace.precioActual;
  // Sin categorySlug a propósito: la tabla no guarda categoría, así que
  // los cupones que MELI limita a ciertas categorías quedan fuera de acá.
  const coupon = price != null ? getApplicableCoupon(price) : null;
  const ariaLabel =
    price != null
      ? `${enlace.titulo}${
          enlace.precioAnterior != null ? `, antes $${formatPesos(enlace.precioAnterior)}` : ""
        }, ahora $${formatPesos(price)}${
          enlace.descuentoPct != null ? `, ${enlace.descuentoPct}% off` : ""
        }`
      : enlace.titulo;
  return (
    <AffiliateLink
      href={enlace.url}
      ctaLocation="enlaces-linktree"
      ariaLabel={ariaLabel}
      className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-3 shadow-sm active:scale-[0.98] transition-transform"
    >
      {enlace.imagen && (
        <div className="relative w-20 h-20 shrink-0 rounded-xl bg-white overflow-hidden">
          {esHostDeImagenConfigurado(enlace.imagen) ? (
            <Image
              src={enlace.imagen}
              alt=""
              fill
              sizes="80px"
              className="object-contain p-1"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={enlace.imagen}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain p-1"
            />
          )}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p
          className={`text-[11px] font-bold uppercase tracking-wide ${
            stale ? "text-[var(--text-muted)]" : "text-[#c9694f]"
          }`}
        >
          {timeAgoLabel(enlace.creadoEn)}
        </p>
        <p className="text-sm font-bold text-[var(--text-primary)] line-clamp-2 leading-snug mt-0.5">
          {enlace.titulo}
        </p>
        {enlace.descripcion && (
          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-0.5">
            {enlace.descripcion}
          </p>
        )}
        {price != null && (
          <div className="flex items-center gap-2 mt-1.5">
            {enlace.precioAnterior != null && (
              <span className="text-xs text-[var(--text-secondary)] line-through">
                $ {formatPesos(enlace.precioAnterior)}
              </span>
            )}
            <span className="text-base font-extrabold text-[var(--text-primary)]">
              $ {formatPesos(price)}
            </span>
            {enlace.descuentoPct != null && (
              <span className="text-[11px] font-bold text-white bg-[#ef8f76] px-2 py-0.5 rounded-full">
                -{enlace.descuentoPct}%
              </span>
            )}
          </div>
        )}
        {coupon && price != null && (
          <p className="text-[11px] font-bold text-[var(--color-trending-up)] mt-1">
            🎫 Cupón {coupon.code}: ${couponDiscountFor(coupon, price).toLocaleString("es-AR")} OFF extra
          </p>
        )}
        {stale && (
          <p className="text-[11px] text-[var(--text-muted)] mt-1">
            El precio puede haber cambiado desde que se posteó.
          </p>
        )}
      </div>
    </AffiliateLink>
  );
}

// Links sin precio (los videos de Juan, por ejemplo). No son ofertas: no tienen
// "hace X min", ni cartel de "el precio puede haber cambiado", ni se esconden
// pasadas las 24hs. Solo los links de MercadoLibre salen como afiliado
// (rel="sponsored"); un video de YouTube/Instagram/TikTok no lo es.
const HOST_AFILIADO = /(^|\.)(meli\.la|mercadolibre\.com\.ar)$/i;

function esLinkDeAfiliado(url: string): boolean {
  try {
    return HOST_AFILIADO.test(new URL(url).hostname);
  } catch {
    return false;
  }
}

function VideoCard({ enlace }: { enlace: Enlace }) {
  const className =
    "flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-3 shadow-sm active:scale-[0.98] transition-transform";
  const contenido = (
    <>
      {enlace.imagen && (
        <div className="relative w-28 aspect-video shrink-0 rounded-xl bg-[var(--bg-secondary)] overflow-hidden">
          {esHostDeImagenConfigurado(enlace.imagen) ? (
            <Image
              src={enlace.imagen}
              alt=""
              fill
              sizes="112px"
              className="object-cover"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={enlace.imagen}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
          {enlace.titulo}
        </p>
        {enlace.descripcion && (
          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-1">
            {enlace.descripcion}
          </p>
        )}
      </div>
    </>
  );

  if (esLinkDeAfiliado(enlace.url)) {
    return (
      <AffiliateLink href={enlace.url} ctaLocation="enlaces-videos" className={className}>
        {contenido}
      </AffiliateLink>
    );
  }
  return (
    <a
      href={enlace.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-location="enlaces-videos"
      className={className}
    >
      {contenido}
    </a>
  );
}

export default async function EnlacesPage() {
  // Ya viene filtrado (solo activos) y ordenado (el `orden` más alto primero).
  const sorted = await getEnlaces();
  // Un link, una tarjeta: al repostear un producto, las entradas viejas solo
  // repetían precios desactualizados. Gana la que ya salió y está más arriba en
  // el orden; una fecha futura solo se muestra si ese link no tiene ninguna pasada.
  const seenLinks = new Set<string>();
  const unique = [
    ...sorted.filter((post) => msSincePosted(post.creadoEn) >= 0),
    ...sorted.filter((post) => msSincePosted(post.creadoEn) < 0),
  ].filter((post) => {
    if (seenLinks.has(post.url)) return false;
    seenLinks.add(post.url);
    return true;
  });
  // Sin precio = link común (videos): siempre visibles, ordenados por `orden`.
  // Con precio = oferta: mantiene la lógica de las últimas 24hs de siempre.
  const videos = unique.filter((post) => post.precioActual == null);
  const productos = unique.filter((post) => post.precioActual != null);
  const recentPosts = productos.filter((post) => {
    const ms = msSincePosted(post.creadoEn);
    return ms >= 0 && ms < DAY_MS;
  });
  const olderPosts = productos.filter((post) => {
    const ms = msSincePosted(post.creadoEn);
    return ms < 0 || ms >= DAY_MS;
  });

  return (
    <div id="enlaces-page" className="max-w-[520px] mx-auto px-4 py-6 flex flex-col items-center">
      {/* Página bio-link: el header/footer/newsletter globales del sitio son
          ruido para alguien que llega desde Threads/X a buscar UN link — los
          ocultamos scoped a esta ruta (por #enlaces-page) en vez de tocar
          layout.tsx, para no afectar ninguna otra página. Hallazgo de los
          dos auditores externos (trio-auditor, Codex + Gemini). */}
      <style>{`
        body:has(#enlaces-page) header,
        body:has(#enlaces-page) footer,
        body:has(#enlaces-page) .newsletter-banner {
          display: none;
        }
      `}</style>

      <h1 className="flex flex-col items-center gap-1 mb-6">
        <span className="flex items-center gap-1">
          <span className="text-2xl font-extrabold text-[#8a76b8]">
            productos
          </span>
          <span className="text-2xl font-extrabold text-white bg-gradient-to-br from-[#f4b5a4] to-[#ef8f76] px-3 py-0.5 rounded-xl">
            virales
          </span>
        </span>
        <span className="text-sm italic font-semibold text-[#c9694f]">
          Lo que posteamos hoy
        </span>
      </h1>

      <div className="w-full mb-6">
        <SwitchBlock variant="bio" />
      </div>

      {videos.length > 0 && (
        <div className="w-full flex flex-col gap-3 mb-8">
          <p className="text-center text-xs font-bold uppercase tracking-wide text-[var(--text-muted)] mb-1">
            Mis videos
          </p>
          {videos.map((video) => (
            <VideoCard key={video.url} enlace={video} />
          ))}
        </div>
      )}

      <div className="w-full flex flex-col gap-4">
        {recentPosts.length === 0 && (
          <p className="text-center text-sm text-[var(--text-secondary)] py-6">
            {olderPosts.length > 0
              ? "Nada nuevo en las últimas 24hs — mirá las ofertas anteriores abajo."
              : "Todavía no posteamos nada en las últimas 24hs — volvé más tarde."}
          </p>
        )}

        {recentPosts.map((post) => (
          <ProductCard key={post.url} enlace={post} stale={false} />
        ))}
      </div>

      {olderPosts.length > 0 && (
        // <details> nativo: no hace falta un client component para el
        // expandir/colapsar, el navegador lo maneja solo (y es accesible
        // por default: foco, teclado, lector de pantalla).
        <details className="w-full mt-4 group">
          <summary className="cursor-pointer list-none text-center text-sm font-bold text-[var(--text-secondary)] py-2 flex items-center justify-center gap-1">
            Ver ofertas más antiguas ({olderPosts.length})
            <span className="transition-transform group-open:rotate-180">▾</span>
          </summary>
          <p className="text-center text-[11px] text-[var(--text-muted)] mb-3">
            ⚠️ Tienen más de 24hs — el precio puede haber cambiado, confirmalo en la publicación antes de comprar.
          </p>
          <div className="w-full flex flex-col gap-4">
            {olderPosts.map((post) => (
              <ProductCard key={post.url} enlace={post} stale />
            ))}
          </div>
        </details>
      )}

      <div className="w-full flex flex-col gap-3 mt-10">
        <p className="text-center text-xs font-bold uppercase tracking-wide text-[var(--text-muted)] mb-1">
          Seguinos en todas nuestras redes
        </p>
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener" : undefined}
            className="w-full text-center py-3 rounded-full font-bold text-sm text-[var(--text-secondary)] bg-[var(--bg-secondary)] active:bg-[#b8a9d4]/10 transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
