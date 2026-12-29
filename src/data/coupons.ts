import type { Coupon } from "@/lib/types";

// Martes 29/12: un solo cupón. Se saca MAGIAREYES, que venció el 28/12.
//   >= $500.000      -> REGALODEREYES ($50.000)
//   menos de $500k   -> sin badge
// Horario del mensaje: de 9:00 a 23:59 o hasta agotar disponibilidad.
export const activeCoupons: Coupon[] = [
  {
    code: "REGALODEREYES",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: "2026-12-29T09:00:00-03:00",
    validUntil: "2026-12-29T23:59:00-03:00",
    active: true,
  },
];
