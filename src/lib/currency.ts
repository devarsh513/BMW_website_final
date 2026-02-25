const USD_TO_INR_RATE = 83.1;

const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const convertUsdToInr = (usdValue: number) => Math.round(usdValue * USD_TO_INR_RATE);

export const formatInr = (value: number) => INR_FORMATTER.format(value);

export const formatUsdRangeAsInr = (usdRange: string) => {
  const match = usdRange.match(/\$?([\d,]+)\s*-\s*\$?([\d,]+)/);
  if (!match) return usdRange;

  const minUsd = Number.parseInt(match[1].replace(/,/g, ""), 10);
  const maxUsd = Number.parseInt(match[2].replace(/,/g, ""), 10);

  if (Number.isNaN(minUsd) || Number.isNaN(maxUsd)) return usdRange;

  return `${formatInr(convertUsdToInr(minUsd))} - ${formatInr(convertUsdToInr(maxUsd))}`;
};

