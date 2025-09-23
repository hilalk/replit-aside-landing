import { useState } from 'react';
import BetaSignupModal from '../BetaSignupModal';

export default function BetaSignupModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (data: { name: string; email: string }) => {
    console.log('Beta signup submitted:', data);
    // TODO: In real app, this would make an API call to submit the email
  };

  return (
    <div className="min-h-screen flex items-center justify-center text-white">
      <div className="text-center">
        <h2 className="text-2xl mb-4">Beta Signup Modal Demo</h2>
        <button 
          onClick={() => setIsOpen(true)}
          className="px-6 py-3 bg-white text-[#1A2071] rounded font-medium"
        >
          Open Beta Signup Modal
        </button>
      </div>
      
      <BetaSignupModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}