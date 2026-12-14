import type { Coupon } from "@/lib/types";

// Lunes 14/12: MercadoLibre manda un solo cupón (RENOMELI25K, $25.000 OFF con
// compra mínima de $250.000), pensado para ticket alto. El mensaje no trae
// vigencia: se asume desde ya (validFrom null) hasta hoy 23:59.
// `getApplicableCoupon` muestra el badge solo si el producto, por sí solo,
// supera la mínima:
//   >= $250.000      -> RENOMELI25K ($25.000)
//   menos de $250k   -> sin badge
// Ayer había dos escalones (DOBLESANTA25K / NAVIDOBLE50K); hoy no hay de $50.000.
export const activeCoupons: Coupon[] = [
  {
    code: "RENOMELI25K",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-14T23:59:00-03:00",
    active: true,
  },
];
