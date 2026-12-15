import type { Coupon } from "@/lib/types";

// Martes 15/12: MercadoLibre manda un solo cupón (NOEL50K, $50.000 OFF con
// compra mínima de $500.000), pensado para ticket alto. El mensaje no trae
// vigencia: se asume desde ya (validFrom null) hasta hoy 23:59.
// `getApplicableCoupon` muestra el badge solo si el producto, por sí solo,
// supera la mínima:
//   >= $500.000      -> NOEL50K ($50.000)
//   menos de $500k   -> sin badge
// Ayer el cupón era de $25.000 desde $250.000 (RENOMELI25K); hoy no hay
// escalón de $250.000.
export const activeCoupons: Coupon[] = [
  {
    code: "NOEL50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: null,
    validUntil: "2026-12-15T23:59:00-03:00",
    active: true,
  },
];
