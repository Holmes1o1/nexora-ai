// lib/aiEngine.js
const actions = ['BUY', 'SELL', 'WAIT'];
const reasonsPool = [
  'RSI oversold',
  'RSI overbought',
  'MACD bullish crossover',
  'MACD bearish crossover',
  'Uptrend continuation',
  'Downtrend forming',
  'Consolidation'
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateSignal(pair = 'BTC/USDT') {
  const action = actions[randInt(0, actions.length - 1)];
  const confidence = Math.round(Math.max(40, Math.min(99, randInt(45, 99))));
  const rcount = randInt(1, 2);
  let reasonChoices = [];
  while (reasonChoices.length < rcount) {
    const candidate = reasonsPool[randInt(0, reasonsPool.length - 1)];
    if (!reasonChoices.includes(candidate)) reasonChoices.push(candidate);
  }
  const reason = reasonChoices.join(' & ');
  return {
    pair,
    action,
    confidence,
    reason
  };
}
