"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { productHref } from "@/lib/product-url";
import { AffiliateLink } from "@/components/affiliate/AffiliateLink";

/** Campos mínimos que necesita la barra. El producto se resuelve en el SERVIDOR
 * (GuideRenderer) y baja como prop, así este componente cliente no importa
 * `getProductById` ni arrastra el catálogo entero al bundle de las guías. */
interface StickyBuyProduct {
  id: string;
  title: string;
  image: string;
  affiliateUrl: string;
  price: number;
  currency: string;
  rating?: number;
  reviewCount?: number;
  priceStatus?: string;
}

interface StickyBuyBarProps {
  product: StickyBuyProduct;
}

/**
 * Barra fija de compra, SOLO en mobile (<620px). Aparece al scrollear
 * (~600px) para acompañar al lector con el botón siempre a tiro, y también
 * mientras una tabla comparativa está en pantalla (aunque sea más arriba de
 * los 600px): es exactamente el momento en que el lector está comparando
 * opciones y necesita el CTA a mano sin tener que volver a subir a buscarlo.
 * El amarillo del botón es el único de la página (regla de oro CRO).
 */
export function StickyBuyBar({ product }: StickyBuyBarProps) {
  const [pastScroll, setPastScroll] = useState(false);
  const [tableInView, setTableInView] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastScroll(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tables = document.querySelectorAll(".guide-comparison-table");
    if (tables.length === 0 || typeof IntersectionObserver === "undefined") return;

    const visibleTables = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleTables.add(entry.target);
          else visibleTables.delete(entry.target);
        }
        setTableInView(visibleTables.size > 0);
      },
      { threshold: 0 }
    );
    tables.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const visible = pastScroll || tableInView;

  const priceText = product.price
    ? formatPrice(product.price, product.currency)
    : null;

  return (
    <div
      className="lg:hidden print:hidden fixed left-0 right-0 bottom-0 z-50 flex items-center gap-3 px-3.5 py-2.5 bg-[var(--bg-primary)] transition-transform duration-200"
      style={{
        borderTop: "1px solid var(--border)",
        boxShadow: "0 -3px 14px rgba(0,0,0,.10)",
        transform: visible ? "translateY(0)" : "translateY(110%)",
      }}
      aria-hidden={!visible}
      // Mismo motivo que StickyMobileCta.tsx: aria-hidden no saca el link
      // del orden de Tab, inert sí.
      inert={!visible}
    >
      <Link
        href={productHref(product)}
        prefetch={false}
        data-cta-location="sticky-product"
        className="flex flex-1 min-w-0 items-center gap-3"
      >
        <Image
          src={product.image}
          alt=""
          width={42}
          height={42}
          className="w-[42px] h-[42px] shrink-0 object-contain rounded-[8px] bg-[var(--bg-secondary)]"
        />
        <div className="flex-1 min-w-0">
          <div
            className="text-[13px] font-bold text-[var(--text-primary)] truncate"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {product.title}
          </div>
          <div className="text-[12px] text-[var(--text-secondary)] truncate">
            {product.rating ? `${product.rating.toFixed(1)} · ` : ""}
            {product.reviewCount
              ? `${product.reviewCount.toLocaleString("es-AR")} calificaciones · `
              : ""}
            {priceText ?? ""}
          </div>
        </div>
      </Link>
      {product.priceStatus === "out_of_stock" ? (
        <Link
          href={productHref(product)}
          prefetch={false}
          data-cta-location={tableInView ? "sticky-table" : "sticky"}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 text-[13.5px] font-extrabold rounded-[var(--radius-button)]"
          style={{
            minHeight: 44,
            backgroundColor: "var(--cta-action)",
            color: "var(--cta-action-text)",
            border: "1px solid rgba(0,0,0,.18)",
            boxShadow: "0 3px 10px rgba(180,150,0,.30)",
          }}
        >
          Ver alternativas
          <span aria-hidden="true" className="font-extrabold">→</span>
        </Link>
      ) : (
        <AffiliateLink
          href={product.affiliateUrl}
          ctaLocation={tableInView ? "sticky-table" : "sticky"}
          ariaLabel={`Ver ${product.title} en MercadoLibre (se abre en una pestaña nueva)`}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 text-[13.5px] font-extrabold rounded-[var(--radius-button)]"
          style={{
            minHeight: 44,
            backgroundColor: "var(--cta-action)",
            color: "var(--cta-action-text)",
            border: "1px solid rgba(0,0,0,.18)",
            boxShadow: "0 3px 10px rgba(180,150,0,.30)",
          }}
        >
          {priceText ? `Ver a ${priceText}` : "Ver"}
          <span aria-hidden="true" className="font-extrabold">→</span>
        </AffiliateLink>
      )}
    </div>
  );
}
