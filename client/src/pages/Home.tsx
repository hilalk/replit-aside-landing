import { useState } from 'react';
import LottieHero from '@/components/LottieHero';
import BetaSignupButton from '@/components/BetaSignupButton';
import BetaSignupModal from '@/components/BetaSignupModal';
import Footer from '@/components/Footer';

export default function Home() {
  const [showSignupButton, setShowSignupButton] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAnimationComplete = () => {
    setShowSignupButton(true);
  };

  const handleAnimationReset = () => {
    setShowSignupButton(false);
  };

  const handleSignupClick = () => {
    setIsModalOpen(true);
  };

  const handleSignupSubmit = async (data: { name: string; email: string }) => {
    try {
      const response = await fetch('/api/beta-signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        console.log('Beta signup successful:', result.message);
        // Modal will show thank you screen and stay open until user closes it
      } else {
        console.error('Beta signup failed:', result.message);
        // TODO: Show error toast
      }
    } catch (error) {
      console.error('Beta signup error:', error);
      // TODO: Show error toast
    }
  };

  return (
    <div className="min-h-screen bg-[#1A2071] text-white overflow-hidden">
      {/* Full Screen Sticky Lottie */}
      <LottieHero 
        onAnimationComplete={handleAnimationComplete} 
        onAnimationReset={handleAnimationReset}
      />

      {/* Beta Signup Button */}
      <BetaSignupButton 
        isVisible={showSignupButton} 
        onClick={handleSignupClick} 
      />

      {/* Beta Signup Modal */}
      <BetaSignupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSignupSubmit}
      />

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-[60]">
        <Footer />
      </div>
    </div>
  );
}