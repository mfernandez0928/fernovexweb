import { motion } from "framer-motion";
import { Send, MessageCircle } from "lucide-react";

const contactLinks = [
  {
    name: "Telegram",
    href: "#",
    color: "#0088CC",
    icon: Send,
  },
  {
    name: "Discord",
    href: "#",
    color: "#5865F2",
    icon: MessageCircle,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61573408442390",
    color: "#1877F2",
    icon: MessageCircle,
  },
  {
    name: "Email",
    href: "mailto:mrfernandezdev@gmail.com?subject=Fernovex%20Support%20Request&body=Hello%20Fernovex%20Team,%0A%0AI%20would%20like%20to%20ask%20about...",
    color: "#00D4FF",
    icon: Send,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass neon-border text-xs font-medium text-primary mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            <span className="text-white">Contact </span>
            <span className="gradient-text">Us</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Have questions about our products or need support? Reach out through
            any of our channels.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-3xl mx-auto">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover-glow transition-all duration-500 group neon-border"
            >
              <div
                className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${link.color}15`,
                  border: `1px solid ${link.color}30`,
                }}
              >
                <link.icon className="w-5 h-5" style={{ color: link.color }} />
              </div>
              <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors">
                {link.name}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
