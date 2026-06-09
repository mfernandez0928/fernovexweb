import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 grid-pattern" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-primary" />
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-wider text-white">FERNOVEX</span>
                <span className="text-[9px] font-medium tracking-[0.25em] text-primary/70">MARKDEV</span>
              </div>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Professional automated trading solutions built for modern traders.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Products', href: '/#products' },
                { label: 'Partners', href: '/#partners' },
                { label: 'About', href: '/#about' },
                { label: 'Contact', href: '/#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    onClick={() => {
                      const id = link.href.replace('/#', '');
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm text-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/products/apex-karat" className="text-sm text-muted hover:text-primary transition-colors">
                  Apex Karat
                </Link>
              </li>
              <li>
                <Link to="/products/apex-scalper" className="text-sm text-muted hover:text-primary transition-colors">
                  Apex Scalper
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted/60 text-center">
              Trading involves risk. Past performance does not guarantee future results.
            </p>
            <p className="text-xs text-muted/40">
              &copy; {new Date().getFullYear()} Fernovex Trading. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
