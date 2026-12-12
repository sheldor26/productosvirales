import type { Coupon } from "@/lib/types";

// Sábado 12/12: dos escalones. Se sacan FIESTAS15K y AFINAVIDAD25K, que eran
// del 6/12. Vigencia declarada: hoy de 9:00 a 23:59.
// `getApplicableCoupon` se queda con el que más descuento da para cada precio:
//   >= $500.000      -> NAVIDOBLE50K ($50.000)
//   $250k a $500k    -> DOBLESANTA25K ($25.000)
//   menos de $250k   -> sin badge
export const activeCoupons: Coupon[] = [
  {
    code: "DOBLESANTA25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: "2026-12-12T09:00:00-03:00",
    validUntil: "2026-12-12T23:59:00-03:00",
    active: true,
  },
  {
    code: "NAVIDOBLE50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: "2026-12-12T09:00:00-03:00",
    validUntil: "2026-12-12T23:59:00-03:00",
    active: true,
  },
];
