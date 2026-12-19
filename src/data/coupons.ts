import type { Coupon } from "@/lib/types";

// Sábado 19/12: dos escalones, cupones navideños de afiliados. Se sacan
// TRINEOMELI50K y RODOLFO25K, que vencieron el 17/12. El 18/12 no hubo cupón.
//   >= $500.000      -> NOELMELI50K ($50.000)
//   >= $250.000      -> ESTRELLA25K ($25.000)
//   menos de $250k   -> sin badge
// El mensaje no trae horario de vigencia: se asume desde ya (validFrom null)
// hasta hoy 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "NOELMELI50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: null,
    validUntil: "2026-12-19T23:59:00-03:00",
    active: true,
  },
  {
    code: "ESTRELLA25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-19T23:59:00-03:00",
    active: true,
  },
];
