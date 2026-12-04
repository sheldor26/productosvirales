import type { Coupon } from "@/lib/types";

// Viernes 4/12: dos escalones. Se sacan NAVIMELI25K y NAVIAFF50K, que vencieron
// ayer a las 23:59. Hoy no hay escalón de $500.000: el tope es de $25.000.
// `getApplicableCoupon` se queda con el que más descuento da para cada precio:
//   >= $250.000      -> PAPANOEL25K ($25.000)
//   $150k a $250k    -> REGALOMELI15K ($15.000)
//   menos de $150k   -> sin badge
// El mensaje no declara vigencia: se asume hoy hasta las 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "REGALOMELI15K",
    discountAmount: 15000,
    minPurchase: 150000,
    validFrom: null,
    validUntil: "2026-12-04T23:59:00-03:00",
    active: true,
  },
  {
    code: "PAPANOEL25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-04T23:59:00-03:00",
    active: true,
  },
];
