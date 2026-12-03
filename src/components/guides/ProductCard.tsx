import Link from "next/link";
import Image from "next/image";
import { Package, TrendingDown } from "lucide-react";
import type { GuideSection, LabelColor } from "@/lib/types";
import { getProductById } from "@/lib/products";
import { formatPrice, shouldShowSoldQuantity } from "@/lib/utils";
import { injectLivePrices } from "@/lib/price-token";
import { AffiliateLink } from "@/components/affiliate/AffiliateLink";
import { CouponBadge } from "@/components/products/CouponBadge";
import { Badge } from "@/components/ui/Badge";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { toPlainText } from "@/lib/parse-inline-links";
import { getPriceValidUntil, productHref, productUrl } from "@/lib/product-url";
import { analyzePriceHistory, shortDate } from "@/lib/price-history";
import { Stars } from "./Stars";

interface ProductCardProps {
  section: GuideSection;
}

function inferLabelColor(label: string | undefined): LabelColor {
  if (!label) return "slate";
  const l = label.toLowerCase();
  if (l.includes("elec") || l.includes("nuestra")) return "green";
  if (l.includes("econ") || l.includes("accesible") || l.includes("barata")) return "blue";
  if (l.includes("premium") || l.includes("exigente") || l.includes("elixir") || l.includes("lujo")) return "purple";
  if (l.includes("empezar") || l.includes("primera") || l.includes("principiante")) return "purple";
  return "slate";
}

// Pasteles desaturados / gris. NINGUNO en amarillo/ámbar (el amarillo = solo el botón).
const LABEL_STYLES: Record<LabelColor, { bg: string; fg: string }> = {
  green: { bg: "#DCEAD5", fg: "#1E4F1E" },
  blue: { bg: "#D5E4F0", fg: "#123D6E" },
  amber: { bg: "#EEF1F5", fg: "#4A5568" },
  purple: { bg: "#E5D9EC", fg: "#5A2E75" },
  slate: { bg: "#EEF1F5", fg: "#4A5568" },
};

function SchemaLd({ product }: { product: ReturnType<typeof getProductById> }) {
  if (!product) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.canonicalName || product.title,
          image: product.image,
          ...(product.description
            ? { description: injectLivePrices(product.description) }
            : {}),
          ...(product.brand
            ? { brand: { "@type": "Brand", name: product.brand } }
            : {}),
          // aggregateRating SOLO con datos reales (rating + reviewCount del
          // producto). Antes se emitía `reviewCount: 1` fijo: Google renderizaba
          // el snippet como "() reviews" y mataba el CTR. Nunca placeholder.
          ...(product.rating && product.reviewCount
            ? {
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: product.rating.toFixed(1),
                  reviewCount: String(product.reviewCount),
                  bestRating: "5",
                  worstRating: "1",
                },
              }
            : {}),
          offers: {
            "@type": "Offer",
            priceCurrency: product.currency || "ARS",
            price: product.price,
            itemCondition: "https://schema.org/NewCondition",
            availability:
              product.priceStatus === "out_of_stock"
                ? "https://schema.org/OutOfStock"
                : "https://schema.org/InStock",
            priceValidUntil: getPriceValidUntil(product),
            url: product.affiliateUrl,
            seller: {
              "@type": "Organization",
              name: "MercadoLibre Argentina",
            },
            // Sin `deliveryTime`/`hasMerchantReturnPolicy` fijo: el sitio es
            // afiliado, no vendedor — no controla el plazo de entrega ni la
            // devolución reales de cada publicación de ML (varían por
            // vendedor), y ninguno de los dos se muestra en la tarjeta. Dato
            // inventado, mismo fix que page.tsx de /producto/[slug].
          },
        }),
      }}
    />
  );
}

export function ProductCard({ section }: ProductCardProps) {
  if (!section.productMlaId) return null;
  const product = getProductById(section.productMlaId);
  if (!product) return null;

  const color = section.labelColor || inferLabelColor(section.label);
  const palette = LABEL_STYLES[color];
  const labelText = section.label || (section.ranking ? `#${section.ranking}` : null);
  const variant = section.variant || "default";
  // La tarjeta N.º 1 del ranking se destaca con un borde de color propio;
  // el resto queda en el borde neutro de siempre.
  const isWinner = section.ranking === 1;

  // Mínimo histórico: mismo cálculo que la tarjeta de grilla (src/lib/products.ts toCardProduct),
  // pero acá no pasamos por ese DTO porque necesitamos articleBody/faq del Product completo.
  const priceHistory = analyzePriceHistory(product.id, product.price);
  const bestPrice = priceHistory?.verdict.tone === "good";
  const isExactMin = !!priceHistory && priceHistory.current <= priceHistory.min;
  // priceLastChecked (automático) o priceVerifiedAt (a mano) — el que haya, no inventamos fecha.
  const verifiedDate = product.priceLastChecked || product.priceVerifiedAt;

  const shareHref = `https://wa.me/?text=${encodeURIComponent(
    `Mirá esto: ${product.title}${product.price ? ` (${formatPrice(product.price, product.currency)})` : ""} — ${productUrl(product)}`
  )}`;

  if (variant === "compact") {
    return (
      <aside
        className="not-prose max-w-[720px] my-4 overflow-hidden rounded-[6px] border bg-[var(--bg-primary)] transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
        style={{ borderColor: isWinner ? palette.fg : "var(--border)", borderWidth: isWinner ? "2px" : "1px" }}
        aria-label={product.title}
      >
        <div className="flex items-stretch">
          {/* Imagen → ficha propia (autoridad interna + intención de research).
              El botón amarillo sigue siendo el único CTA de afiliado. */}
          <Link
            href={productHref(product)}
            prefetch={false}
            aria-label={`Ver ficha de ${product.title}`}
            className="relative shrink-0 w-[100px] sm:w-[120px] flex items-center justify-center"
            style={{ backgroundColor: "var(--bg-secondary)" }}
          >
            {/* El padding va EN la Image, no en el Link: un elemento `fill`
                (position:absolute; inset:0) se posiciona contra el padding
                edge del ancestro posicionado, es decir que CUBRE el padding
                del Link en vez de respetarlo como aire. Mismo motivo por el
                que products/ProductCard.tsx y ProductGallery.tsx ya ponen el
                padding en el propio <Image> (box-sizing: border-box). */}
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="120px"
              className="object-contain p-2"
              loading="lazy"
            />
          </Link>

          {/* Content */}
          <div className="flex-1 min-w-0 p-3 sm:p-4 flex flex-col gap-1.5 justify-center">
            {labelText && (
              <span
                className="self-start inline-flex items-center px-2 py-[2px] rounded-full text-[10px] font-semibold tracking-wider uppercase"
                style={{ backgroundColor: palette.bg, color: palette.fg }}
              >
                {labelText}
              </span>
            )}
            <h4
              className="text-[15px] sm:text-base font-semibold text-[var(--text-primary)] leading-tight truncate"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <Link
                href={productHref(product)}
                prefetch={false}
                className="hover:underline underline-offset-2"
              >
                {product.title}
              </Link>
            </h4>
            {section.description && (
              <Link href={productHref(product)} prefetch={false} className="block">
                <p className="text-[13px] sm:text-sm text-[var(--text-secondary)] leading-snug line-clamp-2">
                  {toPlainText(injectLivePrices(section.description))}
                </p>
              </Link>
            )}
            {product.includesCase && (
              <p className="text-[10px] text-[var(--text-muted)] flex items-center gap-1">
                <Package size={10} aria-hidden="true" />
                <span>Incluye estuche</span>
              </p>
            )}
            {bestPrice && (
              <div className="flex flex-wrap items-center gap-1.5 self-start">
                <Badge
                  variant="price-low"
                  title={
                    isExactMin
                      ? "El precio de hoy es el más bajo que le registramos a este producto."
                      : "El precio de hoy está a 5% o menos de su mínimo registrado."
                  }
                >
                  <TrendingDown size={10} />
                  {isExactMin ? "Mínimo histórico" : "Cerca de su mínimo"}
                </Badge>
              </div>
            )}
            {/* Línea propia, separada del badge de arriba: si comparten fila,
                el placeholder invisible de CouponBadge (reserva alto para evitar
                CLS cuando el cupón aparece recién tras montar) empuja el badge
                de "mínimo histórico" hacia la derecha dejando un hueco a la
                izquierda. Mismo patrón ya usado en products/ProductCard.tsx y
                ProductDetail.tsx (su propia línea vertical). */}
            <CouponBadge price={product.price} categorySlug={product.categorySlug} className="self-start" />
            {product.priceStatus === "out_of_stock" ? (
              <Link
                href={productHref(product)}
                prefetch={false}
                data-cta-location="card"
                className="self-start inline-flex items-center gap-1 mt-1 px-3 py-1.5 text-xs font-extrabold rounded-[var(--radius-button)] transition-transform hover:-translate-y-px"
                style={{
                  minHeight: 44,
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
                ctaLocation="card"
                ariaLabel={`Comprar ${product.title} en MercadoLibre (se abre en una pestaña nueva)`}
                className="self-start inline-flex items-center gap-1 mt-1 px-3 py-1.5 text-xs font-extrabold rounded-[var(--radius-button)] transition-transform hover:-translate-y-px"
                style={{
                  minHeight: 44,
                  backgroundColor: "var(--cta-action)",
                  color: "var(--cta-action-text)",
                  border: "1px solid rgba(0,0,0,.18)",
                  boxShadow: "0 3px 10px rgba(180,150,0,.30)",
                }}
              >
                Comprar en MercadoLibre
                <span aria-hidden="true" className="font-extrabold">→</span>
              </AffiliateLink>
            )}
          </div>
        </div>
        <SchemaLd product={product} />
      </aside>
    );
  }

  // Default variant
  const price = product.price ? formatPrice(product.price, product.currency) : null;
  const rating = product.rating;

  return (
    <aside
      className="not-prose max-w-[720px] my-8 overflow-hidden rounded-[6px] border bg-[var(--bg-primary)] transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
      style={{ borderColor: isWinner ? palette.fg : "var(--border)", borderWidth: isWinner ? "2px" : "1px" }}
      aria-label={product.title}
    >
      {/* Cinta de premio (award ribbon) — full width, color por labelColor */}
      {(section.label || section.ranking) && (
        <div
          className="flex items-center gap-2 px-5 py-2.5 text-[12px] font-bold tracking-[0.06em] uppercase"
          style={{ backgroundColor: palette.bg, color: palette.fg, fontFamily: "var(--font-display)" }}
        >
          {section.ranking && (
            <span style={{ opacity: 0.55 }}>N.º {section.ranking}</span>
          )}
          {section.label && <span>{section.label}</span>}
        </div>
      )}
      <div className="flex flex-col md:flex-row">
        {/* Imagen → ficha propia (autoridad interna + intención de research).
            El botón amarillo sigue siendo el único CTA de afiliado. */}
        <Link
          href={productHref(product)}
          prefetch={false}
          aria-label={`Ver ficha de ${product.title}`}
          className="relative shrink-0 md:w-[300px] aspect-square md:aspect-auto md:h-auto md:max-h-[270px] flex items-center justify-center"
          style={{ backgroundColor: "var(--bg-secondary)" }}
        >
          {/* Padding en la Image, no en el Link: ver comentario equivalente
              más arriba en la variante "compact" de este mismo componente. */}
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(min-width: 768px) 300px, 100vw"
            className="object-contain p-3 md:p-6"
            loading="lazy"
          />
        </Link>

        <div className="flex-1 p-5 md:p-6 flex flex-col gap-3">
          <h4
            className="text-xl md:text-[22px] font-semibold text-[var(--text-primary)] leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <Link
              href={productHref(product)}
              prefetch={false}
              className="hover:underline underline-offset-2"
            >
              {product.title}
            </Link>
          </h4>

          {rating && (
            <Link
              href={productHref(product)}
              prefetch={false}
              className="flex w-fit flex-col gap-1 text-sm text-[var(--text-muted)]"
            >
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Stars rating={rating} />
                <span className="font-medium text-[var(--text-secondary)]">{rating.toFixed(1)}</span>
                {product.reviewCount ? (
                  <span>· {product.reviewCount.toLocaleString("es-AR")} calificaciones</span>
                ) : null}
              </span>
              {shouldShowSoldQuantity(product.soldQuantity, product.reviewCount) ? (
                <span>+{product.soldQuantity.toLocaleString("es-AR")} vendidos</span>
              ) : null}
            </Link>
          )}

          {section.description && (
            <Link href={productHref(product)} prefetch={false} className="block">
              <p className="text-[15px] md:text-base leading-[1.65] text-[var(--text-secondary)]">
                {toPlainText(injectLivePrices(section.description))}
              </p>
            </Link>
          )}

          {(section.notes?.length || section.longevity || section.projection) && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {section.notes?.map((n) => (
                <span
                  key={n}
                  className="px-2.5 py-1 rounded-full text-xs"
                  style={{ backgroundColor: "var(--editorial-accent-soft)", color: "var(--text-secondary)" }}
                >
                  {n}
                </span>
              ))}
              {section.longevity && (
                <span className="text-xs text-[var(--text-muted)]">
                  Duración: <span className="text-[var(--text-secondary)] font-medium">{section.longevity}</span>
                </span>
              )}
              {section.projection && (
                <span className="text-xs text-[var(--text-muted)]">
                  · Proyección: <span className="text-[var(--text-secondary)] font-medium">{section.projection}</span>
                </span>
              )}
            </div>
          )}

          {product.includesCase && (
            <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
              <Package size={12} aria-hidden="true" />
              <span>Incluye estuche</span>
            </p>
          )}

          {/* CouponBadge en su propia línea, fuera de la caja gris de abajo:
              su placeholder invisible (reserva alto para evitar CLS cuando el
              cupón aparece recién tras montar) comparte fila con el precio Y
              el botón de compra ahí adentro — si cambiara de ancho ahí, podría
              correr el CTA. Mismo patrón ya usado en products/ProductCard.tsx
              y ProductDetail.tsx (su propia línea vertical). */}
          <CouponBadge price={product.price} categorySlug={product.categorySlug} className="self-start" />
          {/* Unidad precio → botón aislada: solo precio + botón, con aire. */}
          <div
            className="mt-2 flex flex-wrap items-center gap-4 rounded-[12px] p-3 md:p-3.5"
            style={{ backgroundColor: "var(--bg-secondary)" }}
          >
            {price && (
              // La caja gris se lee como UN control: precio grande a la izquierda,
              // boton amarillo a la derecha. El precio era texto muerto.
              <Link
                href={productHref(product)}
                prefetch={false}
                data-cta-location="card-price"
                className="leading-tight hover:opacity-80 transition-opacity"
              >
                <span
                  className="block text-[22px] font-extrabold text-[var(--text-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {price}
                </span>
                <span className="text-[10.5px] text-[var(--text-muted)]">
                  {verifiedDate
                    ? `Precio verificado el ${shortDate(verifiedDate)}`
                    : "Precio verificado contra MercadoLibre"}
                </span>
              </Link>
            )}
            {bestPrice && (
              <Badge
                variant="price-low"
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
            {product.priceStatus === "out_of_stock" ? (
              <Link
                href={productHref(product)}
                prefetch={false}
                data-cta-location="card"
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
                ctaLocation="card"
                ariaLabel={`Comprar ${product.title} en MercadoLibre (se abre en una pestaña nueva)`}
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-extrabold rounded-[var(--radius-button)] transition-transform hover:-translate-y-px"
                style={{
                  backgroundColor: "var(--cta-action)",
                  color: "var(--cta-action-text)",
                  border: "1px solid rgba(0,0,0,.18)",
                  boxShadow: "0 3px 10px rgba(180,150,0,.30)",
                }}
              >
                Comprar en MercadoLibre
                <span aria-hidden="true" className="font-extrabold">→</span>
              </AffiliateLink>
            )}
          </div>
          {/* "Ver ficha" y "Compartir" degradados a links grises debajo (no compiten con el CTA). */}
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
            <Link
              href={productHref(product)}
              prefetch={false}
              className="text-[var(--text-muted)] underline underline-offset-2 hover:text-[var(--text-secondary)] transition-colors"
            >
              Ver ficha y opiniones
            </Link>
            <a
              href={shareHref}
              target="_blank"
              rel="noopener"
              data-cta-location="card-share"
              aria-label={`Compartir ${product.title} por WhatsApp`}
              className="inline-flex items-center gap-1 text-[var(--text-muted)] underline underline-offset-2 hover:text-[var(--text-secondary)] transition-colors"
            >
              <WhatsAppIcon size={12} />
              Compartir
            </a>
          </p>
        </div>
      </div>
      <SchemaLd product={product} />
    </aside>
  );
}
