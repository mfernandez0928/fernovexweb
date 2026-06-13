import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Star,
  ArrowRight,
  Clock,
  Shield,
  Zap,
  Target,
  BarChart3,
  Smartphone,
} from "lucide-react";

const products = [
  {
    id: "apex-karat",
    name: "Apex Karat",
    badge: "Best Selling EA",
    badgeColor: "from-primary to-accent",
    description:
      "Fully automated Gold (XAUUSD) trading EA for MetaTrader 5 using breakout logic, dynamic SL/TP and account protection.",
    features: [
      { icon: Target, label: "XAUUSD" },
      { icon: Shield, label: "Dynamic SL/TP" },
      { icon: BarChart3, label: "Breakout Strategy" },
      { icon: Clock, label: "One Trade Per Day" },
      { icon: Smartphone, label: "MT5 Compatible" },
      { icon: Star, label: "30-Day Free Trial" },
    ],
    primaryBtn: "Buy Full Version",
    secondaryBtn: "30-Day Free Demo",
    demoLink:
      "https://drive.google.com/file/d/1ENq3RHNuFVn4I8mJjbmCX5SaKKHwTXjg/view?usp=drive_link",
    available: true,
  },

  {
    id: "apex-scalper",
    name: "Apex Scalper",
    badge: "New Release",
    badgeColor: "from-primary to-accent",
    description:
      "Advanced scalping EA focused on precision execution and intelligent risk management.",
    features: [
      { icon: Zap, label: "Precision Execution" },
      { icon: Shield, label: "Risk Management" },
      { icon: BarChart3, label: "Scalping Strategy" },
      { icon: Smartphone, label: "MT5 Compatible" },
      { icon: Clock, label: "Low Latency" },
      { icon: Target, label: "Multi-Pair" },
    ],
    primaryBtn: "Under Construction",
    secondaryBtn: "30-Day Free Demo",
    demoLink:
      "https://drive.google.com/file/d/1EILevUR0qoDIUcMIRms0DZpHG0Bo239H/view?usp=sharing",
    available: true,
  },
];

export default function Products() {
  return (
    <section id="products" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass neon-border text-xs font-medium text-primary mb-4">
            <Zap className="w-3 h-3" />
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            <span className="text-white">Trading </span>
            <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Professionally crafted Expert Advisors designed to automate your
            trading with precision and reliability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group"
            >
              <div
                className={`relative glass rounded-2xl p-6 lg:p-8 hover-glow transition-all duration-500 h-full flex flex-col ${
                  product.available
                    ? "neon-border"
                    : "border border-white/5 opacity-80"
                }`}
              >
                {/* Badge */}
                <div
                  className={`inline-flex self-start items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-gradient-to-r ${product.badgeColor} text-bg mb-5`}
                >
                  {product.badge}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {product.name}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
                  {product.description}
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {product.features.map((feature) => (
                    <div
                      key={feature.label}
                      className="flex items-center gap-2.5 text-sm"
                    >
                      <feature.icon className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-white/80">{feature.label}</span>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                {product.available ? (
                  <div className="flex gap-3">
                    <Link
                      to={`/buy/${product.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-bg bg-gradient-to-r from-primary to-accent rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                    >
                      {product.primaryBtn}
                    </Link>

                    <a
                      href={product.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white glass neon-border rounded-xl hover-glow transition-all duration-300"
                    >
                      {product.secondaryBtn}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                ) : (
                  <button
                    disabled
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-muted glass border border-white/5 rounded-xl cursor-not-allowed"
                  >
                    <Clock className="w-4 h-4" />
                    {product.primaryBtn}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
