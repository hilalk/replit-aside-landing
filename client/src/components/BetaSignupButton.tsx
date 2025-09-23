import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ComingSoonSvg from '@assets/Coming soon.svg';

interface BetaSignupButtonProps {
  isVisible: boolean;
  onClick: () => void;
}

export default function BetaSignupButton({ isVisible, onClick }: BetaSignupButtonProps) {
  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{
        pointerEvents: 'none'
      }}
      initial={{ y: 100, opacity: 0 }}
      animate={{ 
        y: isVisible ? 0 : 100, 
        opacity: isVisible ? 1 : 0 
      }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 30,
        duration: 0.6 
      }}
    >
      <div className="text-center mb-8 max-w-md px-6" style={{ pointerEvents: 'auto' }}>
        <img 
          src={ComingSoonSvg} 
          alt="Coming Soon" 
          className="mx-auto mb-6"
          style={{
            display: 'block',
            maxWidth: '100%',
            height: 'auto'
          }}
          data-testid="img-coming-soon"
        />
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
    </motion.div>
  );
}