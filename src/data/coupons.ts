import type { Coupon } from "@/lib/types";

// Miércoles 2/12: dos escalones de ticket medio y alto. Se sacan BFMELI25K y
// BLACKAFF50K, que vencieron ayer a las 23:59.
// `getApplicableCoupon` se queda con el que más descuento da para cada precio:
//   >= $250.000      -> AFFBLACK25K ($25.000)
//   $150k a $250k    -> MELIBLACK15K ($15.000)
//   menos de $150k   -> sin badge
// El mensaje dice "habilitados hoy hasta las 23:59" sin hora de inicio: validFrom
// null. Ojo: el 1/12 ML rechazó los códigos al principio y los activó recién
// pasadas las 9:50; si el carrito dice "no disponible" a la mañana, reintentar
// 30-40 min después antes de sacarlos.
export const activeCoupons: Coupon[] = [
  {
    code: "MELIBLACK15K",
    discountAmount: 15000,
    minPurchase: 150000,
    validFrom: null,
    validUntil: "2026-12-02T23:59:00-03:00",
    active: true,
  },
  {
    code: "AFFBLACK25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-02T23:59:00-03:00",
    active: true,
  },
];
