import {
  Home,
  ChefHat,
  Smartphone,
  Gamepad2,
  Headphones,
  Music,
  Heart,
  Thermometer,
  HeartPulse,
  Shield,
  Trophy,
  type LucideIcon,
} from "lucide-react";

/** Lista liviana de hubs de categoría para navegación (header, footer, etc.).
 * Deliberadamente NO importa `categories.ts` para no arrastrar los `buyersGuide`
 * (HTML pesado) al bundle del cliente. Solo lo mínimo para linkear los hubs.
 * "viral" se omite a propósito: vive en /trending, ya linkeado como "Trending". */
export interface CategoryNavItem {
  slug: string;
  label: string;
  icon: LucideIcon;
}

export const CATEGORY_NAV: CategoryNavItem[] = [
  { slug: "hogar", label: "Hogar", icon: Home },
  { slug: "cocina", label: "Cocina", icon: ChefHat },
  { slug: "tech", label: "Tech", icon: Smartphone },
  { slug: "gaming", label: "Gaming", icon: Gamepad2 },
  { slug: "audio", label: "Audio", icon: Headphones },
  { slug: "musica", label: "Música", icon: Music },
  { slug: "belleza", label: "Belleza", icon: Heart },
  { slug: "climatizacion", label: "Climatización", icon: Thermometer },
  { slug: "salud-bienestar", label: "Salud y Bienestar", icon: HeartPulse },
  { slug: "seguridad", label: "Seguridad", icon: Shield },
  { slug: "coleccionables", label: "Coleccionables", icon: Trophy },
];

/** Las 20 categorías reales (slug + nombre + si es especial), sin ningún
 * campo pesado. Mismo motivo que `CATEGORY_NAV` arriba: evitar que un
 * componente cliente que solo necesita slug/nombre importe `categories.ts`
 * completo y arrastre los `buyersGuide` (HTML de ~1.500-3.000 caracteres por
 * categoría) al bundle del navegador. A diferencia de `CATEGORY_NAV` (un
 * subconjunto curado de 11 hubs de navegación), esta lista trae las 20
 * categorías reales — para el caso de "elegí una categoría" genérico, no de
 * navegación destacada. */
export interface CategorySummary {
  slug: string;
  name: string;
  isSpecial?: boolean;
}

export const ALL_CATEGORIES_LIGHT: CategorySummary[] = [
  { slug: "viral", name: "Viral ahora", isSpecial: true },
  { slug: "hogar", name: "Hogar" },
  { slug: "cocina", name: "Cocina" },
  { slug: "musica", name: "Música" },
  { slug: "tech", name: "Tech" },
  { slug: "gaming", name: "Gaming" },
  { slug: "audio", name: "Audio" },
  { slug: "belleza", name: "Belleza" },
  { slug: "climatizacion", name: "Climatización" },
  { slug: "salud-bienestar", name: "Salud y Bienestar" },
  { slug: "seguridad", name: "Seguridad" },
  { slug: "juguetes", name: "Juguetes" },
  { slug: "coleccionables", name: "Coleccionables" },
  { slug: "movilidad", name: "Movilidad" },
  { slug: "hogar-jardin", name: "Hogar y Jardín" },
  { slug: "fitness", name: "Fitness" },
  { slug: "mascotas", name: "Mascotas" },
  { slug: "bebes", name: "Bebés" },
  { slug: "equipaje-de-viaje", name: "Viaje" },
  { slug: "oficina", name: "Oficina" },
];
