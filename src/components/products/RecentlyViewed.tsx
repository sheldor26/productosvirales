"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Skeleton, ProductCardSkeleton } from "@/components/ui/Skeleton";
import { useRecentlyViewed } from "@/lib/use-recently-viewed";
import type { CardProduct } from "@/lib/types";

interface RecentlyViewedProps {
  /** Ficha actual: se excluye de su propio historial. Opcional — en
   * contextos sin "producto actual" (ej. el vacío de /guardados) se omite. */
  excludeId?: string;
  /** Categoría de la página actual, si la hay (ficha). Si el patrón de
   * navegación detectado coincide con esta categoría, no se muestra el
   * aviso — ya está viendo exactamente eso, sería redundante. */
  currentCategorySlug?: string;
  /** Override de título/subtítulo por contexto (ej. la home usa un copy de
   * "volviste" más explícito sobre el mecanismo — ver page.tsx). Default
   * genérico para el resto de los usos (ficha, /guardados vacío). */
  title?: string;
  subtitle?: string;
}

/** Categoría que se repite en el historial reciente, si hay 2 o más vistos
 * de la misma. Transparente a propósito (dice literalmente "viste X"), sin
 * inferir nada más (precio, intención) que no se pueda mostrar en texto
 * llano — la personalización oculta genera más desconfianza que conversión
 * (evidencia de NN/g). */
function detectCategoryPattern(products: CardProduct[]) {
  const counts = new Map<string, { name: string; count: number }>();
  for (const p of products) {
    const entry = counts.get(p.categorySlug) ?? { name: p.category, count: 0 };
    entry.count += 1;
    counts.set(p.categorySlug, entry);
  }
  let top: { slug: string; name: string; count: number } | null = null;
  for (const [slug, { name, count }] of counts) {
    if (!top || count > top.count) top = { slug, name, count };
  }
  return top && top.count >= 2 ? top : null;
}

/** Fila discreta de las últimas fichas vistas (retención pasiva y honesta,
 * sin cuenta ni push): "cuál era ese producto que había visto". Se esconde
 * sola si no hay historial (visita nueva, localStorage limpio, o el único
 * ítem del historial es la ficha actual). */
export function RecentlyViewed({
  excludeId,
  currentCategorySlug,
  title = "Vistos recientemente",
  subtitle,
}: RecentlyViewedProps) {
  const { ids, clear } = useRecentlyViewed();
  // `null` = "todavía no sabemos" (recién montado, o hay historial pero el
  // fetch no resolvió); `[]` = "ya se resolvió y no hay nada que mostrar".
  // Antes arrancaba directo en `[]`, indistinguible de "no hay historial" —
  // eso hacía que el componente no reservara NADA de espacio mientras
  // esperaba la respuesta de red, y cuando la grilla real aparecía empujaba
  // todo lo de abajo (confirmado como la causa principal del Cumulative
  // Layout Shift medido en fichas de producto: 0.207 de 0.212).
  const [products, setProducts] = useState<CardProduct[] | null>(null);
  const idsKey = ids.filter((id) => id !== excludeId).join(",");

  useEffect(() => {
    if (!idsKey) {
      // Seguimos en "todavía no sabemos" (null) hasta que algo deje de ser
      // null: si ya habíamos resuelto productos antes (el usuario borró el
      // historial), ahí sí pasamos a "no hay nada" ([]). Si nunca resolvimos
      // nada (typeof === montaje inicial, antes de que el hook lea
      // localStorage), NO pisamos con `[]` todavía — evita un frame de más
      // (null→[]→null) entre "recién montado" y "ya sabemos que hay
      // historial", detectado en auditoría externa.
      setProducts((prev) => (prev === null ? null : []));
      return;
    }
    setProducts(null); // nuevo historial: volvemos a "cargando" (muestra el skeleton de nuevo)
    let cancelled = false;
    fetch(`/api/saved-products?ids=${encodeURIComponent(idsKey)}`)
      .then((res) => res.json())
      .then((data: CardProduct[]) => {
        if (!cancelled) setProducts(data);
      })
      .catch(() => {
        if (!cancelled) setProducts([]);
      });
    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  if (products === null) {
    // `ids` también arranca en `[]` y se resuelve recién en su propio efecto
    // (lee localStorage, sin red) — en el primer render, tanto en el server
    // como en el cliente, `idsKey` todavía está vacío: no reservamos nada
    // todavía, coincide con el HTML que mandó el servidor (sin esto, se
    // reservaría espacio de más en la inmensa mayoría de las visitas, que
    // nunca van a tener historial).
    if (!idsKey) return null;
    // Ya sabemos (por localStorage, ya resuelto) que SÍ hay historial —
    // reservamos un alto parecido al de la grilla real mientras esperamos la
    // única parte que de verdad tarda: el fetch a /api/saved-products.
    const count = Math.min(idsKey.split(",").length, 8);
    return (
      <div>
        <div className="mb-5">
          <Skeleton className="h-6 w-48" />
        </div>
        <div className="flex overflow-x-auto gap-3 pb-1 md:grid md:grid-cols-3 lg:grid-cols-4 md:gap-4 md:overflow-visible md:pb-0">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="w-[75vw] shrink-0 md:w-auto md:shrink">
              <ProductCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) return null;

  const pattern = detectCategoryPattern(products);
  const showPattern = pattern && pattern.slug !== currentCategorySlug;

  return (
    <div>
      {showPattern && (
        <Link
          href={`/categoria/${pattern.slug}`}
          className="inline-block mb-3 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          Estuviste mirando {pattern.name} —{" "}
          <span className="font-semibold underline decoration-[var(--border)] underline-offset-2">
            ver todos los modelos
          </span>
        </Link>
      )}
      {/* Título propio acá (no el de ProductGrid, title={undefined} abajo)
          para poder sumarle el botón de borrar al lado — mismo patrón ya
          usado en SortableProductGrid.tsx cuando necesita controles extra
          junto al título. */}
      {(title || subtitle) && (
        <div className="mb-5 flex items-end justify-between gap-3 flex-wrap">
          <div>
            {title && (
              <h2
                className="text-xl md:text-2xl font-bold text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-1 text-sm text-[var(--text-muted)]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={clear}
            className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors cursor-pointer"
          >
            Borrar historial
          </button>
        </div>
      )}
      <ProductGrid products={products} priority={false} horizontalMobile />
    </div>
  );
}
