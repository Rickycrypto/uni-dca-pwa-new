
export async function fetchUniAndBtc() {
  const uni = await (await fetch('https://api.coingecko.com/api/v3/simple/price?ids=uniswap&vs_currencies=usd,cad', { cache: 'no-store' })).json();
  const btc = await (await fetch('https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1&interval=hourly', { cache: 'no-store' })).json();
  const prices: [number, number][] = btc?.prices || [];
  let slope = 0;
  if (prices.length >= 2) {
    const first = prices[0][1], last = prices[prices.length - 1][1];
    slope = ((last - first) / first) * 100;
  }
  return { uniUsd: uni?.uniswap?.usd, uniCad: uni?.uniswap?.cad, btcSlopePct: slope };
}
