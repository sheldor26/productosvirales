import type { Coupon } from "@/lib/types";

// Miércoles 30/12: un solo cupón. Se saca REGALODEREYES, que venció el 29/12.
//   >= $150.000      -> REYESCONTODO ($15.000)
//   menos de $150k   -> sin badge
// Horario del mensaje: de 9:00 a 23:59 o hasta agotar stock.
export const activeCoupons: Coupon[] = [
  {
    code: "REYESCONTODO",
    discountAmount: 15000,
    minPurchase: 150000,
    validFrom: "2026-12-30T09:00:00-03:00",
    validUntil: "2026-12-30T23:59:00-03:00",
    active: true,
  },
];
