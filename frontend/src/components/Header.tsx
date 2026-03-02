import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Discretion', href: '#discretion' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy shadow-luxury-lg backdrop-blur-sm'
          : 'bg-navy/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            className="flex flex-col leading-none group"
          >
            <span className="font-playfair text-xl font-semibold text-white tracking-wide group-hover:text-silver-light transition-colors">
              Salem Steamer
            </span>
            <span className="font-montserrat text-[10px] font-light text-silver tracking-[0.2em] uppercase mt-0.5">
              Property Restoration
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="font-montserrat text-sm font-medium text-white/80 hover:text-white tracking-wide transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-silver after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Emergency CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="tel:5713443837"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-silver/50 text-white font-montserrat text-sm font-semibold px-5 py-2.5 transition-all duration-200 tracking-wide"
            >
              <Phone size={14} className="text-silver" />
              Emergency: 571-344-3837
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy border-t border-white/10">
          <nav className="flex flex-col px-6 py-4 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="font-montserrat text-sm font-medium text-white/80 hover:text-white py-3 border-b border-white/5 tracking-wide transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:5713443837"
              className="flex items-center gap-2 mt-4 bg-white/10 border border-white/20 text-white font-montserrat text-sm font-semibold px-4 py-3 text-center justify-center tracking-wide"
            >
              <Phone size={14} className="text-silver" />
              Emergency: 571-344-3837
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
