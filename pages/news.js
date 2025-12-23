// pages/news.js
import Navbar from '../components/Navbar';

const sampleNews = [
  { id: 1, type: 'Crypto', title: 'Bitcoin breaks local resistance', excerpt: 'BTC shows bullish momentum after consolidation.' },
  { id: 2, type: 'Forex', title: 'EUR/USD slips amid weak PMI data', excerpt: 'Euro weakens after flash PMI misses estimates.' },
  { id: 3, type: 'Crypto', title: 'Ethereum updates reach testnet', excerpt: 'New proposals improve gas efficiency.' },
  { id: 4, type: 'Forex', title: 'USD strength continues into quarter-end', excerpt: 'Dollar gains as risk-off sentiment spreads.' }
];

export default function News() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold">News — Forex & Crypto</h1>
        <p className="text-gray-400 mt-1 mb-6">Latest market headlines and summaries (placeholders)</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sampleNews.map(item => (
            <article className="card" key={item.id}>
              <div className="text-xs text-gray-400">{item.type}</div>
              <h3 className="mt-1 font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-300 mt-2">{item.excerpt}</p>
              <div className="mt-4 text-xs text-gray-500">Read more →</div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
