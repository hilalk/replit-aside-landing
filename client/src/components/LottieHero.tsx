import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

interface LottieHeroProps {
  onAnimationComplete?: () => void;
  onAnimationReset?: () => void;
}

export default function LottieHero({ onAnimationComplete, onAnimationReset }: LottieHeroProps) {
  const lottieRef = useRef<any>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [animationCompleted, setAnimationCompleted] = useState(false);
  const [animationData, setAnimationData] = useState<any>(null);
  const [loadingAnimationData, setLoadingAnimationData] = useState<any>(null);
  const [showScrollArrow, setShowScrollArrow] = useState(false);
  const [autoPlayFinished, setAutoPlayFinished] = useState(false);
  
  // Mobile navigation states
  const [currentSection, setCurrentSection] = useState(0);
  const [showFloatingButton, setShowFloatingButton] = useState(false);

  // Detect if mobile device
  const isMobile = () => {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  };

  // Mobile navigation function
  const navigateToSection = (direction: 'next' | 'prev') => {
    if (!lottieRef.current || !lottieRef.current.animationItem) return;
    
    const frameRate = lottieRef.current.animationItem.frameRate || 30;
    const sections = [
      Math.round(8 * frameRate),      // Section 0: 8 seconds
      Math.round(10.15 * frameRate),  // Section 1: 10.15 seconds
      Math.round(13.50 * frameRate),  // Section 2: 13.50 seconds
      Math.round(15 * frameRate)      // Section 3: 15 seconds
    ];
    const minFrame = Math.round(3.39 * frameRate); // Can't go back beyond 3.39 seconds
    
    let newSection = currentSection;
    
    if (direction === 'next' && currentSection < sections.length - 1) {
      newSection = currentSection + 1;
    } else if (direction === 'prev' && currentSection > 0) {
      newSection = currentSection - 1;
    }
    
    if (newSection !== currentSection) {
      // Use current section's frame as start point, target section's frame as end point
      const startFrame = Math.max(minFrame, sections[currentSection]);
      const targetFrame = Math.max(minFrame, sections[newSection]);
      
      // Animate from current section to target section
      lottieRef.current.playSegments([Math.round(startFrame), Math.round(targetFrame)], true);
      setCurrentSection(newSection);
      
      // Show coming soon section at final section
      if (newSection === sections.length - 1 && !animationCompleted) {
        setAnimationCompleted(true);
        onAnimationComplete?.();
      } else if (newSection < sections.length - 1 && animationCompleted) {
        setAnimationCompleted(false);
        onAnimationReset?.();
      }
    }
  };

  // Load loading animation data
  useEffect(() => {
    fetch("/aside-loading-animation.json")
      .then((response) => response.json())
      .then((data) => setLoadingAnimationData(data))
      .catch((error) => console.error("Error loading loading animation:", error));
  }, []);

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

          // Stop at 8th second on mobile, 9th second on desktop
          const autoplayDuration = isMobile() ? 8000 : 9000;
          setTimeout(() => {
            if (lottieRef.current && lottieRef.current.animationItem) {
              lottieRef.current.animationItem.pause();
              setAutoPlayFinished(true);
              if (isMobile()) {
                setShowFloatingButton(true);
              } else {
                setShowScrollArrow(true);
              }
            }
          }, autoplayDuration);
        }
      }, 100); // Small delay to ensure Lottie is initialized

      return () => clearTimeout(timer);
    }
  }, [animationData]);

  useEffect(() => {
    if (!heroRef.current || isMobile()) return; // Skip scroll events for mobile

    const heroElement = heroRef.current;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault(); // Prevent actual scrolling

      const scrollDelta = e.deltaY;

      if (lottieRef.current && lottieRef.current.goToAndStop) {
        // Get current frame
        const currentFrame = lottieRef.current.animationItem?.currentFrame || 0;
        const totalFrames = lottieRef.current.animationItem?.totalFrames || 100;

        // Calculate scroll sensitivity (3 seconds worth of frames)
        const frameRate = lottieRef.current?.animationItem?.frameRate || 30;
        const scrollSensitivity = (frameRate * 3) / 100; // 3 seconds of animation per 100px scroll
        
        // Set minimum frame to 3.39-second mark (users can't scrub back before 3.39 seconds)
        const minFrame = autoPlayFinished ? Math.round(frameRate * 3.39) : 0; // Align with mobile boundary

        // Calculate new frame based on scroll direction
        const frameChange = scrollDelta * scrollSensitivity * 0.1; // Reduce sensitivity for wheel events
        let newFrame = Math.max(
          minFrame,
          Math.min(totalFrames - 1, currentFrame + frameChange),
        );

        lottieRef.current.goToAndStop(Math.round(newFrame), true);

        // Hide scroll arrow when user starts scrolling
        if (showScrollArrow) {
          setShowScrollArrow(false);
        }

        // Check if animation is complete (near the end)
        if (newFrame >= totalFrames - 5 && !animationCompleted) {
          setAnimationCompleted(true);
          onAnimationComplete?.();
        }
        // Reset completion state if user scrolls back to earlier frames
        else if (newFrame < totalFrames - 20 && animationCompleted) {
          setAnimationCompleted(false);
          onAnimationReset?.();
        }
      }
    };

    // Add event listeners to the hero element instead of window (desktop only)
    heroElement.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      heroElement.removeEventListener("wheel", handleWheel);
    };
  }, [animationCompleted, onAnimationComplete, onAnimationReset, showScrollArrow, autoPlayFinished]);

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
            rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
            className="absolute inset-0 w-full h-full object-cover md:object-contain"
            style={{
              width: '100%',
              height: '100%',
              minWidth: '100vw',
              minHeight: '100vh'
            }}
            data-testid="lottie-animation"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white">
            <div className="text-center">
              {loadingAnimationData ? (
                <Lottie
                  animationData={loadingAnimationData}
                  loop={true}
                  autoplay={true}
                  className="w-24 h-24 mx-auto mb-4"
                  data-testid="loading-animation"
                />
              ) : (
                <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              )}
              <p 
                style={{
                  fontFamily: 'Avenir, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: '18px',
                  letterSpacing: '-0.43px',
                  fontFeatureSettings: "'liga' off, 'clig' off"
                }}
              >
                Loading animation...
              </p>
            </div>
          </div>
        )}
      </div>
      
      {/* Desktop Scroll Arrow */}
      {showScrollArrow && !isMobile() && (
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
      
      {/* Mobile Floating Navigation Button - Hide when Coming Soon is shown */}
      {showFloatingButton && isMobile() && !animationCompleted && (
        <motion.button
          className="fixed bottom-20 right-6 w-12 h-12 rounded-full flex items-center justify-center z-[70] shadow-lg"
          style={{
            backgroundColor: '#CACEFF',
            color: '#1A2071'
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -6, 0]
          }}
          exit={{ opacity: 0, scale: 0.2 }}
          transition={{ 
            opacity: { duration: 0.05 },
            scale: { duration: 0.05 },
            y: { 
              duration: 0.5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }
          }}
          onClick={() => {
            const isAtEnd = currentSection === 3;
            navigateToSection(isAtEnd ? 'prev' : 'next');
          }}
          data-testid="button-mobile-navigation"
        >
          {currentSection === 3 ? (
            <ChevronUp className="w-6 h-6" strokeWidth={2} />
          ) : (
            <ChevronDown className="w-6 h-6" strokeWidth={2} />
          )}
        </motion.button>
      )}
    </motion.div>
  );
}
