"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ImageOff } from "lucide-react";
import { TikTokBadge } from "@/components/widgets/TikTokBadge";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  // Build a deduped image list, falling back to the main image when the array is missing.
  const candidates = product.images && product.images.length > 0 ? product.images : [product.image];
  // El tope de 10 se aplica ACA, no solo al pintar las miniaturas: si no, el
  // contador diría "1 / 24" mientras abajo hay 10 miniaturas, y avanzar pasaría
  // por fotos sin miniatura correspondiente. Una sola fuente de verdad.
  const images = Array.from(new Set(candidates.filter(Boolean))).slice(0, 10);
  const [activeIdx, setActiveIdx] = useState(0);
  const [failedIdx, setFailedIdx] = useState<Set<number>>(new Set());
  const activeImage = images[activeIdx] || product.image;
  const allFailed = images.length > 0 && images.every((_, i) => failedIdx.has(i));

  const hayVarias = images.length > 1;

  /** Avanza a la próxima foto que todavía no falló, dando la vuelta al final. */
  function siguienteFoto() {
    setActiveIdx((actual) => {
      for (let paso = 1; paso <= images.length; paso++) {
        const cand = (actual + paso) % images.length;
        if (!failedIdx.has(cand)) return cand;
      }
      return actual;
    });
  }

  /** Retrocede a la foto anterior que todavía no falló, dando la vuelta al principio. */
  function anteriorFoto() {
    setActiveIdx((actual) => {
      for (let paso = 1; paso <= images.length; paso++) {
        const cand = ((actual - paso) % images.length + images.length) % images.length;
        if (!failedIdx.has(cand)) return cand;
      }
      return actual;
    });
  }

  // Swipe táctil: en el celular la gente desliza el dedo sobre la foto grande
  // (el gesto de la propia app de MercadoLibre), no solo toca para avanzar.
  // Un umbral chico distingue "tocar" (deja que el click de siempre avance)
  // de "deslizar" (navega según la dirección y cancela el click sintético
  // que el navegador dispara después del touchend, para no avanzar doble).
  const touchStartX = useRef<number | null>(null);
  const SWIPE_THRESHOLD_PX = 40;

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return; // fue un tap, no un swipe
    e.preventDefault(); // evita que además dispare el click (avanzaría dos veces)
    if (deltaX < 0) siguienteFoto();
    else anteriorFoto();
  }

  /** Flecha izquierda/derecha sobre el botón de la foto grande: mismo gesto
   * que ya existe para tap/swipe, pero accesible desde teclado sin tener que
   * tabular miniatura por miniatura. */
  function handleMainKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      siguienteFoto();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      anteriorFoto();
    }
  }

  function handleImageError(idx: number) {
    setFailedIdx((prev) => {
      const next = new Set(prev).add(idx);
      // Si hay otra imagen sin probar, saltar automáticamente a la siguiente
      // en vez de mostrar un ícono de imagen rota.
      const nextUntried = images.findIndex((_, i) => !next.has(i));
      if (nextUntried !== -1 && idx === activeIdx) setActiveIdx(nextUntried);
      return next;
    });
  }

  return (
    <div>
      {/* Main image */}
      <div
        className="relative aspect-[4/3] md:aspect-square rounded-[var(--radius-card)] overflow-hidden"
        style={{ backgroundColor: product.pastelColor || "var(--bg-secondary)" }}
        onTouchStart={hayVarias ? handleTouchStart : undefined}
        onTouchEnd={hayVarias ? handleTouchEnd : undefined}
      >
        {allFailed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[var(--text-muted)]">
            <ImageOff size={32} />
            <span className="text-xs text-center px-4">Imagen no disponible por el momento</span>
          </div>
        ) : (
          <Image
            key={activeImage}
            src={activeImage}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-8"
            // Es la imagen principal de la ficha, casi siempre el elemento LCP
            // de la página. OJO acá (ver AGENTS.md: esta no es la versión de
            // Next que conocés): desde Next 16, `priority` está DEPRECADA a
            // favor de `preload` — `preload` ya estaba bien puesto, lo que
            // faltaba es `fetchPriority`, que `preload` NO setea solo (solo
            // agrega el <link rel=preload> al head; la propia doc de Next dice
            // "en la mayoría de los casos, usá loading=eager o
            // fetchPriority=high en vez de preload"). Mismo patrón ya usado en
            // products/ProductCard.tsx: las tres props explícitas, no asumir
            // que una implica a la otra. Lighthouse medía LCP en rojo (4.4s
            // mobile) por faltar fetchPriority en el <img> real.
            preload
            fetchPriority="high"
            loading="eager"
            onError={() => handleImageError(activeIdx)}
          />
        )}
        {/* La foto grande ocupa media pantalla y no respondía a nada: la fila de
            miniaturas queda debajo del pliegue en mobile, así que para ver la
            segunda foto había que acertarle a un cuadrado de 100px. Tocar la
            foto avanza, que es el gesto que la gente ya intenta. No es zoom:
            las fotos de ML topan en 819px y ya se muestran casi a ese tamaño. */}
        {hayVarias && !allFailed && (
          <button
            type="button"
            onClick={siguienteFoto}
            onKeyDown={handleMainKeyDown}
            aria-label={`Ver la próxima foto (${activeIdx + 1} de ${images.length})`}
            className="absolute inset-0 z-[1] cursor-pointer"
          />
        )}
        {hayVarias && !allFailed && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 z-[2] pointer-events-none rounded-[var(--radius-pill)] bg-black/55 px-2 py-0.5 text-[11px] font-medium tabular-nums text-white"
          >
            {activeIdx + 1} / {images.length}
          </span>
        )}
        {hayVarias && !allFailed && (
          // Anuncio real para lector de pantalla: el contador de arriba es
          // aria-hidden (es un badge visual, no texto para leer), y el botón
          // que avanza/retrocede no dispara ningún aviso de cambio por sí solo.
          <span aria-live="polite" className="sr-only">
            Imagen {activeIdx + 1} de {images.length}
          </span>
        )}
        {product.tiktokViews && (
          <div className="absolute top-4 left-4 z-[2]">
            <TikTokBadge views={product.tiktokViews} />
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.map((src, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                aria-label={`Imagen ${idx + 1} de ${images.length}`}
                aria-current={isActive}
                className={cn(
                  "relative aspect-square rounded-[var(--radius-badge)] overflow-hidden border transition-all",
                  isActive
                    ? "border-[var(--text-primary)] ring-1 ring-[var(--text-primary)]"
                    : "border-[var(--border)] hover:border-[var(--text-secondary)] opacity-80 hover:opacity-100"
                )}
                style={{ backgroundColor: product.pastelColor || "var(--bg-secondary)" }}
              >
                <Image
                  src={src}
                  alt={`${product.title} — imagen ${idx + 1}`}
                  fill
                  sizes="100px"
                  className="object-contain p-1.5"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
