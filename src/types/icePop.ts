export type IcePopType = 'juice' | 'creamy';

export interface IcePop {
  id: string;
  flavor: string;
  type: IcePopType;
}

export interface SaleItem {
  icepop: string;
  quantity: number;
}

export interface Sale {
  id: string;
  items: SaleItem[];
  total: number;
  date: string;
}