import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import vtmarketLogo from "../assets/partners/vtmarket.png";
import puprimeLogo from "../assets/partners/puprime.png";
import dupoinLogo from "../assets/partners/dupoin.png";
import traderswaveLogo from "../assets/partners/traderswave.png";
import tradingviewLogo from "../assets/partners/tradingview.svg";

const partners = [
  {
    name: "TradingView",
    url: "https://www.tradingview.com/pricing/?share_your_love=mfernandez0928",
    color: "#131628",
    logo: tradingviewLogo,
  },
  {
    name: "VT Market",
    url: "https://vtm.pro/la-com/en/5Zo5ZTaX",
    color: "#00D4FF",
    logo: vtmarketLogo,
  },
  {
    name: "PU Prime",
    url: "https://www.puprime.com/",
    color: "#4F46E5",
    logo: puprimeLogo,
  },
  {
    name: "Dupoin",
    url: "https://dupoin.com/en",
    color: "#00FFC6",
    logo: dupoinLogo,
  },
  {
    name: "TradersWave",
    url: "https://traderwaves.com/?code=DED5BD46",
    color: "#00D4FF",
    logo: traderswaveLogo,
  },
];

export default function Partners() {
  return (
    <section id="partners" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-secondary/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass neon-border text-xs font-medium text-primary mb-4">
            Trusted Partners
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            <span className="text-white">Our </span>
            <span className="gradient-text">Partners</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            We partner with industry-leading brokers and platforms to provide
            the best trading experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {partners.map((partner, i) => (
            <motion.a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass rounded-2xl p-6 text-center hover-glow transition-all duration-500 neon-border block"
            >
              <div className="w-20 h-20 rounded-xl mx-auto mb-4 flex items-center justify-center bg-white p-3 transition-all duration-300 group-hover:scale-110">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-primary transition-colors">
                {partner.name}
              </h3>
              <div className="flex items-center justify-center gap-1 text-xs text-muted group-hover:text-primary transition-colors">
                <span>Visit</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
