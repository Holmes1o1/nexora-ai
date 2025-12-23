// components/SignalCard.js
export default function SignalCard({ signal }) {
  const accent = signal.action === 'BUY' ? 'bg-[color:var(--accent-buy)]' : (signal.action === 'SELL' ? 'bg-[color:var(--accent-sell)]' : 'bg-gray-600');
  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-300">Pair</div>
          <div className="text-lg font-semibold">{signal.pair}</div>
        </div>
        <div className="flex flex-col items-end">
          <div className={`px-3 py-1 rounded-full text-sm text-white ${accent}`}>{signal.action}</div>
          <div className="text-xs text-gray-400 mt-2">{signal.confidence}%</div>
        </div>
      </div>
      <div className="mt-4">
        <div className="text-xs text-gray-300">Reason</div>
        <div className="text-sm mt-1">{signal.reason}</div>
      </div>
    </div>
  );
}
