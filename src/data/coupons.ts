import type { Coupon } from "@/lib/types";

// Lunes 28/12: un solo cupón. Se saca VERANOEXPLOTA, que venció el 24/12.
// Del 25 al 27 no se cargó ningún cupón.
//   >= $250.000      -> MAGIAREYES ($25.000)
//   menos de $250k   -> sin badge
// El mensaje dice "solo por hoy" sin horario: se asume desde ya (validFrom null)
// hasta hoy 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "MAGIAREYES",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: null,
    validUntil: "2026-12-28T23:59:00-03:00",
    active: true,
  },
];
