import { motion } from 'framer-motion';
import { Link } from 'wouter';

export default function Footer() {
  const footerLinks = [
    { name: 'Refunds', href: '/refunds' },
    { name: 'Privacy', href: '/privacy' },
    { name: 'Terms', href: '/terms' },
    { name: 'Support', href: '/support' }
  ];

  return (
    <motion.footer 
      className="w-full py-4 px-4 bg-[#1A2071]/90 backdrop-blur-sm border-t border-white/20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Footer Links */}
          <nav className="flex flex-wrap justify-center md:justify-start gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white hover:text-white/80 transition-colors duration-200"
                style={{
                  fontFamily: 'Avenir, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: '22px',
                  letterSpacing: '-0.43px',
                  fontFeatureSettings: "'liga' off, 'clig' off"
                }}
                data-testid={`link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Attribution */}
          <div className="text-center md:text-right">
            <p 
              className="text-white/80"
              style={{
                fontFamily: 'Avenir, sans-serif',
                fontSize: '14px',
                fontWeight: 400,
                lineHeight: '22px',
                letterSpacing: '-0.43px',
                fontFeatureSettings: "'liga' off, 'clig' off"
              }}
            >
              made with{' '}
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