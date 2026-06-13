import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  Target,
  Shield,
  BarChart3,
  Clock,
  Smartphone,
  CheckCircle2,
  Zap,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

const features = [
  {
    icon: Target,
    label: "XAUUSD Focus",
    desc: "Specialized for Gold trading with deep market understanding and optimized parameters.",
  },
  {
    icon: Shield,
    label: "Dynamic SL/TP",
    desc: "Adaptive stop-loss and take-profit levels that adjust to market conditions in real time.",
  },
  {
    icon: BarChart3,
    label: "Breakout Strategy",
    desc: "Identifies high-probability breakout opportunities using advanced price action analysis.",
  },
  {
    icon: Clock,
    label: "One Trade Per Day",
    desc: "Selective approach: one quality trade per day to minimize risk and maximize opportunity.",
  },
  {
    icon: Smartphone,
    label: "MT5 Compatible",
    desc: "Fully compatible with MetaTrader 5 for seamless integration with your trading setup.",
  },
  {
    icon: Star,
    label: "30-Day Free Trial",
    desc: "Try before you buy with a full-featured 30-day demo version at no cost.",
  },
];

export default function ApexKaratPage() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/3 rounded-full blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-accent/3 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* Back link */}
        <Link
          to="/"
          onClick={() =>
            document
              .getElementById("products")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-gradient-to-r from-primary to-accent text-bg mb-5">
            Best Selling EA
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            <span className="text-white">Apex </span>
            <span className="gradient-text">Karat</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted max-w-3xl leading-relaxed mb-8">
            Fully automated Gold (XAUUSD) trading EA for MetaTrader 5 using
            breakout logic, dynamic SL/TP and account protection. Built for
            traders who demand reliability and precision.
          </p>
        </motion.div>

        {/* Key highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: "Instrument", value: "XAUUSD" },
            { label: "Platform", value: "MT5" },
            { label: "Strategy", value: "Breakout" },
            { label: "Min. Capital", value: "$300" },
          ].map((item) => (
            <div
              key={item.label}
              className="glass rounded-xl p-4 text-center neon-border"
            >
              <div className="text-xs text-muted mb-1">{item.label}</div>
              <div className="text-lg font-bold text-white">{item.value}</div>
            </div>
          ))}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            Features
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                className="glass rounded-xl p-5 hover-glow transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">
                      {feature.label}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass rounded-2xl p-6 lg:p-8 neon-border mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-accent" />
            How It Works
          </h2>
          <div className="space-y-4">
            {[
              {
                step: "01",
                title: "Market Analysis",
                desc: "The EA continuously monitors Gold price action, identifying breakout zones and key support/resistance levels.",
              },
              {
                step: "02",
                title: "Signal Generation",
                desc: "When a valid breakout is detected with confirming conditions, a trade signal is generated with dynamic SL/TP levels.",
              },
              {
                step: "03",
                title: "Trade Execution",
                desc: "One trade per day is executed with precise entry, protective stop-loss, and optimized take-profit placement.",
              },
              {
                step: "04",
                title: "Account Protection",
                desc: "Built-in risk management ensures capital preservation through dynamic lot sizing and drawdown limits.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-accent">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Risk disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-xl p-4 border border-yellow-500/20 mb-10"
        >
          <div className="flex items-start gap-3 mb-3">
            <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted leading-relaxed">
              A minimum capital of{" "}
              <span className="text-white font-semibold">$300</span> is
              recommended for optimal results. Trading involves significant risk
              of loss. Past performance does not guarantee future results. Apex
              Karat is a trading tool and does not guarantee profits. Use on
              demo accounts first to evaluate performance before risking real
              capital.
            </p>
          </div>
          <div className="ml-8 space-y-1">
            <p className="text-xs text-yellow-500/80 font-semibold">
              1. Results may vary due to broker conditions (spread, slippage,
              execution, liquidity).
            </p>
            <p className="text-xs text-yellow-500/80 font-semibold">
              2. Windows only; not compatible with Mac — purchase via
              desktop/laptop.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            to="/buy/apex-karat"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-bg bg-gradient-to-r from-primary to-accent rounded-xl hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
          >
            <CheckCircle2 className="w-5 h-5" />
            Buy Full Version
          </Link>
          <a
            href="YOUR_GOOGLE_DRIVE_LINK"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white glass neon-border rounded-xl hover-glow transition-all duration-300"
          >
            Try Demo (30 Days Free)
          </a>
        </motion.div>
      </div>
    </div>
  );
}
