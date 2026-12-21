import type { Coupon } from "@/lib/types";

// Lunes 21/12: dos escalones, cupones navideños de afiliados (recta final de
// Navidad). Se sacan NOELMELI50K y ESTRELLA25K, que vencieron el 19/12. El 20/12
// no se cargó cupón.
//   >= $500.000      -> SANTACLAUS50K ($50.000)
//   >= $250.000      -> 25KARBOLITO ($25.000)
//   menos de $250k   -> sin badge
// El mensaje no trae horario de vigencia: se asume desde ya (validFrom null)
// hasta hoy 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "SANTACLAUS50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: null,
    validUntil: "2026-12-21T23:59:00-03:00",
    active: true,
  },
  {
    code: "25KARBOLITO",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-21T23:59:00-03:00",
    active: true,
  },
];
