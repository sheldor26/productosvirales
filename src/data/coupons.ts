import type { Coupon } from "@/lib/types";

// Sábado 28/11: un solo cupón, en una ventana corta de la tarde. Se sacan los
// cupones vencidos del 27/11 (Black Friday).
//   >= $100.000      -> BLACKFRIDAY ($10.000), solo de 16:30 a 18:30
//   menos de $100k   -> sin badge
// El mensaje aclara "todos los medios de pago (masivo)" y no menciona otras
// restricciones. Fuera de esa franja horaria el sitio no muestra ningún badge:
// es lo esperado, no un error.
export const activeCoupons: Coupon[] = [
  {
    code: "BLACKFRIDAY",
    discountAmount: 10000,
    minPurchase: 100000,
    validFrom: "2026-11-28T16:30:00-03:00",
    validUntil: "2026-11-28T18:30:00-03:00",
    active: true,
  },
];
