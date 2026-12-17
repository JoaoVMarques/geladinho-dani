import type { IcePop, Sale } from '../types/icePop';

const ICE_POPS_KEY = '@sacole-dany:ice-pops';
const SALES_KEY = '@sacole-dany:sales';

export function getIcePops(): IcePop[] {
  const data = localStorage.getItem(ICE_POPS_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data) as IcePop[];
}

export function saveIcePops(icePops: IcePop[]): void {
  localStorage.setItem(ICE_POPS_KEY, JSON.stringify(icePops));
}

export function getSales(): Sale[] {
  const data = localStorage.getItem(SALES_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data) as Sale[];
}

export function saveSales(sales: Sale[]): void {
  localStorage.setItem(SALES_KEY, JSON.stringify(sales));
}