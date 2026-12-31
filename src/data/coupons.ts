import type { Coupon } from "@/lib/types";

// Jueves 31/12: un solo cupón. Se saca REYESCONTODO, que venció el 30/12.
// Escalón desde $250.000 y hoy no hay cupón menor para compras chicas.
//   >= $250.000      -> ESTRELLAMAGICA ($25.000)
//   menos de $250k   -> sin badge
// Horario del mensaje: de 9:00 a 23:59 o hasta agotar stock.
export const activeCoupons: Coupon[] = [
  {
    code: "ESTRELLAMAGICA",
    discountAmount: 25000,
    minPurchase: 250000,
    validFrom: "2026-12-31T09:00:00-03:00",
    validUntil: "2026-12-31T23:59:00-03:00",
    active: true,
  },
];
