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
    console.log('Beta signup submitted:', data);
    // TODO: In real app, this would make an API call to submit the email to info@aside.actor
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
      <div className="fixed bottom-0 left-0 right-0 z-10">
        <Footer />
      </div>
    </div>
  );
}