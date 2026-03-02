import { Phone, MapPin, Heart } from 'lucide-react';
import { SiFacebook, SiInstagram, SiLinkedin } from 'react-icons/si';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'salem-steamer');

  return (
    <footer id="contact" className="bg-navy">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Left: Logo & Tagline */}
          <div className="flex flex-col">
            <div className="mb-4">
              <span className="font-playfair text-2xl font-semibold text-white tracking-wide block">
                Salem Steamer
              </span>
              <span className="font-montserrat text-[10px] font-light text-silver tracking-[0.2em] uppercase mt-1 block">
                Property Restoration
              </span>
            </div>
            <div className="h-px w-12 bg-silver/30 mb-4" />
            <p className="font-montserrat text-sm text-white/60 leading-relaxed">
              Protecting Your Legacy since 2003.
            </p>
            <p className="font-montserrat text-xs text-white/40 mt-3 leading-relaxed">
              IICRC Certified · Fully Licensed · Fully Insured
            </p>
          </div>

          {/* Center: Contact Info */}
          <div className="flex flex-col">
            <h4 className="font-playfair text-lg font-medium text-white mb-6">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-silver mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="font-montserrat text-sm text-white/70 leading-relaxed">
                    Serving McLean, Potomac,<br />
                    Georgetown & Greater D.C.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-silver flex-shrink-0" strokeWidth={1.5} />
                <a
                  href="tel:5713443837"
                  className="font-montserrat text-sm text-white/70 hover:text-white transition-colors tracking-wide"
                >
                  571-344-3837
                </a>
              </div>
            </div>
          </div>

          {/* Right: Social Links */}
          <div className="flex flex-col">
            <h4 className="font-playfair text-lg font-medium text-white mb-6">
              Follow
            </h4>
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center border border-white/15 hover:border-silver/50 text-white/50 hover:text-white transition-all duration-200"
              >
                <SiFacebook size={14} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center border border-white/15 hover:border-silver/50 text-white/50 hover:text-white transition-all duration-200"
              >
                <SiInstagram size={14} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 flex items-center justify-center border border-white/15 hover:border-silver/50 text-white/50 hover:text-white transition-all duration-200"
              >
                <SiLinkedin size={14} />
              </a>
            </div>
            <p className="font-montserrat text-xs text-white/35 mt-6 leading-relaxed">
              Licensed in Virginia, Maryland<br />& Washington D.C.
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Response Banner */}
      <div className="border-t border-white/10 bg-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-montserrat text-xs font-semibold text-white tracking-[0.2em] uppercase text-center md:text-left">
            24/7 Emergency Response Available. — Call{' '}
            <a href="tel:5713443837" className="text-silver hover:text-white transition-colors">
              571-344-3837
            </a>
          </p>
          <p className="font-montserrat text-[10px] text-white/35 text-center md:text-right">
            © {year} Salem Steamer. All rights reserved.
          </p>
        </div>
      </div>

      {/* Attribution */}
      <div className="border-t border-white/5 bg-navy-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex justify-center">
          <p className="font-montserrat text-[10px] text-white/25 flex items-center gap-1.5">
            Built with{' '}
            <Heart size={10} className="text-silver/50 fill-silver/30" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-silver/50 hover:text-silver transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
