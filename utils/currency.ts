export const formatCurrency = (
  amount: any,
  symbol: undefined | null | string = "₦",
  noDecimal = false,
): string => {
  if (!amount) return "--";
  if (typeof amount === "string") {
    // remove commas
    amount = amount.replace(/,/g, "");
    amount = parseFloat(amount);
  }
  if (typeof amount !== "number" || isNaN(amount)) {
    return "Invalid input";
  }
  const amountValue = Number(amount.toFixed(2)).toLocaleString("en", {
    minimumFractionDigits: noDecimal ? 0 : 2,
  });
  return `${symbol}${amountValue}`;
};

export const formatFee = (amount: number) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount);
};