import type { Coupon } from "@/lib/types";

// Miércoles 23/12: dos escalones, cupones navideños. Se sacan REGALONAV80K y
// NOCHEBUENA50K, que vencieron el 22/12. Hoy no hay cupón de $80.000 y vuelve el
// escalón desde $250.000.
//   >= $500.000      -> FELIZNAVIDAD50K ($50.000)
//   >= $250.000      -> CASCABEL25K ($25.000)
//   menos de $250k   -> sin badge
// El mensaje no trae horario de vigencia: se asume desde ya (validFrom null)
// hasta hoy 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "FELIZNAVIDAD50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: null,
    validUntil: "2026-12-23T23:59:00-03:00",
    active: true,
  },
  {
    code: "CASCABEL25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-23T23:59:00-03:00",
    active: true,
  },
];
