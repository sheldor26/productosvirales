import type { Coupon } from "@/lib/types";

// Domingo 6/12: dos escalones. Se sacan REGALOMELI15K y PAPANOEL25K, que
// vencieron el 4/12 a las 23:59. El tope de hoy es de $25.000.
// `getApplicableCoupon` se queda con el que más descuento da para cada precio:
//   >= $250.000      -> AFINAVIDAD25K ($25.000)
//   $150k a $250k    -> FIESTAS15K ($15.000)
//   menos de $150k   -> sin badge
// Vigencia declarada: hoy de 9:00 a 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "FIESTAS15K",
    discountAmount: 15000,
    minPurchase: 150000,
    validFrom: "2026-12-06T09:00:00-03:00",
    validUntil: "2026-12-06T23:59:00-03:00",
    active: true,
  },
  {
    code: "AFINAVIDAD25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: "2026-12-06T09:00:00-03:00",
    validUntil: "2026-12-06T23:59:00-03:00",
    active: true,
  },
];
