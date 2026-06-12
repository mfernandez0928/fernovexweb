import { motion } from "framer-motion";
import { Code2, Cpu, GraduationCap, Zap } from "lucide-react";

const focusAreas = [
  {
    icon: Cpu,
    label: "Trading Automation",
    desc: "Building intelligent automated trading systems",
  },
  {
    icon: Code2,
    label: "EA Development",
    desc: "Crafting Expert Advisors for MetaTrader 5",
  },
  {
    icon: Zap,
    label: "Trading Technology",
    desc: "Pushing the boundaries of trading tech",
  },
  {
    icon: GraduationCap,
    label: "Trading Education",
    desc: "Empowering traders with knowledge",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass neon-border text-xs font-medium text-primary mb-6">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              <span className="gradient-text">FERNOVEX</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Founded by{" "}
              <span className="text-white font-semibold">MarkDev</span>,
              Fernovex is dedicated to building the next generation of trading
              automation tools. We combine deep market expertise with
              cutting-edge technology to deliver professional-grade Expert
              Advisors.
            </p>
            <p className="text-muted text-base leading-relaxed">
              Our mission is to empower traders with reliable, transparent, and
              effective automated trading solutions that work around the clock
              so you don't have to.
            </p>
          </motion.div>

          {/* Right - Focus areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {focusAreas.map((area, i) => (
              <motion.div
                key={area.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass rounded-xl p-5 hover-glow transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <area.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">
                  {area.label}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  {area.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
