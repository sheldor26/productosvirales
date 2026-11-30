import type { Coupon } from "@/lib/types";

// Lunes 30/11: un solo cupón nocturno. Se saca el vencido del 28/11.
//   >= $70.000       -> HAYAMOR ($7.000)
//   menos de $70k    -> sin badge
//
// OJO: la vigencia cruza la medianoche y el cambio de mes: desde el 30/11 a las
// 19:00 hasta el 1/12 a las 09:00. No tratarlo como vencido a las 23:59 del 30.
export const activeCoupons: Coupon[] = [
  {
    code: "HAYAMOR",
    discountAmount: 7000,
    minPurchase: 70000,
    validFrom: "2026-11-30T19:00:00-03:00",
    validUntil: "2026-12-01T09:00:00-03:00",
    active: true,
  },
];
