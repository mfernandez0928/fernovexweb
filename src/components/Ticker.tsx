import { useEffect, useState, useCallback } from 'react';

interface TickerItem {
  symbol: string;
  price: string;
  change: string;
  positive: boolean;
}

const tickerData: TickerItem[] = [
  { symbol: 'XAUUSD', price: '2,345.50', change: '+1.24%', positive: true },
  { symbol: 'EURUSD', price: '1.0876', change: '-0.15%', positive: false },
  { symbol: 'GBPUSD', price: '1.2654', change: '+0.32%', positive: true },
  { symbol: 'USDJPY', price: '154.32', change: '-0.08%', positive: false },
  { symbol: 'BTCUSD', price: '67,432', change: '+2.45%', positive: true },
  { symbol: 'NASDAQ', price: '18,234', change: '+0.67%', positive: true },
  { symbol: 'S&P500', price: '5,432', change: '+0.34%', positive: true },
  { symbol: 'US30', price: '39,876', change: '-0.12%', positive: false },
];

export default function Ticker() {
  const [items, setItems] = useState<TickerItem[]>([...tickerData, ...tickerData]);

  const shuffle = useCallback(() => {
    setItems(prev => {
      const copy = [...prev];
      return copy.map(item => ({
        ...item,
        price: item.price,
        change: (Math.random() > 0.5 ? '+' : '-') + (Math.random() * 2).toFixed(2) + '%',
        positive: Math.random() > 0.4,
      }));
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(shuffle, 5000);
    return () => clearInterval(interval);
  }, [shuffle]);

  return (
    <div className="relative overflow-hidden border-y border-white/5 py-3 bg-bg/80 backdrop-blur-sm">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-bg to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-bg to-transparent z-10" />
      <div className="flex animate-ticker whitespace-nowrap">
        {items.map((item, i) => (
          <div key={i} className="inline-flex items-center gap-3 px-6 text-sm transition-all duration-500">
            <span className="font-semibold text-white">{item.symbol}</span>
            <span className="text-muted">{item.price}</span>
            <span className={`font-medium ${item.positive ? 'text-accent' : 'text-red-400'}`}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
