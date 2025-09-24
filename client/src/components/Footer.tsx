import { motion } from 'framer-motion';
import { Link } from 'wouter';

export default function Footer() {
  const footerLinks = [
    { name: 'Privacy', href: '/privacy' },
    { name: 'Terms', href: '/terms' }
  ];

  return (
    <motion.footer 
      className="w-full py-4 px-4 bg-[#1A2071]/90 backdrop-blur-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="w-full relative flex flex-row justify-between items-center gap-2 md:gap-4">
          {/* Footer Links */}
          <nav className="flex justify-start gap-3 md:gap-6 flex-shrink-0">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white hover:text-white/80 transition-colors duration-200"
                style={{
                  fontFamily: 'Avenir, sans-serif',
                  fontSize: '12px',
                  fontWeight: 400,
                  lineHeight: '18px',
                  letterSpacing: '-0.43px',
                  fontFeatureSettings: "'liga' off, 'clig' off"
                }}
                data-testid={`link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Copyright - Absolutely Centered to Page */}
          <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:block">
            <p 
              className="text-white/80"
              style={{
                fontFamily: 'Avenir, sans-serif',
                fontSize: '12px',
                fontWeight: 400,
                lineHeight: '18px',
                letterSpacing: '-0.43px',
                fontFeatureSettings: "'liga' off, 'clig' off"
              }}
              data-testid="text-copyright"
            >
              Copyright © 2025 Aside Actor. All rights reserved.
            </p>
          </div>

          {/* Attribution */}
          <div className="text-right flex-shrink-0">
            <p 
              className="text-white/80"
              style={{
                fontFamily: 'Avenir, sans-serif',
                fontSize: '12px',
                fontWeight: 400,
                lineHeight: '18px',
                letterSpacing: '-0.43px',
                fontFeatureSettings: "'liga' off, 'clig' off"
              }}
            >
              Made with{' '}
              <span className="text-red-400">♥</span>
              {' '}by{' '}
              <a
                href="https://penguinsfrompluto.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/80 underline transition-colors duration-200"
                data-testid="link-penguins-from-pluto"
              >
                Penguins from Pluto
              </a>
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}