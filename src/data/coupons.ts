import type { Coupon } from "@/lib/types";

// Jueves 24/12 (Nochebuena): un solo cupón. Se sacan FELIZNAVIDAD50K y
// CASCABEL25K, que vencieron el 23/12. Escalón nuevo desde $150.000 y hoy no
// hay cupón mayor para compras grandes.
//   >= $150.000      -> VERANOEXPLOTA ($15.000)
//   menos de $150k   -> sin badge
// El mensaje dice "solo por hoy" sin horario: se asume desde ya (validFrom null)
// hasta hoy 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "VERANOEXPLOTA",
    discountAmount: 15000,
    minPurchase: 150000,
    validFrom: null,
    validUntil: "2026-12-24T23:59:00-03:00",
    active: true,
  },
];
