/**
 * Toy models behind the ghost compute charts. Prices are index points where
 * 100 is the price agreed today. Nothing here is market data.
 */

export const FUTURES_PRICE = 100;

const DEMAND = { intercept: 180, slope: 1.6 };
const SUPPLY = { intercept: 20, slope: 1.6 };

export interface SupplyPoint {
  quantity: number;
  demand: number | null;
  supply: number | null;
  supplyWithIdle: number | null;
}

const inRange = (value: number) => (value >= 0 && value <= 200 ? value : null);

export function supplyCurve(idle: number): SupplyPoint[] {
  return Array.from({ length: 21 }, (_, i) => {
    const quantity = i * 5;
    return {
      quantity,
      demand: inRange(DEMAND.intercept - DEMAND.slope * quantity),
      supply: inRange(SUPPLY.intercept + SUPPLY.slope * quantity),
      supplyWithIdle:
        quantity < idle
          ? null
          : inRange(SUPPLY.intercept + SUPPLY.slope * (quantity - idle)),
    };
  });
}

/** Where demand meets supply once `idle` units of unused capacity are listed. */
export function clearing(idle: number): { quantity: number; price: number } {
  const quantity =
    (DEMAND.intercept - SUPPLY.intercept + SUPPLY.slope * idle) /
    (DEMAND.slope + SUPPLY.slope);
  return { quantity, price: DEMAND.intercept - DEMAND.slope * quantity };
}

export interface HedgePoint {
  spot: number;
  unhedged: number;
  hedged: number;
}

/** Cost per GPU-hour for a buyer who locks in `ratio` (0..1) with futures. */
export function hedgedCost(spot: number, ratio: number): number {
  return spot * (1 - ratio) + FUTURES_PRICE * ratio;
}

export function hedgeCurve(ratio: number): HedgePoint[] {
  return Array.from({ length: 25 }, (_, i) => {
    const spot = 40 + i * 5;
    return { spot, unhedged: spot, hedged: hedgedCost(spot, ratio) };
  });
}
