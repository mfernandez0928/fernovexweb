import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";

export default function TradingDisclaimer() {
  return (
    <section className="relative py-16 lg:py-20">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-yellow-500/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-6 lg:p-8 border border-yellow-500/15"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-yellow-500" />
            </div>
            <h2 className="text-xl font-bold text-white">Trading Disclaimer</h2>
          </div>

          <div className="space-y-4 text-sm text-muted leading-relaxed">
            <p>
              Trading in the financial markets involves significant risk. There
              is no such thing as a 100% winning strategy, and past performance
              does not guarantee future results. Always trade responsibly and
              only invest what you can afford to lose.
            </p>
            <p>
              At <span className="text-white font-semibold">Fernovex</span>, we
              believe that trading success is built on skill, discipline, and
              risk control—not on promises of guaranteed returns. Our
              indicators, systems, and Expert Advisors are designed to provide
              an edge, but every trading decision remains the responsibility of
              the trader. There is no "holy grail" in the markets—only
              continuous improvement, patience, and consistent execution.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
