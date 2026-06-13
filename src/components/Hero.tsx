import { motion } from 'framer-motion';
import { ArrowRight, Users, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import TradingChart from './TradingChart';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/8 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/8 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass neon-border text-xs font-medium text-primary mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Automated Trading Technology
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6">
              <span className="text-white">Trade Smarter.</span>
              <br />
              <span className="gradient-text">Automate Better.</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted max-w-xl mb-10 leading-relaxed">
              Professional automated trading solutions built for modern traders.
              Harness the power of algorithmic trading with our cutting-edge Expert Advisors.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/#products"
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-bg bg-gradient-to-r from-primary to-accent rounded-xl hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
              >
                Explore Products
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="https://traderwaves.com/?code=DED5BD46"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white glass neon-border rounded-xl hover-glow transition-all duration-300"
              >
                <Users className="w-4 h-4" />
                Join Community
              </a>
            </div>

            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/5">
              <div>
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-xs text-muted mt-0.5">Auto Trading</div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-white">MT5</div>
                <div className="text-xs text-muted mt-0.5">Compatible</div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-white">30-Day</div>
                <div className="text-xs text-muted mt-0.5">Free Trial</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Chart Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative glass rounded-2xl p-4 neon-border">
              <TradingChart />
            </div>

            {/* Floating stats cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 neon-border"
            >
              <div className="text-[10px] text-muted mb-0.5">Current Position</div>
              <div className="text-sm font-bold text-accent">XAUUSD BUY</div>
              <div className="text-xs text-accent/80">+2.34%</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 glow-accent border border-accent/20"
            >
              <div className="text-[10px] text-muted mb-0.5">EA Status</div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-bold text-accent">Running</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
                {/* Disclaimer */}
<div className="mt-8 flex justify-center">
  <div className="glass rounded-xl px-5 py-4 border border-yellow-500/20 max-w-2xl">
    <div className="flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />

      <div>
        <p className="text-xs text-yellow-500 font-semibold mb-1">
          DISCLAIMER
        </p>

              <div className="w-full">
                <p className="text-xs text-muted leading-relaxed text-left">
                  1. Results may vary due to broker conditions (spread, slippage, execution, liquidity).
                </p>

                <p className="text-xs text-muted leading-relaxed text-left mt-2">
                  2. Windows only; not compatible with Mac — purchase via desktop/laptop.
                </p>
              </div>
      </div>
    </div>
  </div>
</div>
      </div>
    </section>
  );
}
