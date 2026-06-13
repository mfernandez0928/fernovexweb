import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Zap,
  Shield,
  BarChart3,
  Target,
  Smartphone,
  AlertTriangle,
  Cpu,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    label: "Precision Execution",
    desc: "Ultra-fast trade execution designed to capture small price movements with minimal slippage.",
  },
  {
    icon: Shield,
    label: "Intelligent Risk Management",
    desc: "Advanced risk controls including dynamic position sizing, trailing stops, and exposure limits.",
  },
  {
    icon: BarChart3,
    label: "Scalping Strategy",
    desc: "Specialized algorithms designed to identify and capitalize on short-term market inefficiencies.",
  },
  {
    icon: Smartphone,
    label: "MT5 Compatible",
    desc: "Built for MetaTrader 5, leveraging its advanced features for optimal performance.",
  },
  {
    icon: Clock,
    label: "Low Latency",
    desc: "Optimized code for minimal processing delay between signal generation and trade execution.",
  },
  {
    icon: Target,
    label: "Multi-Pair Support",
    desc: "Designed to operate across multiple currency pairs simultaneously for diversified scalping.",
  },
];

export default function ApexScalperPage() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-secondary/5 rounded-full blur-[180px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-primary/3 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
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

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-gradient-to-r from-secondary to-primary text-white mb-5">
            Under Development
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            <span className="text-white">Apex </span>
            <span className="gradient-text-blue">Scalper</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted max-w-3xl leading-relaxed mb-8">
            Advanced scalping EA focused on precision execution and intelligent
            risk management. Currently in development with an upcoming release.
          </p>
        </motion.div>

        {/* Development status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-6 lg:p-8 border border-secondary/20 mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <Cpu className="w-6 h-6 text-secondary" />
            <h2 className="text-xl font-bold text-white">Development Status</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                <div className="h-full w-3/5 bg-gradient-to-r from-secondary to-primary rounded-full animate-pulse" />
              </div>
              <span className="text-sm font-semibold text-primary">60%</span>
            </div>
            <p className="text-sm text-muted">
              Apex Scalper is actively in development. Core strategy logic is
              complete, with risk management modules and optimization currently
              in progress.
            </p>
          </div>
        </motion.div>

        {/* Planned features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            Planned Features
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                className="glass rounded-xl p-5 hover-glow transition-all duration-300 border border-white/5"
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

        {/* Coming soon CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl p-8 text-center neon-border mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-3">Coming Soon</h2>
          <p className="text-muted mb-6 max-w-md mx-auto">
            We're working hard to bring you Apex Scalper. Stay tuned for the
            release announcement.
          </p>
          <a
            href="https://traderwaves.com/?code=DED5BD46"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-white glass neon-border rounded-xl hover-glow transition-all duration-300"
          >
            Join Community for Updates
          </a>
        </motion.div>

        {/* Risk disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-xl p-4 border border-yellow-500/20"
        >
          <div className="flex items-start gap-3 mb-3">
            <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted leading-relaxed">
              A minimum capital of{" "}
              <span className="text-white font-semibold">$300</span> is
              recommended for optimal results. Trading involves significant risk
              of loss. Past performance does not guarantee future results. Apex
              Scalper is currently in development and has not yet been released.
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
      </div>
    </div>
  );
}
