import type { Coupon } from "@/lib/types";

// Viernes 1/1: dos cupones. Se saca ESTRELLAMAGICA, que venció el 31/12.
//   >= $150.000      -> HOLAENERO ($15.000)
//   >= $80.000       -> ARRANCO2027 ($8.000)
//   menos de $80k    -> sin badge
// Horario del mensaje: de 9:00 a 23:59 o hasta agotar stock.
export const activeCoupons: Coupon[] = [
  {
    code: "ARRANCO2027",
    discountAmount: 8000,
    minPurchase: 80000,
    validFrom: "2027-01-01T09:00:00-03:00",
    validUntil: "2027-01-01T23:59:00-03:00",
    active: true,
  },
  {
    code: "HOLAENERO",
    discountAmount: 15000,
    minPurchase: 150000,
    validFrom: "2027-01-01T09:00:00-03:00",
    validUntil: "2027-01-01T23:59:00-03:00",
    active: true,
  },
];
