import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import SignalCard from '../components/SignalCard';
import { generateSignal } from '../lib/aiEngine';

const defaultPairs = [
	'BTC/USDT',
	'ETH/USDT',
	'EUR/USD',
	'GBP/USD',
	'USD/JPY'
];

function TradingViewWidget({ symbol }) {
	useEffect(() => {
		if (typeof window === 'undefined') return;
		const script = document.createElement('script');
		script.src = 'https://s3.tradingview.com/tv.js';
		script.async = true;
		script.onload = () => {
			if (window.TradingView) {
				try {
					const containerId = `tv_${symbol}`;
					const container = document.getElementById(containerId);
					if (!container) return;
					new window.TradingView.widget({
						width: '100%',
						height: 420,
						symbol: symbol,
						interval: '60',
						timezone: 'Etc/UTC',
						theme: 'dark',
						style: '1',
						toolbar_bg: '#0b0f1a',
						hide_top_toolbar: false,
						withdateranges: true,
						allow_symbol_change: true,
						container_id: containerId
					});
				} catch (e) {
					// ignore
				}
			}
		};
		document.body.appendChild(script);
		return () => {
			try {
				const el = document.getElementById(`tv_${symbol}`);
				if (el) el.innerHTML = '';
			} catch (e) {}
		};
	}, [symbol]);

	return <div id={`tv_${symbol}`} className="tradingview-widget" />;
}

export default function Home() {
	const [signals, setSignals] = useState([]);
	const [chartSymbol, setChartSymbol] = useState('BTCUSDT');

	useEffect(() => {
		const s = [
			generateSignal('BTC/USDT'),
			generateSignal('EUR/USD'),
			generateSignal('ETH/USDT'),
			generateSignal('GBP/USD'),
			generateSignal('USD/JPY'),
			generateSignal('ADA/USDT')
		];
		setSignals(s);
	}, []);

	return (
		<div className="min-h-screen bg-[#0b0f1a] text-white">
			<Navbar />
			<main className="max-w-7xl mx-auto px-6 pb-10">
				<header className="flex items-center justify-between py-6">
					<div>
						<h1 className="text-3xl font-bold">Trading Dashboard</h1>
						<p className="text-gray-400 mt-1">AI-driven signals & live charts</p>
					</div>
					<div className="flex items-center gap-3">
						<select value={chartSymbol} onChange={(e) => setChartSymbol(e.target.value)} className="bg-card px-3 py-2 rounded text-sm">
							<option value="BTCUSDT">BTC/USDT</option>
							<option value="ETHUSDT">ETH/USDT</option>
							<option value="EURUSD">EUR/USD</option>
							<option value="GBPUSD">GBP/USD</option>
						</select>
					</div>
				</header>

				<section className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{signals.slice(0, 6).map((sig, i) => (
						<SignalCard key={i} signal={sig} />
					))}
				</section>

				<section className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
					<div className="card">
						<h3 className="font-semibold mb-3">Live Chart — {chartSymbol}</h3>
						<TradingViewWidget symbol={chartSymbol} />
					</div>

					<div className="card">
						<h3 className="font-semibold mb-3">Forex — EUR/USD</h3>
						<TradingViewWidget symbol="EURUSD" />
					</div>
				</section>

				<section className="mt-8">
					<h3 className="text-lg font-semibold mb-3">Quick Signals</h3>
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
						{defaultPairs.map((p) => (
							<div key={p} className="card">
								<div className="text-sm text-gray-400">Pair</div>
								<div className="flex items-center justify-between mt-2">
									<div className="font-medium">{p}</div>
									<div className="text-xs text-gray-400">placeholder</div>
								</div>
								<div className="mt-3 text-xs text-gray-300">AI note: placeholder for upcoming pairs</div>
							</div>
						))}
					</div>
				</section>
			</main>
		</div>
	);
}
