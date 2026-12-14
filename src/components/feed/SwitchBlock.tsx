import Image from "next/image";
import Link from "next/link";
import { AffiliateLink } from "@/components/affiliate/AffiliateLink";
import { getProductById } from "@/lib/products";
import { productHref } from "@/lib/product-url";
import type { Product } from "@/lib/types";

// Bloque destacado de Nintendo Switch (portada y /enlaces), armado para la
// temporada de diciembre 2026. El precio sale del catálogo: una consola marcada
// `deprioritized` o sin stock desaparece sola de acá.
const SWITCH_COMBOS = [
  { id: "MLA80242025", name: "Switch 2 + Mario Kart World" },
  { id: "MLA31000132", name: "Switch OLED + Mario Wonder" },
  { id: "MLA80242009", name: "Switch 2 + EA Sports FC 27" },
  { id: "MLA80069317", name: "Switch 2 + Switch Sports Resort" },
];

const GUIDE_HREF = "/guias/gaming/nintendo-switch-2-vs-oled";

type Combo = { name: string; product: Product };

function availableCombos(): Combo[] {
  return SWITCH_COMBOS.flatMap(({ id, name }) => {
    const product = getProductById(id);
    if (!product || !product.price) return [];
    if (product.visibility === "deprioritized" || product.priceStatus === "out_of_stock") return [];
    return [{ name, product }];
  });
}

function formatPrice(product: Product): string {
  return `$ ${product.price.toLocaleString("es-AR")}`;
}

// Portada: grilla de tarjetas; la foto lleva a la ficha y el botón a la compra.
function HomeGrid({ combos }: { combos: Combo[] }) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {combos.map(({ name, product }) => (
        <li
          key={product.id}
          className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-3"
        >
          <Link href={productHref(product)} className="block">
            <div className="relative w-full aspect-square rounded-xl bg-white overflow-hidden">
              <Image
                src={product.image}
                alt={name}
                fill
                sizes="(max-width: 767px) 45vw, 270px"
                className="object-contain p-2"
              />
            </div>
            <p className="mt-2 text-sm font-bold leading-snug text-[var(--text-primary)] line-clamp-2">{name}</p>
          </Link>
          <p className="mt-1 mb-2 text-base font-extrabold text-[var(--text-primary)]">{formatPrice(product)}</p>
          <AffiliateLink
            href={product.affiliateUrl}
            ctaLocation="home-switch"
            ariaLabel={`Ver ${name} en Mercado Libre`}
            className="mt-auto inline-flex justify-center rounded-full bg-[var(--text-primary)] px-3 py-2 text-xs font-bold text-[var(--bg-primary)]"
          >
            Ver en ML
          </AffiliateLink>
        </li>
      ))}
    </ul>
  );
}

// /enlaces: filas bajas para no tapar lo posteado en el día.
function BioList({ combos }: { combos: Combo[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {combos.map(({ name, product }) => (
        <li key={product.id}>
          <AffiliateLink
            href={product.affiliateUrl}
            ctaLocation="enlaces-switch"
            ariaLabel={`Ver ${name} en Mercado Libre, ${formatPrice(product)}`}
            className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-2 active:scale-[0.98] transition-transform"
          >
            <span className="relative block w-14 h-14 shrink-0 rounded-xl bg-white overflow-hidden">
              <Image src={product.image} alt="" fill sizes="56px" className="object-contain p-1" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold leading-snug text-[var(--text-primary)]">{name}</span>
              <span className="block text-sm font-extrabold text-[var(--text-primary)]">{formatPrice(product)}</span>
            </span>
            <span className="shrink-0 rounded-full bg-[var(--text-primary)] px-3 py-1.5 text-xs font-bold text-[var(--bg-primary)]">
              Ver
            </span>
          </AffiliateLink>
        </li>
      ))}
    </ul>
  );
}

export function SwitchBlock({ variant }: { variant: "home" | "bio" }) {
  const combos = availableCombos();
  if (combos.length === 0) return null;
  const isHome = variant === "home";

  return (
    <section aria-labelledby="switch-block-title" className="w-full">
      <div className="flex flex-wrap items-end justify-between gap-2 mb-3">
        <h2
          id="switch-block-title"
          className={`font-extrabold text-[var(--text-primary)] tracking-tight ${isHome ? "text-lg md:text-2xl" : "text-base"}`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          Nintendo Switch: combos de la tienda oficial
        </h2>
        <Link href={GUIDE_HREF} className="text-sm font-semibold text-[var(--text-secondary)] underline">
          ¿Switch 2 u OLED? Compará
        </Link>
      </div>

      {isHome ? <HomeGrid combos={combos} /> : <BioList combos={combos} />}

      <p className="mt-2 text-[11px] text-[var(--text-muted)]">
        El precio puede cambiar: confirmalo en la publicación. Si comprás por estos links ganamos una comisión, sin
        costo extra para vos.
      </p>
    </section>
  );
}
