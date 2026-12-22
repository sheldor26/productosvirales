import type { Coupon } from "@/lib/types";

// Martes 22/12: dos escalones, cupones navideños. Se sacan SANTACLAUS50K y
// 25KARBOLITO, que vencieron el 21/12. Hoy no hay cupón desde $250.000: la
// mínima más baja es $500.000.
//   >= $800.000      -> REGALONAV80K ($80.000)
//   >= $500.000      -> NOCHEBUENA50K ($50.000)
//   menos de $500k   -> sin badge
// El mensaje no trae horario de vigencia: se asume desde ya (validFrom null)
// hasta hoy 23:59.
export const activeCoupons: Coupon[] = [
  {
    code: "REGALONAV80K",
    discountAmount: 80000,
    minPurchase: 800000,
    validFrom: null,
    validUntil: "2026-12-22T23:59:00-03:00",
    active: true,
  },
  {
    code: "NOCHEBUENA50K",
    discountAmount: 50000,
    minPurchase: 500000,
    validFrom: null,
    validUntil: "2026-12-22T23:59:00-03:00",
    active: true,
  },
];
