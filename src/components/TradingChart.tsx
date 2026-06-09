import { useEffect, useRef } from 'react';

export default function TradingChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    let animationId: number;
    let offset = 0;

    const generateCandleData = (count: number, startPrice: number) => {
      const data = [];
      let price = startPrice;
      for (let i = 0; i < count; i++) {
        const open = price;
        const change = (Math.random() - 0.48) * 8;
        const close = open + change;
        const high = Math.max(open, close) + Math.random() * 4;
        const low = Math.min(open, close) - Math.random() * 4;
        data.push({ open, close, high, low });
        price = close;
      }
      return data;
    };

    const candleData = generateCandleData(40, 2340);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      offset = time * 0.01;

      // Grid lines
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.04)';
      ctx.lineWidth = 0.5;
      for (let y = 0; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let x = 0; x < width; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Price labels
      const priceMin = Math.min(...candleData.map(d => d.low)) - 10;
      const priceMax = Math.max(...candleData.map(d => d.high)) + 10;
      const priceRange = priceMax - priceMin;

      const mapPrice = (p: number) => height - ((p - priceMin) / priceRange) * (height - 40) - 20;

      ctx.font = '10px Inter, sans-serif';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.5)';
      for (let i = 0; i <= 5; i++) {
        const price = priceMin + (priceRange / 5) * i;
        const y = mapPrice(price);
        ctx.fillText(price.toFixed(0), width - 45, y + 3);
      }

      // Candles
      const candleWidth = Math.max(4, (width - 80) / candleData.length - 4);
      const gap = (width - 80) / candleData.length;

      candleData.forEach((candle, i) => {
        const x = 30 + i * gap + gap / 2;
        const isGreen = candle.close >= candle.open;

        // Wick
        ctx.strokeStyle = isGreen ? 'rgba(0, 255, 198, 0.6)' : 'rgba(255, 82, 82, 0.6)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, mapPrice(candle.high));
        ctx.lineTo(x, mapPrice(candle.low));
        ctx.stroke();

        // Body
        const bodyTop = mapPrice(Math.max(candle.open, candle.close));
        const bodyBottom = mapPrice(Math.min(candle.open, candle.close));
        const bodyHeight = Math.max(1, bodyBottom - bodyTop);

        ctx.fillStyle = isGreen ? 'rgba(0, 255, 198, 0.7)' : 'rgba(255, 82, 82, 0.7)';
        ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
      });

      // Moving average line
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([]);
      ctx.beginPath();
      let maSum = 0;
      candleData.forEach((candle, i) => {
        maSum += candle.close;
        if (i >= 4) {
          const ma = maSum / 5;
          const x = 30 + i * gap + gap / 2;
          const y = mapPrice(ma);
          if (i === 4) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          maSum -= candleData[i - 4].close;
        }
      });
      ctx.stroke();

      // Animated scan line
      const scanX = 30 + ((offset * 2) % (width - 60));
      const gradient = ctx.createLinearGradient(scanX - 30, 0, scanX + 30, 0);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.15)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(scanX - 30, 0, 60, height);

      // Top bar info
      ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillText('XAUUSD', 12, 18);

      ctx.fillStyle = 'rgba(0, 255, 198, 0.8)';
      ctx.font = '11px Inter, sans-serif';
      const lastCandle = candleData[candleData.length - 1];
      ctx.fillText(`${lastCandle.close.toFixed(2)}`, 80, 18);

      const changePct = ((lastCandle.close - candleData[0].open) / candleData[0].open * 100);
      ctx.fillStyle = changePct >= 0 ? 'rgba(0, 255, 198, 0.8)' : 'rgba(255, 82, 82, 0.8)';
      ctx.fillText(`${changePct >= 0 ? '+' : ''}${changePct.toFixed(2)}%`, 150, 18);

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-64 sm:h-72 lg:h-80 rounded-xl"
      style={{ background: 'rgba(5, 8, 22, 0.8)' }}
    />
  );
}
