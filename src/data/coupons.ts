import type { Coupon } from "@/lib/types";

// Miércoles 16/12: un solo cupón, $80.000 desde $800.000. Se saca NOEL50K, que
// venció el 15/12 a las 23:59.
//   >= $800.000      -> SANTAAFF80K ($80.000)
//   menos de $800k   -> sin badge
// El mensaje habla de "esta semana de compras navideñas" pero no declara
// vigencia: se asume desde ya (validFrom null) hasta hoy 23:59. Si mañana lo
// reenvían, se extiende la fecha.
export const activeCoupons: Coupon[] = [
  {
    code: "SANTAAFF80K",
    discountAmount: 80000,
    minPurchase: 800000,
    validFrom: null,
    validUntil: "2026-12-16T23:59:00-03:00",
    active: true,
  },
];
