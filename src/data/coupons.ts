import type { Coupon } from "@/lib/types";

// Jueves 17/12: dos escalones. Se saca SANTAAFF80K, que venció el 16/12 a las
// 23:59.
//   >= $500.000      -> TRINEOMELI50K ($50.000)
//   >= $250.000      -> RODOLFO25K ($25.000)
//   menos de $250k   -> sin badge
// El mensaje dice "disponibles para hoy" sin horario: se asume desde ya
// (validFrom null) hasta hoy 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "TRINEOMELI50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: null,
    validUntil: "2026-12-17T23:59:00-03:00",
    active: true,
  },
  {
    code: "RODOLFO25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-17T23:59:00-03:00",
    active: true,
  },
];
