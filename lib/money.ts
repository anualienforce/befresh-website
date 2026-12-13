/** The seat price list the server returns from `appConfig/pricing`. Amounts are in paise (800000 = ₹8,000). */
export interface SeatPrices {
  windowsSeatPaise: number;
  androidSeatPaise: number;
  bundleDiscountPaise: number;
  maxWindowsSeats: number;
  maxAndroidSeats: number;
  seatDays: number;
}

export interface Quote {
  windowsPaise: number;
  androidPaise: number;
  discountPaise: number;
  totalPaise: number;
}

/**
 * The total shown before paying. The server works out the real amount again from the same prices, so
 * this is only a preview. Seats are added up, then the small bundle discount (₹1) comes off once.
 */
export function quote(prices: SeatPrices, windows: number, android: number): Quote {
  const windowsPaise = windows * prices.windowsSeatPaise;
  const androidPaise = android * prices.androidSeatPaise;
  const subtotal = windowsPaise + androidPaise;
  const discountPaise = Math.max(Math.min(prices.bundleDiscountPaise, subtotal - 1), 0);
  return { windowsPaise, androidPaise, discountPaise, totalPaise: subtotal - discountPaise };
}

/** 999900 -> "₹9,999". */
export function inr(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: paise % 100 === 0 ? 0 : 2,
  }).format(paise / 100);
}
