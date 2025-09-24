import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface BetaSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; agreeToTerms: boolean; termsAgreedAt: string }) => void;
}

interface FormData {
  name: string;
  email: string;
  agreeToTerms: boolean;
}

export default function BetaSignupModal({ isOpen, onClose, onSubmit }: BetaSignupModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  
  const { register, handleSubmit, reset, formState: { errors, isValid } } = useForm<FormData>({
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: ''
    }
  });

  const canSubmit = isValid && agreeToTerms && !isSubmitting;

  const handleFormSubmit = async (data: FormData) => {
    if (!agreeToTerms) {
      return; // Don't submit if terms not agreed
    }
    
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      await onSubmit({
        name: data.name,
        email: data.email,
        agreeToTerms: true,
        termsAgreedAt: new Date().toISOString()
      });
      // Only show success if API call succeeded
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Signup failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setIsSubmitting(false);
    setSubmitError(null);
    setAgreeToTerms(false);
    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-testid="modal-backdrop"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              className="rounded-lg p-8 w-full max-w-md shadow-2xl relative"
              style={{ backgroundColor: '#CACEFF' }}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              data-testid="beta-signup-modal"
            >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-[#1A2071] hover:text-[#1A2071]/80"
              data-testid="button-close-modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSubmitted ? (
              <>
                <div className="mb-6 text-center">
                  <h2 className="text-2xl font-semibold text-[#1A2071] mb-2" style={{ fontFamily: 'Avenir, sans-serif' }}>
                    Join Aside Beta
                  </h2>
                  <p className="text-[#1A2071]" style={{ fontFamily: 'Avenir, sans-serif' }}>
                    Be the first to experience Aside
                  </p>
                </div>

                <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-[#1A2071]" style={{ fontFamily: 'Avenir, sans-serif' }}>
                      Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      className="mt-1 bg-transparent border-[#1A2071] focus:border-[#1A2071] focus:ring-[#1A2071] placeholder:text-[#1A2071] text-[#1A2071]"
                      style={{ fontFamily: 'Avenir, sans-serif' }}
                      data-testid="input-name"
                      {...register('name', { required: 'Name is required' })}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1" data-testid="error-name">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-[#1A2071]" style={{ fontFamily: 'Avenir, sans-serif' }}>
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      className="mt-1 bg-transparent border-[#1A2071] focus:border-[#1A2071] focus:ring-[#1A2071] placeholder:text-[#1A2071] text-[#1A2071]"
                      style={{ fontFamily: 'Avenir, sans-serif' }}
                      data-testid="input-email"
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1" data-testid="error-email">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="agreeToTerms"
                      checked={agreeToTerms}
                      onCheckedChange={(checked) => setAgreeToTerms(checked === true)}
                      className="mt-1 border-[#1A2071] data-[state=checked]:bg-[#1A2071] data-[state=checked]:border-[#1A2071]"
                      data-testid="checkbox-terms"
                    />
                    <Label htmlFor="agreeToTerms" className="text-sm text-[#1A2071] leading-5" style={{ fontFamily: 'Avenir, sans-serif' }}>
                      I agree to{' '}
                      <a 
                        href="/terms" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="underline hover:text-[#1A2071]/80"
                        data-testid="link-terms"
                      >
                        terms
                      </a>
                    </Label>
                  </div>
                  {!agreeToTerms && isValid && (
                    <p className="text-red-500 text-sm" data-testid="error-terms">
                      You must agree to the terms
                    </p>
                  )}

                  {submitError && (
                    <div className="text-red-500 text-sm text-center" data-testid="error-submit">
                      {submitError}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={!canSubmit}
                    className="w-full bg-[#1A2071] text-white hover:bg-[#1A2071]/90 disabled:opacity-50"
                    style={{
                      fontFamily: 'Avenir, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '22px',
                      letterSpacing: '-0.43px',
                      fontFeatureSettings: "'liga' off, 'clig' off"
                    }}
                    data-testid="button-submit-form"
                  >
                    {isSubmitting ? 'Joining...' : 'Join Beta'}
                  </Button>
                </form>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="text-[#1DC2EA] mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#1A2071] mb-2" style={{ fontFamily: 'Avenir, sans-serif' }}>
                  Thank you!
                </h3>
                <p className="text-[#1A2071] mb-2" style={{ fontFamily: 'Avenir, sans-serif' }}>
                  You will receive an email about beta access shortly.
                </p>
                <p className="text-sm text-[#1A2071]" style={{ fontFamily: 'Avenir, sans-serif' }}>
                  If you don't receive it, contact{' '}
                  <a href="mailto:info@aside.actor" className="text-[#1A2071] underline">
                    info@aside.actor
                  </a>
                </p>
              </div>
            )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}