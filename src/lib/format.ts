const lkr = new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 });

export function rs(value: number): string {
  return `Rs ${lkr.format(Math.round(value))}`;
}

export function num(value: number): string {
  return lkr.format(value);
}
