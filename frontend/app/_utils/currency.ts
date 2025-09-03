export const standartPrice = (number?: number) =>
  number
    ? new Intl.NumberFormat("id-ID", {
        currency: "IDR",
        style: "currency",
        notation: "compact",
        compactDisplay: "short",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(number)
    : "";

export const compactPrice = (number?: number) =>
  number
    ? new Intl.NumberFormat("id-ID", {
        currency: "IDR",
        notation: "compact",
        compactDisplay: "short",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(number)
    : "";
