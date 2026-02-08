import { CustomBouquet, FlowerOption, WrapOption, RibbonOption } from '../types';

export function calculateCustomBouquetPrice(
  flowers: FlowerOption[],
  wrap?: WrapOption,
  ribbon?: RibbonOption
): number {
  const flowersTotal = flowers.reduce((sum, flower) => sum + flower.price, 0);
  const wrapPrice = wrap?.price || 0;
  const ribbonPrice = ribbon?.price || 0;
  return flowersTotal + wrapPrice + ribbonPrice;
}

export function formatPrice(price: number): string {
  return `₱${price.toLocaleString('en-PH')}`;
}
