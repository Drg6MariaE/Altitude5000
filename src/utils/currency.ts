// mockStore prices are EUR; UI uses RON.
export const EUR_TO_RON = 4.97;

export const FREE_SHIPPING_RON = 150;

export function eurToRon(eur: number): number {
  return Math.round(eur * EUR_TO_RON);
}

export function formatPriceRon(eur: number): string {
  return `${eurToRon(eur)} RON`;
}

export function formatRon(ron: number): string {
  return `${Math.round(ron)} RON`;
}
