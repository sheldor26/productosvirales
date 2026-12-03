import type { Coupon } from "@/lib/types";

// Jueves 3/12: dos escalones de ticket alto. Se sacan MELIBLACK15K y AFFBLACK25K,
// que vencieron ayer a las 23:59.
// `getApplicableCoupon` se queda con el que más descuento da para cada precio:
//   >= $500.000      -> NAVIAFF50K ($50.000)
//   $250k a $500k    -> NAVIMELI25K ($25.000)
//   menos de $250k   -> sin badge
// Vigencia declarada en el mensaje: hoy de 9:00 a 23:59.
// Si el carrito dice "no disponible" a primera hora, reintentar 30-40 min después
// antes de sacarlos (pasó el 1/12).
export const activeCoupons: Coupon[] = [
  {
    code: "NAVIMELI25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: "2026-12-03T09:00:00-03:00",
    validUntil: "2026-12-03T23:59:00-03:00",
    active: true,
  },
  {
    code: "NAVIAFF50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: "2026-12-03T09:00:00-03:00",
    validUntil: "2026-12-03T23:59:00-03:00",
    active: true,
  },
];
