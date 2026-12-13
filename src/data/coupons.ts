import type { Coupon } from "@/lib/types";

// Domingo 13/12: MercadoLibre extendió los mismos dos cupones del sábado por
// todo el domingo ("vigentes ya"). Mismos códigos, montos y mínimas que el 12/12.
// Sin hora de inicio: valen desde ya (validFrom null) hasta hoy 23:59.
// `getApplicableCoupon` se queda con el que más descuento da para cada precio:
//   >= $500.000      -> NAVIDOBLE50K ($50.000)
//   $250k a $500k    -> DOBLESANTA25K ($25.000)
//   menos de $250k   -> sin badge
export const activeCoupons: Coupon[] = [
  {
    code: "DOBLESANTA25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-13T23:59:00-03:00",
    active: true,
  },
  {
    code: "NAVIDOBLE50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: null,
    validUntil: "2026-12-13T23:59:00-03:00",
    active: true,
  },
];
