import type { Coupon } from "@/lib/types";

// Sábado 2/1: dos cupones. Se sacan ARRANCO2027 y HOLAENERO, que vencieron el 1/1.
//   >= $500.000      -> MODOREYES50K ($50.000)
//   >= $80.000       -> VERANO10K ($10.000)
//   menos de $80k    -> sin badge
// Horario del mensaje: de 9:00 a 23:59 o hasta agotar stock.
export const activeCoupons: Coupon[] = [
  {
    code: "VERANO10K",
    discountAmount: 10000,
    minPurchase: 80000,
    validFrom: "2027-01-02T09:00:00-03:00",
    validUntil: "2027-01-02T23:59:00-03:00",
    active: true,
  },
  {
    code: "MODOREYES50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: "2027-01-02T09:00:00-03:00",
    validUntil: "2027-01-02T23:59:00-03:00",
    active: true,
  },
];
