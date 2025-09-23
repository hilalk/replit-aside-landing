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

  const handleSignupClick = () => {
    setIsModalOpen(true);
  };

  const handleSignupSubmit = async (data: { name: string; email: string }) => {
    console.log('Beta signup submitted:', data);
    // TODO: In real app, this would make an API call to submit the email to info@aside.actor
  };

  return (
    <div className="min-h-screen bg-[#1A2071] text-white">
      {/* Hero Section with Lottie */}
      <section className="relative">
        <LottieHero onAnimationComplete={handleAnimationComplete} />
      </section>

      {/* Spacer for scroll testing */}
      <section className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{ fontFamily: 'Avenir, sans-serif' }}
          >
            Welcome to Aside
          </h1>
          <p 
            className="text-xl md:text-2xl text-white/80"
            style={{
              fontFamily: 'Avenir, sans-serif',
              fontSize: '14px',
              fontWeight: 400,
              lineHeight: '22px',
              letterSpacing: '-0.43px',
              fontFeatureSettings: "'liga' off, 'clig' off"
            }}
          >
            Experience the future of productivity
          </p>
        </div>
      </section>

      {/* Another spacer section */}
      <section className="h-screen flex items-center justify-center">
        <div className="text-center max-w-2xl px-4">
          <h2 
            className="text-3xl md:text-4xl font-semibold mb-4"
            style={{ fontFamily: 'Avenir, sans-serif' }}
          >
            Join the Beta
          </h2>
          <p 
            className="text-lg text-white/80"
            style={{
              fontFamily: 'Avenir, sans-serif',
              fontSize: '14px',
              fontWeight: 400,
              lineHeight: '22px',
              letterSpacing: '-0.43px',
              fontFeatureSettings: "'liga' off, 'clig' off"
            }}
          >
            Be among the first to experience our revolutionary platform. 
            Sign up for early access and shape the future with us.
          </p>
        </div>
      </section>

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
      <Footer />
    </div>
  );
}