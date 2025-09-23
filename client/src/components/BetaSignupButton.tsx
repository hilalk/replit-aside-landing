import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface BetaSignupButtonProps {
  isVisible: boolean;
  onClick: () => void;
}

export default function BetaSignupButton({ isVisible, onClick }: BetaSignupButtonProps) {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50"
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
      <Button
        onClick={onClick}
        className="px-8 py-6 text-lg font-medium rounded-full bg-white text-[#1A2071] hover:scale-105 transform transition-transform duration-200 border-0 shadow-lg"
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
          alignItems: 'center'
        }}
        data-testid="button-beta-signup"
      >
        Sign up for beta
      </Button>
    </motion.div>
  );
}