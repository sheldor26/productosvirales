import type { Coupon } from "@/lib/types";

// Martes 1/12: dos escalones de ticket alto. Se saca HAYAMOR, que venció hoy a
// las 09:00.
// `getApplicableCoupon` se queda con el que más descuento da para cada precio:
//   >= $500.000      -> BLACKAFF50K ($50.000)
//   $250k a $500k    -> BFMELI25K ($25.000)
//   menos de $250k   -> sin badge
// Vigencia declarada en el mensaje: hoy de 9:00 a 23:59, o hasta agotar stock.
export const activeCoupons: Coupon[] = [
  {
    code: "BFMELI25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: "2026-12-01T09:00:00-03:00",
    validUntil: "2026-12-01T23:59:00-03:00",
    active: true,
  },
  {
    code: "BLACKAFF50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: "2026-12-01T09:00:00-03:00",
    validUntil: "2026-12-01T23:59:00-03:00",
    active: true,
  },
];
