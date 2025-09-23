import { useState } from 'react';
import BetaSignupButton from '../BetaSignupButton';

export default function BetaSignupButtonExample() {
  const [isVisible, setIsVisible] = useState(true);

  const handleClick = () => {
    console.log('Beta signup button clicked!');
    setIsVisible(false);
    setTimeout(() => setIsVisible(true), 2000); // Show again after 2 seconds for demo
  };

  return (
    <div className="min-h-screen relative">
      <div className="flex items-center justify-center h-screen text-white">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Beta Signup Button Demo</h2>
          <p className="mb-4">The button appears at the bottom of the screen</p>
          <button 
            onClick={() => setIsVisible(!isVisible)}
            className="px-4 py-2 bg-white text-[#1A2071] rounded"
          >
            Toggle Button Visibility
          </button>
        </div>
      </div>
      <BetaSignupButton isVisible={isVisible} onClick={handleClick} />
    </div>
  );
}