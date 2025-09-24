import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ComingSoonDesktopSvg from '@assets/Coming-Soon-Desktop.svg';
import ComingSoonMobileSvg from '@assets/Coming-soon-marketing-mobile.svg';

interface BetaSignupButtonProps {
  isVisible: boolean;
  onClick: () => void;
}

export default function BetaSignupButton({ isVisible, onClick }: BetaSignupButtonProps) {
  if (!isVisible) {
    return null;
  }

  // Detect if mobile device
  const isMobile = () => {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  };

  // Choose appropriate SVG based on device
  const comingSoonImage = isMobile() ? ComingSoonMobileSvg : ComingSoonDesktopSvg;

  return (
    <motion.div
      className="fixed inset-0 z-50"
      style={{
        pointerEvents: 'none'
      }}
      initial={{ opacity: 0, y: '-100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 0.8
      }}
    >
      {/* Full bleed background SVG */}
      <img 
        src={comingSoonImage} 
        alt="Coming Soon" 
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          zIndex: 1
        }}
        data-testid="img-coming-soon"
      />
      
      {/* Content overlay */}
      <div className={`absolute inset-0 flex flex-col items-center ${isMobile() ? 'justify-center' : 'justify-center'}`} style={{ 
        zIndex: 2,
        paddingTop: isMobile() ? '100px' : '220px'
      }}>
        <div className={`text-center mb-8 px-6 ${isMobile() ? 'max-w-md' : 'max-w-2xl'}`} style={{ pointerEvents: 'auto' }}>
          <p 
            className="text-white text-lg leading-relaxed"
            style={{
              fontFamily: 'Avenir, sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: '28px',
              letterSpacing: '-0.43px',
              fontFeatureSettings: "'liga' off, 'clig' off"
            }}
            data-testid="text-beta-description"
          >
            Sign up today to join the Aside Beta. You'll get free, early access to all features, and help shape the app with your feedback before the official launch.
          </p>
        </div>
        
        <Button
          onClick={onClick}
          className="px-5 py-4 text-lg font-medium rounded-full bg-white text-[#1A2071] hover:scale-105 transform transition-transform duration-200 border-0 shadow-lg"
          style={{
            fontFamily: 'Avenir, sans-serif',
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: '22px',
            letterSpacing: '-0.43px',
            fontFeatureSettings: "'liga' off, 'clig' off",
            borderRadius: '100px',
            display: 'inline-flex',
            flexDirection: 'column' as const,
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'auto'
          }}
          data-testid="button-beta-signup"
        >
          Sign Up for Beta
        </Button>
      </div>
    </motion.div>
  );
}