import { Fragment } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Target, Award, Tag, TrendingDown } from "lucide-react";
import { parseInlineLinks } from "@/lib/parse-inline-links";
import type { Guide, GuideSection } from "@/lib/types";
import { ArticleHeader } from "./ArticleHeader";
import { ArticleFooter } from "./ArticleFooter";
import { ReadingProgressBar } from "./ReadingProgressBar";
import { TableOfContents } from "./TableOfContents";
import { ProductCard } from "./ProductCard";
import { RichComparisonTable } from "./RichComparisonTable";
import { QuickPicks } from "./QuickPicks";
import { StickyBuyBar } from "./StickyBuyBar";
import { RelatedGuides } from "./RelatedGuides";
import { Badge } from "@/components/ui/Badge";
import { AffiliateLink } from "@/components/affiliate/AffiliateLink";
import { nextStepLinksForGuide, nextStepHeadingForGuide } from "@/lib/related-guides";
import { ensureSectionIds, getTocItems } from "@/lib/slug";
import { getProductById } from "@/lib/products";
import { productHref } from "@/lib/product-url";
import { formatPrice, shouldShowSoldQuantity } from "@/lib/utils";
import { injectLivePrices } from "@/lib/price-token";
import { analyzePriceHistory } from "@/lib/price-history";
import { Stars } from "./Stars";
import { HeadingAnchorButton } from "./HeadingAnchorButton";
import { SeguirMlCard } from "@/components/widgets/SeguirMlCard";

interface GuideRendererProps {
  guide: Guide;
}

function SectionRenderer({
  section,
  nextProductMlaId,
}: {
  section: GuideSection;
  /** `h3` only: id del producto de la `product-card` que va inmediatamente
   * debajo. Si está, el título del H3 pasa a linkear a esa ficha. */
  nextProductMlaId?: string;
}) {
  // El titulo de una seccion puede llevar tokens igual que el contenido
  // ("AP152 — La mas barata ({{precio:MLA61505857}})"). El contenido los
  // resuelve via parseInlineLinks; el titulo no pasaba por ninguna superficie y
  // salia crudo en el h2/h3 publicado. Se resuelve una vez aca para todos los
  // `case` que muestran el titulo.
  const title = section.title ? injectLivePrices(section.title) : section.title;

  switch (section.type) {
    case "h2":
      return (
        <h2
          id={section.id}
          className="group text-[26px] md:text-[32px] font-bold text-[var(--text-primary)] mt-14 md:mt-16 mb-5 pb-2 scroll-mt-20 leading-tight text-balance"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
          {section.id && <HeadingAnchorButton sectionId={section.id} />}
        </h2>
      );

    case "h3": {
      // El mismo nombre de producto aparecía dos veces seguidas: acá en grande
      // y sin link, y abajo en la tarjeta con link. Ahora los dos van a la ficha.
      const h3Product = nextProductMlaId ? getProductById(nextProductMlaId) : undefined;
      const h3Title = (text: ReactNode) =>
        h3Product ? (
          <Link
            href={productHref(h3Product)}
            prefetch={false}
            data-cta-location="h3-producto"
            className="hover:underline underline-offset-2 decoration-1"
          >
            {text}
          </Link>
        ) : (
          text
        );
      const numberMatch = section.bigNumber ? title?.match(/^(\d+)\.\s*(.+)/) : null;
      if (numberMatch) {
        const [, num, rest] = numberMatch;
        return (
          <h3
            id={section.id}
            className="flex items-baseline gap-3 mt-10 mb-3 scroll-mt-20 leading-tight"
          >
            <span
              aria-hidden="true"
              className="text-[40px] md:text-[48px] font-extrabold text-[var(--text-muted)]"
              style={{ fontFamily: "var(--font-display)", opacity: 0.35 }}
            >
              {num}
            </span>
            <span
              className="text-xl md:text-[22px] font-semibold text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {h3Title(rest)}
            </span>
          </h3>
        );
      }
      return (
        <h3
          id={section.id}
          className="group text-xl md:text-[22px] font-semibold text-[var(--text-primary)] mt-10 mb-3 scroll-mt-20 leading-tight text-balance"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {h3Title(title)}
          {section.id && <HeadingAnchorButton sectionId={section.id} />}
        </h3>
      );
    }

    case "p":
      return (
        <p className="max-w-[720px] text-[17px] md:text-[18px] leading-[1.7] text-[var(--text-secondary)] mb-6 text-pretty">
          {section.content ? parseInlineLinks(section.content) : null}
        </p>
      );

    case "table":
      if (section.rowProductIds) {
        return <RichComparisonTable section={section} />;
      }
      return (
        <div
          className="guide-comparison-table my-6 overflow-x-auto rounded-[var(--radius-card)] border border-[var(--border)]"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--bg-secondary)]">
                {section.headers?.map((h, j) => (
                  <th
                    key={h}
                    className={
                      "px-4 py-3 text-left font-semibold text-[var(--text-primary)] border-b border-[var(--border)]" +
                      (j === 0 ? " sticky left-0 z-10 bg-[var(--bg-secondary)] shadow-[2px_0_4px_-2px_rgba(0,0,0,0.12)]" : "")
                    }
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows?.map((row, i) => (
                <tr
                  key={i}
                  className={i % 2 === 1 ? "bg-[var(--bg-secondary)]/40" : ""}
                >
                  {row.map((cell, j) => {
                    // Solo la primera celda, solo si es EXACTAMENTE un link y no
                    // trae tokens de precio: si no, se anidarian anclas.
                    const soloLink =
                      j === 0 && !cell.includes("{{")
                        ? cell.trim().match(/^\[([^\]]+)\]\(([^)]+)\)$/)
                        : null;
                    return (
                      <td
                        key={j}
                        className={
                          "px-4 py-3 text-[var(--text-secondary)] border-t border-[var(--border)]" +
                          (j === 0
                            ? ` sticky left-0 z-10 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.12)] ${i % 2 === 1 ? "bg-[var(--bg-secondary)]" : "bg-[var(--bg-primary)]"}`
                            : "")
                        }
                      >
                        {soloLink ? (
                          <TableCellLink anchor={soloLink[1]} href={soloLink[2]} />
                        ) : (
                          parseInlineLinks(cell)
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "card":
      if (!section.card) return null;
      return (
        <div className="max-w-[720px] my-6 p-5 md:p-6 rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--bg-primary)]">
          <h3
            className="text-lg md:text-xl font-bold text-[var(--text-primary)] mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {parseInlineLinks(section.card.heading)}
          </h3>
          {section.card.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-[15px] leading-relaxed text-[var(--text-secondary)] mb-3"
            >
              {parseInlineLinks(p)}
            </p>
          ))}
          {section.card.ctas && section.card.ctas.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {section.card.ctas.map((cta) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  data-cta-location="section"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-[var(--radius-pill)] bg-[var(--cta-bg)] text-[var(--cta-text)] hover:bg-[var(--cta-hover)] transition-colors"
                >
                  {injectLivePrices(cta.label)}
                  <ExternalLink size={13} />
                </a>
              ))}
            </div>
          )}
        </div>
      );

    case "verdict":
      return (
        <div className="max-w-[720px] my-5 p-4 rounded-[var(--radius-card)] border-l-4 border-[var(--color-trending-up)] bg-[var(--color-trending-up)]/10">
          <p className="text-[15px] leading-relaxed text-[var(--text-primary)] font-medium">
            {section.content ? parseInlineLinks(section.content) : null}
          </p>
        </div>
      );

    case "warning":
      return (
        <div className="max-w-[720px] my-5 p-4 rounded-[var(--radius-card)] border-l-4 border-amber-500 bg-amber-500/10">
          <p className="text-[15px] leading-relaxed text-[var(--text-primary)]">
            {section.content ? parseInlineLinks(section.content) : null}
          </p>
        </div>
      );

    case "list":
      return (
        <div
          className={section.boxed ? "max-w-[720px] my-6 rounded-[16px] p-4 md:p-5 border border-[var(--border)]" : "my-6"}
          style={section.boxed ? { backgroundColor: "var(--bg-secondary)" } : undefined}
        >
          {title && (
            <p className="mb-2 font-semibold text-[17px] md:text-[18px] text-[var(--text-primary)]">
              {title}
            </p>
          )}
          <ul className="max-w-[720px] space-y-3 pl-1">
            {(section.items as string[])?.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-[17px] md:text-[18px] leading-[1.7] text-[var(--text-secondary)]"
              >
                <span className="shrink-0 mt-[10px] w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--editorial-accent)" }} />
                <span>{parseInlineLinks(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "bad":
      return (
        <div className="max-w-[720px] my-5 p-4 rounded-[var(--radius-card)] border-l-4 border-[var(--color-discount)] bg-[var(--color-discount)]/10">
          {title && (
            <p className="text-[15px] font-bold text-[var(--text-primary)] mb-2">
              {title}
            </p>
          )}
          <p className="text-[15px] leading-relaxed text-[var(--text-primary)]">
            {section.content ? parseInlineLinks(section.content) : null}
          </p>
        </div>
      );

    case "image": {
      const size = section.imageSize || "inline-lg";
      const inlineWrapper = {
        "inline-lg": "max-w-[400px] mx-auto",
        "inline-md": "max-w-[250px] md:float-right md:ml-5 md:mb-3",
        "inline-sm": "max-w-[150px] mx-auto",
      }[size as "inline-lg" | "inline-md" | "inline-sm"] ?? "max-w-[400px] mx-auto";
      const wrapperClass =
        size === "inline-md" ? "my-3" : size === "hero" ? "-mx-4 md:-mx-6 my-6" : "my-6";
      const altText = section.alt || section.caption || "Imagen del artículo";
      const src = section.src || "";

      if (size === "hero") {
        // Hero uses fill + aspect-ratio wrapper so the LCP image always
        // reserves a 1200/630 box no matter the source's intrinsic size.
        return (
          <figure className={wrapperClass}>
            <div className="relative aspect-[1200/630] rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
              <Image
                src={src}
                alt={altText}
                fill
                sizes="(max-width: 768px) 100vw, 900px"
                preload
                className="object-contain"
              />
            </div>
          </figure>
        );
      }

      // Inline sizes: intrinsic dimensions reserve the layout box.
      // Defaults match a typical 4:3 product shot when the data omits
      // explicit width/height — content authors should set them when
      // they have non-default ratios.
      const w = section.width ?? 800;
      const h = section.height ?? 600;
      return (
        <figure className={wrapperClass}>
          <div className={`rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] ${inlineWrapper}`}>
            <Image
              src={src}
              alt={altText}
              width={w}
              height={h}
              sizes="(max-width: 768px) 100vw, 400px"
              loading="lazy"
              className="w-full h-auto"
            />
          </div>
        </figure>
      );
    }

    case "svg":
      return (
        <figure className="my-6">
          <div
            className="rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] max-w-[520px] mx-auto"
            dangerouslySetInnerHTML={{ __html: section.content || "" }}
          />
          {section.caption && (
            <figcaption className="mt-2 text-center text-[14px] text-[var(--text-secondary)]">
              {section.caption}
            </figcaption>
          )}
        </figure>
      );

    case "product-card":
      return <ProductCard section={section} />;

    case "trust-block": {
      const variant = section.trustVariant || "methodology";
      const defaults = {
        methodology: { Icon: Target, title: "Cómo armamos este análisis" },
        credentials: { Icon: Award, title: "Por qué confiar en esta guía" },
        pricing: { Icon: Tag, title: "Cómo elegimos estos precios" },
      } as const;
      const { Icon, title: defaultTitle } = defaults[variant];
      const calloutTitle = title || defaultTitle;
      return (
        <aside
          className="not-prose max-w-[720px] my-10 rounded-[8px] border-l-[3px] p-5 md:p-6"
          style={{
            borderLeftColor: "var(--editorial-accent)",
            backgroundColor: "var(--bg-secondary)",
          }}
        >
          <div className="flex items-start gap-3 mb-2">
            <span
              className="shrink-0 mt-[2px]"
              style={{ color: "var(--editorial-accent)" }}
            >
              <Icon size={18} strokeWidth={2.2} />
            </span>
            <h4
              className="text-[17px] md:text-lg font-semibold text-[var(--text-primary)] leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {calloutTitle}
            </h4>
          </div>
          <div className="pl-7 text-[15px] md:text-base leading-[1.65] text-[var(--text-secondary)]">
            {section.content ? parseInlineLinks(section.content) : null}
          </div>
        </aside>
      );
    }

    case "pull-quote":
      return (
        <blockquote
          className="not-prose max-w-[720px] my-10 md:my-12 py-6 md:py-8 px-2 md:px-4 border-t border-b relative"
          style={{ borderColor: "var(--border)" }}
        >
          <span
            aria-hidden="true"
            className="absolute -top-3 left-0 text-5xl leading-none"
            style={{ fontFamily: "var(--font-serif)", color: "var(--editorial-accent)" }}
          >
            “
          </span>
          <p
            className="text-[22px] md:text-[26px] leading-[1.35] italic text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 500 }}
          >
            {section.content ? parseInlineLinks(section.content) : null}
          </p>
          {section.attribution && (
            <footer className="mt-3 text-sm text-[var(--text-muted)] not-italic">
              {section.attribution}
            </footer>
          )}
        </blockquote>
      );

    case "callout": {
      const variant = section.calloutVariant || "note";
      const palette: Record<string, { bg: string; border: string; label: string; title: string }> = {
        note: {
          bg: "rgba(165, 142, 107, 0.06)",
          border: "#8B7355",
          label: "NOTA",
          title: "#5A4A30",
        },
        warning: {
          bg: "rgba(180, 120, 60, 0.08)",
          border: "#B4783C",
          label: "ATENCIÓN",
          title: "#7A4E1A",
        },
        tip: {
          bg: "rgba(80, 130, 80, 0.07)",
          border: "#4F8F4F",
          label: "TIP",
          title: "#2E5F2E",
        },
        update: {
          bg: "rgba(120, 90, 140, 0.07)",
          border: "#7B5A8E",
          label: "ACTUALIZACIÓN",
          title: "#4E3465",
        },
      };
      const p = palette[variant];
      const headerText = section.calloutTitle || p.label;
      const dateText = section.date
        ? ` · ${new Date(section.date).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}`
        : "";
      return (
        <aside
          className="not-prose max-w-[720px] my-6 rounded-[6px] p-4 md:p-5 border-l-[3px]"
          style={{ backgroundColor: p.bg, borderLeftColor: p.border }}
        >
          <p
            className="text-[11px] font-semibold tracking-[0.14em] mb-2"
            style={{ color: p.title }}
          >
            {headerText}{dateText}
          </p>
          <div className="text-[15px] md:text-base leading-[1.65] text-[var(--text-primary)]">
            {section.content ? parseInlineLinks(section.content) : null}
          </div>
        </aside>
      );
    }

    case "image-grid": {
      const items = section.gridImages || [];
      if (items.length === 0) return null;
      const cols = items.length === 2 ? "grid-cols-2" : items.length === 3 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-2 md:grid-cols-4";
      return (
        <div className={`max-w-[720px] my-6 grid ${cols} gap-3`}>
          {items.map((it, i) => (
            <figure key={i} className="text-center">
              <div className="relative aspect-square rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
                <Image
                  src={it.src}
                  alt={it.alt || it.caption || "Imagen"}
                  fill
                  sizes="(max-width: 768px) 50vw, 240px"
                  loading="lazy"
                  className="object-contain p-3"
                />
              </div>
              {it.caption && (
                <figcaption className="mt-2 text-xs text-[var(--text-muted)]">{it.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      );
    }

    case "toc":
      return (
        <nav className="my-6 p-5 rounded-[var(--radius-card)] bg-[var(--bg-secondary)] border border-[var(--border)]">
          <p className="font-semibold text-[var(--text-primary)] mb-2">
            {title}
          </p>
          <ul className="space-y-1.5">
            {(section.items as Array<{ label: string; href: string }>)?.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-[var(--cta-bg)] hover:underline"
                >
                  → {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      );

    default:
      return null;
  }
}

/**
 * Link de la primera celda de una tabla comparativa. En las 200 tablas del sitio
 * esa celda es exactamente un link markdown al modelo, pero el area tocable era
 * solo el texto del ancla (~20px de alto) dentro de una celda de 44px+: casi
 * toda la celda quedaba muerta. Como bloque con los paddings invertidos, el
 * link ocupa la celda entera.
 */
function TableCellLink({ anchor, href }: { anchor: string; href: string }) {
  const cls =
    "block -mx-4 -my-3 px-4 py-3 text-[var(--editorial-accent,currentColor)] underline underline-offset-2 decoration-1 hover:opacity-70 transition-opacity";
  if (href.startsWith("/")) {
    return (
      <Link href={href} prefetch={false} className={cls}>
        {anchor}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener"
      data-cta-location="tabla-modelo"
      className={cls}
    >
      {anchor}
    </a>
  );
}

/** Caja compacta de recomendación above-the-fold (antes de la intro). */
function AboveFoldCta({ productMlaId }: { productMlaId: string }) {
  const product = getProductById(productMlaId);
  if (!product) return null;
  const priceText = product.price
    ? formatPrice(product.price, product.currency)
    : null;
  const priceHistory = analyzePriceHistory(product.id, product.price);
  const bestPrice = priceHistory?.verdict.tone === "good";
  const isExactMin = !!priceHistory && priceHistory.current <= priceHistory.min;
  return (
    <div
      className="not-prose max-w-[720px] my-6 flex flex-wrap items-center gap-4 rounded-[var(--radius-card)] border p-4"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}
    >
      {product.image && (
        <Link
          href={productHref(product)}
          prefetch={false}
          data-cta-location="above-fold-imagen"
          className="relative shrink-0 w-20 h-20 rounded-[var(--radius-card)] overflow-hidden border bg-[var(--bg-primary)]"
          style={{ borderColor: "var(--border)" }}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="80px"
            className="object-contain p-1"
          />
        </Link>
      )}
      <div className="flex-1 min-w-[180px]">
        <p className="text-[12px] font-semibold text-[var(--text-secondary)]">
          Nuestra recomendación
        </p>
        {/* Titulo y estrellas linkean a la ficha: la caja esta arriba del fold
            y era, salvo el boton, entera zona muerta. */}
        <Link
          href={productHref(product)}
          prefetch={false}
          data-cta-location="above-fold-producto"
          className="block hover:opacity-80 transition-opacity"
        >
          <p
            className="text-[16px] font-extrabold text-[var(--text-primary)] leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {product.title}
          </p>
          {product.rating ? (
            <>
              <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-[var(--text-muted)]">
                <Stars rating={product.rating} size={12} />
                <span className="font-medium text-[var(--text-secondary)]">
                  {product.rating.toFixed(1)}
                </span>
                {product.reviewCount ? (
                  <span>· {product.reviewCount.toLocaleString("es-AR")} calificaciones</span>
                ) : null}
              </div>
              {shouldShowSoldQuantity(product.soldQuantity, product.reviewCount) ? (
                <div className="text-[12px] text-[var(--text-muted)]">
                  +{product.soldQuantity.toLocaleString("es-AR")} vendidos
                </div>
              ) : null}
            </>
          ) : null}
        </Link>
        {bestPrice && (
          <Badge
            variant="price-low"
            className="mt-1"
            title={
              isExactMin
                ? "El precio de hoy es el más bajo que le registramos a este producto."
                : "El precio de hoy está a 5% o menos de su mínimo registrado."
            }
          >
            <TrendingDown size={10} />
            {isExactMin ? "Mínimo histórico" : "Cerca de su mínimo"}
          </Badge>
        )}
      </div>
      {product.priceStatus === "out_of_stock" ? (
        <Link
          href={productHref(product)}
          prefetch={false}
          data-cta-location="above-fold"
          className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-extrabold rounded-[var(--radius-button)] transition-transform hover:-translate-y-px"
          style={{
            backgroundColor: "var(--cta-action)",
            color: "var(--cta-action-text)",
            border: "1px solid rgba(0,0,0,.18)",
            boxShadow: "0 3px 10px rgba(180,150,0,.30)",
          }}
        >
          Ver alternativas disponibles
          <span aria-hidden="true" className="font-extrabold">→</span>
        </Link>
      ) : (
        <AffiliateLink
          href={product.affiliateUrl}
          ctaLocation="above-fold"
          ariaLabel={
            priceText
              ? `Comprar a ${priceText} en MercadoLibre (se abre en una pestaña nueva)`
              : "Comprar en MercadoLibre (se abre en una pestaña nueva)"
          }
          className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-extrabold rounded-[var(--radius-button)] transition-transform hover:-translate-y-px"
          style={{
            backgroundColor: "var(--cta-action)",
            color: "var(--cta-action-text)",
            border: "1px solid rgba(0,0,0,.18)",
            boxShadow: "0 3px 10px rgba(180,150,0,.30)",
          }}
        >
          {priceText ? `Comprar a ${priceText} en MercadoLibre` : "Comprar en MercadoLibre"}
          <span aria-hidden="true" className="font-extrabold">→</span>
        </AffiliateLink>
      )}
    </div>
  );
}

/** Botón amarillo al producto #1, para repetir tras el veredicto. */
function VerdictCta({ productMlaId }: { productMlaId: string }) {
  const product = getProductById(productMlaId);
  if (!product) return null;
  const priceText = product.price
    ? formatPrice(product.price, product.currency)
    : null;
  return (
    <div className="not-prose -mt-2 mb-6">
      {product.priceStatus === "out_of_stock" ? (
        <Link
          href={productHref(product)}
          prefetch={false}
          data-cta-location="verdict"
          className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-extrabold rounded-[var(--radius-button)] transition-transform hover:-translate-y-px"
          style={{
            backgroundColor: "var(--cta-action)",
            color: "var(--cta-action-text)",
            border: "1px solid rgba(0,0,0,.18)",
            boxShadow: "0 3px 10px rgba(180,150,0,.30)",
          }}
        >
          Ver alternativas disponibles
          <span aria-hidden="true" className="font-extrabold">→</span>
        </Link>
      ) : (
        <AffiliateLink
          href={product.affiliateUrl}
          ctaLocation="verdict"
          ariaLabel={
            priceText
              ? `Comprar a ${priceText} en MercadoLibre (se abre en una pestaña nueva)`
              : "Comprar en MercadoLibre (se abre en una pestaña nueva)"
          }
          className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-extrabold rounded-[var(--radius-button)] transition-transform hover:-translate-y-px"
          style={{
            backgroundColor: "var(--cta-action)",
            color: "var(--cta-action-text)",
            border: "1px solid rgba(0,0,0,.18)",
            boxShadow: "0 3px 10px rgba(180,150,0,.30)",
          }}
        >
          {priceText ? `Comprar a ${priceText} en MercadoLibre` : "Comprar en MercadoLibre"}
          <span aria-hidden="true" className="font-extrabold">→</span>
        </AffiliateLink>
      )}
    </div>
  );
}

export function GuideRenderer({ guide: rawGuide }: GuideRendererProps) {
  // Inject stable IDs on every H2/H3 so the TOC + in-page anchors work
  const guide = ensureSectionIds(rawGuide);
  const tocItems = getTocItems(guide);

  const introRest = guide.standfirst ? guide.intro : guide.intro.slice(1);

  // El hero se saca de bodySections y se renderiza aparte, después del CTA
  // above-the-fold + QuickPicks (antes vivía en ArticleHeader, ANTES del CTA:
  // en mobile eso empujaba el botón de compra ~2 pantallas hacia abajo,
  // violando la regla propia del sitio de "CTA antes del scroll" — detectado
  // en la auditoría de CRO del 2026-11-11 sobre la guía de más tráfico).
  const firstIsHero =
    guide.sections[0]?.type === "image" && guide.sections[0]?.imageSize === "hero";
  const heroSection = firstIsHero ? guide.sections[0] : null;
  const bodySections = firstIsHero ? guide.sections.slice(1) : guide.sections;

  const topPickId = guide.quickPicks?.[0]?.productMlaId;
  // Resuelto en el server; se le pasa un DTO chico a StickyBuyBar (client) para
  // que ese componente no importe el catálogo entero al bundle de la guía.
  const topPick = topPickId ? getProductById(topPickId) : undefined;

  return (
    <div className="editorial-article">
      <ReadingProgressBar />
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-6 md:py-10 lg:grid lg:grid-cols-[200px_minmax(0,900px)] lg:gap-12">
        <TableOfContents items={tocItems} />
        <article className="min-w-0">
          <ArticleHeader guide={guide} />

          {/* El disclosure ahora es una línea discreta dentro de ArticleHeader,
              debajo del byline — no una caja separada acá (ronda de mejoras
              de UX: 4-5 cajas apiladas antes del primer párrafo real). */}

          {/* CTA above-the-fold: recomendación #1 antes de la intro larga */}
          {topPickId && <AboveFoldCta productMlaId={topPickId} />}

          {/* Respuesta directa: la recomendación en 1-2 frases, antes de la intro.
              Es el bloque que AI Overviews y los LLMs extraen para citarnos. */}
          {guide.directAnswer && (
            <aside
              className="not-prose max-w-[720px] mb-8 p-5 rounded-[var(--radius-card)] border-l-[3px] bg-[var(--bg-secondary)]"
              style={{ borderLeftColor: "var(--editorial-accent)" }}
            >
              <p
                className="text-[11px] font-semibold tracking-[0.14em] uppercase mb-2"
                style={{ color: "var(--editorial-accent)" }}
              >
                Respuesta rápida
              </p>
              <p className="text-[16px] md:text-[17px] leading-[1.65] font-medium text-[var(--text-primary)]">
                {parseInlineLinks(guide.directAnswer)}
              </p>
            </aside>
          )}

          {/* Remaining intro paragraphs */}
          {introRest.map((p, i) => (
            <p
              key={i}
              className="max-w-[720px] text-[17px] md:text-[18px] leading-[1.7] text-[var(--text-secondary)] mb-6"
            >
              {parseInlineLinks(p)}
            </p>
          ))}

          {/* Quick Picks (Wirecutter-style shortcuts after intro) */}
          {guide.quickPicks && guide.quickPicks.length > 0 && (
            <QuickPicks picks={guide.quickPicks} />
          )}

          {/* Mención inline a los canales, temprano en el cuerpo (no solo al pie):
              un CTA de bajo compromiso rinde mejor metido en el contenido, cerca
              del inicio, que esperando a que el lector llegue al final. */}
          <aside
            className="not-prose max-w-[720px] mb-8 p-4 rounded-[var(--radius-card)] border-l-[3px] bg-[var(--bg-secondary)]"
            style={{ borderLeftColor: "var(--editorial-accent)" }}
          >
            <p className="text-sm text-[var(--text-secondary)] m-0">
              ¿Te sirve esto? Te aviso cuando un producto baja de precio de verdad, por{" "}
              <a
                href="https://t.me/productosvirales_argentina"
                target="_blank"
                rel="noopener"
                data-channel-location="inline"
                className="font-semibold underline underline-offset-2"
                style={{ color: "var(--editorial-accent)" }}
              >
                Telegram
              </a>{" "}
              o{" "}
              <a
                href="https://whatsapp.com/channel/0029Vb8OJXB6mYPIHG0M4a1t"
                target="_blank"
                rel="noopener"
                data-channel-location="inline"
                className="font-semibold underline underline-offset-2"
                style={{ color: "var(--editorial-accent)" }}
              >
                WhatsApp
              </a>
              .
            </p>
          </aside>

          {/* Seguir en ML, temprano en el cuerpo — mismo criterio que el aside
              de Telegram/WhatsApp de arriba: un CTA de bajo compromiso rinde
              mejor metido en el contenido que solo al final. */}
          <div className="not-prose max-w-[720px] mb-8">
            <SeguirMlCard copy="default" />
          </div>

          {/* Hero image: ahora acá, después del CTA/QuickPicks (ver comentario
              en heroSection más arriba). */}
          {heroSection && heroSection.type === "image" && heroSection.src && (
            <figure className="editorial-hero-wrap mb-8">
              <div className="relative aspect-[1200/630] w-full overflow-hidden bg-[var(--bg-secondary)]">
                <Image
                  src={heroSection.src}
                  alt={heroSection.alt || guide.h1}
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  preload
                  className="object-contain"
                />
              </div>
              {heroSection.alt && (
                <figcaption className="px-4 md:px-6 mt-2 text-xs text-[var(--text-muted)] italic max-w-[640px]">
                  {heroSection.alt}
                </figcaption>
              )}
            </figure>
          )}

          {/* Sections */}
          {bodySections.map((section, i) => {
            const next = bodySections[i + 1];
            const nextProductMlaId =
              section.type === "h3" && next?.type === "product-card"
                ? next.productMlaId
                : undefined;
            return (
              <Fragment key={i}>
                <SectionRenderer section={section} nextProductMlaId={nextProductMlaId} />
                {/* Repetir CTA al producto #1 tras el veredicto */}
                {section.type === "verdict" && topPickId && (
                  <VerdictCta productMlaId={topPickId} />
                )}
                {section.type === "verdict" && (
                  <div className="not-prose max-w-[720px] mb-8">
                    <SeguirMlCard copy="verdict" />
                  </div>
                )}
              </Fragment>
            );
          })}

      {/* Enlazado interno: va ANTES del FAQ. Con 39% de profundidad de scroll
          promedio, todo lo que vive después del FAQ no lo ve casi nadie. */}
      {guide.internalLinks && guide.internalLinks.length > 0 && (
        <aside className="max-w-[720px] mt-10 p-5 rounded-[6px] bg-[var(--bg-secondary)] border border-[var(--border)]">
          <p className="font-semibold text-[var(--text-primary)] mb-3">
            {guide.internalLinksTitle || "Guías relacionadas"}
          </p>
          <div className="flex flex-wrap gap-2">
            {guide.internalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className="inline-block px-3 py-1.5 text-sm rounded-full bg-[var(--bg-primary)] border border-[var(--border)] hover:bg-[var(--bg-secondary)] transition-colors"
                style={{ color: "var(--editorial-accent)" }}
              >
                {injectLivePrices(link.label)}
              </Link>
            ))}
          </div>
        </aside>
      )}

      {/* FAQ */}
      {guide.faq && guide.faq.length > 0 && (
        <div id="faq" className="mt-10 space-y-4">
          {!guide.sections.some((s) => s.id === "faq") && (
            <h2
              className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mt-10 mb-4 pb-2 border-b border-[var(--border)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Preguntas frecuentes
            </h2>
          )}
          {guide.faq.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group rounded-[var(--radius-card)] border border-[var(--border)] overflow-hidden"
            >
              <summary className="flex items-center justify-between px-4 py-3 cursor-pointer text-[15px] font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors">
                {parseInlineLinks(item.question)}
                <span className="shrink-0 ml-2 transition-transform group-open:rotate-90">
                  →
                </span>
              </summary>
              <div className="px-4 pb-4 text-[15px] text-[var(--text-secondary)] leading-relaxed">
                {parseInlineLinks(item.answer)}
              </div>
            </details>
          ))}
        </div>
      )}

      <RelatedGuides
        className="mt-10"
        heading={nextStepHeadingForGuide(guide)}
        subtitle="Seguí explorando"
        links={nextStepLinksForGuide(guide)}
      />

      <ArticleFooter guide={guide} />
        </article>
      </div>
      {topPick && (
        <StickyBuyBar
          product={{
            id: topPick.id,
            title: topPick.title,
            image: topPick.image,
            affiliateUrl: topPick.affiliateUrl,
            price: topPick.price,
            currency: topPick.currency,
            rating: topPick.rating,
            reviewCount: topPick.reviewCount,
            priceStatus: topPick.priceStatus,
          }}
        />
      )}
    </div>
  );
}
