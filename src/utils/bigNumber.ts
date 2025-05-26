import BigNumber from "bignumber.js";

export function getNumberWithDecimal(value: string, decimal: number) {
  const decimalBN = new BigNumber(10).pow(decimal);
  const data = new BigNumber(value).dividedBy(decimalBN);
  return data.precision(2).toNumber()
}

export function getNumberInEther(value: number) {
  const decimal = BigNumber(10).pow(18);
  return BigNumber(value).dividedBy(decimal).precision(2).toNumber();
}
