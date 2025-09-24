import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface LottieHeroProps {
  onAnimationComplete?: () => void;
  onAnimationReset?: () => void;
}

export default function LottieHero({ onAnimationComplete, onAnimationReset }: LottieHeroProps) {
  const lottieRef = useRef<any>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const accumulatedDelta = useRef(0);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const [animationCompleted, setAnimationCompleted] = useState(false);
  const [animationData, setAnimationData] = useState<any>(null);
  const [showScrollArrow, setShowScrollArrow] = useState(false);
  const [autoPlayFinished, setAutoPlayFinished] = useState(false);

  // Detect if mobile device
  const isMobile = () => {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  };

  // Load animation data - mobile or desktop version
  useEffect(() => {
    const animationFile = isMobile() ? "/lottie-animation-mobile.json" : "/lottie-animation.json";
    
    fetch(animationFile)
      .then((response) => response.json())
      .then((data) => setAnimationData(data))
      .catch((error) => console.error("Error loading animation:", error));
  }, []);

  // Auto-play to 9th second when animation is ready
  useEffect(() => {
    if (animationData && lottieRef.current) {
      // Wait a bit for the Lottie to fully initialize
      const timer = setTimeout(() => {
        if (lottieRef.current && lottieRef.current.animationItem) {
          const animationItem = lottieRef.current.animationItem;

          // Start auto-playing from beginning
          animationItem.goToAndPlay(0);

          // Stop at 9th second (9000ms)
          setTimeout(() => {
            if (lottieRef.current && lottieRef.current.animationItem) {
              lottieRef.current.animationItem.pause();
              setAutoPlayFinished(true);
              setShowScrollArrow(true);
            }
          }, 9000);
        }
      }, 100); // Small delay to ensure Lottie is initialized

      return () => clearTimeout(timer);
    }
  }, [animationData]);

  // Snap to step boundary function
  const snapToStep = (step: number) => {
    if (!lottieRef.current?.animationItem) return;
    
    const animationItem = lottieRef.current.animationItem;
    const frameRate = animationItem.frameRate || 30;
    const totalFrames = animationItem.totalFrames || 100;
    const framesPerStep = Math.round(frameRate * 3); // 3 seconds per step
    const maxSteps = Math.floor((totalFrames - 1) / framesPerStep);
    
    // Clamp step to valid range
    const clampedStep = Math.max(0, Math.min(maxSteps, step));
    const targetFrame = clampedStep * framesPerStep;
    
    lottieRef.current.goToAndStop(targetFrame, true);
    setCurrentStep(clampedStep);
    
    // Check completion logic
    if (clampedStep === maxSteps && !animationCompleted) {
      setAnimationCompleted(true);
      onAnimationComplete?.();
    } else if (clampedStep < maxSteps && animationCompleted) {
      setAnimationCompleted(false);
      onAnimationReset?.();
    }
  };

  useEffect(() => {
    if (!heroRef.current) return;

    const heroElement = heroRef.current;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      // Hide scroll arrow on first interaction
      if (showScrollArrow) {
        setShowScrollArrow(false);
      }
      
      // Accumulate scroll delta
      accumulatedDelta.current += e.deltaY;
      
      // Clear existing timer
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      
      // Set new timer to process accumulated scroll
      debounceTimer.current = setTimeout(() => {
        const threshold = 60; // pixels per step
        const stepChange = Math.round(accumulatedDelta.current / threshold);
        const maxStepJump = 2; // Prevent huge jumps
        const clampedStepChange = Math.max(-maxStepJump, Math.min(maxStepJump, stepChange));
        
        if (clampedStepChange !== 0) {
          snapToStep(currentStep + clampedStepChange);
        }
        
        // Reset accumulator
        accumulatedDelta.current = 0;
      }, 150); // 150ms debounce
    };

    // Touch handling for mobile
    let touchStartY = 0;
    let touchAccumulated = 0;
    
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      touchAccumulated = 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const touchY = e.touches[0].clientY;
      touchAccumulated += (touchStartY - touchY);
      touchStartY = touchY;
    };
    
    const handleTouchEnd = () => {
      // Hide scroll arrow on first interaction
      if (showScrollArrow) {
        setShowScrollArrow(false);
      }
      
      // Process accumulated touch distance
      const threshold = 80; // pixels per step for touch
      const stepChange = Math.round(touchAccumulated / threshold);
      const maxStepJump = 2;
      const clampedStepChange = Math.max(-maxStepJump, Math.min(maxStepJump, stepChange));
      
      if (clampedStepChange !== 0) {
        snapToStep(currentStep + clampedStepChange);
      }
      
      touchAccumulated = 0;
    };

    heroElement.addEventListener("wheel", handleWheel, { passive: false });
    heroElement.addEventListener("touchstart", handleTouchStart, { passive: true });
    heroElement.addEventListener("touchmove", handleTouchMove, { passive: false });
    heroElement.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      heroElement.removeEventListener("wheel", handleWheel);
      heroElement.removeEventListener("touchstart", handleTouchStart);
      heroElement.removeEventListener("touchmove", handleTouchMove);
      heroElement.removeEventListener("touchend", handleTouchEnd);
      
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [currentStep, animationCompleted, onAnimationComplete, onAnimationReset, showScrollArrow]);

  return (
    <motion.div
      ref={heroRef}
      className="fixed inset-0 flex justify-center items-center w-full h-full z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full h-full">
        {animationData ? (
          <Lottie
            lottieRef={lottieRef}
            animationData={animationData}
            loop={false}
            autoplay={false}
            className="w-full h-full object-cover"
            data-testid="lottie-animation"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p>Loading animation...</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Bouncy Scroll Arrow */}
      {showScrollArrow && (
        <motion.div
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: 1, 
            y: [0, -10, 0],
          }}
          exit={{ opacity: 0, y: 10 }}
          transition={{
            opacity: { duration: 0.5 },
            y: {
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }
          }}
        >
          <div className="flex flex-col items-center text-white">
            <p 
              className="text-sm mb-2 text-center"
              style={{
                fontFamily: 'Avenir, sans-serif',
                fontSize: '14px',
                fontWeight: 400,
                lineHeight: '18px',
                letterSpacing: '-0.43px',
                fontFeatureSettings: "'liga' off, 'clig' off"
              }}
            >
              Scroll to explore
            </p>
            <ChevronDown 
              className="w-6 h-6 text-white" 
              strokeWidth={2}
            />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
