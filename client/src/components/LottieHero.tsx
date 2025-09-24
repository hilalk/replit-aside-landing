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
  const [lastScrollY, setLastScrollY] = useState(0);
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

          // Stop at 8th second on mobile, 9th second on desktop
          const autoplayDuration = isMobile() ? 8000 : 9000;
          setTimeout(() => {
            if (lottieRef.current && lottieRef.current.animationItem) {
              lottieRef.current.animationItem.pause();
              setAutoPlayFinished(true);
              setShowScrollArrow(true);
            }
          }, autoplayDuration);
        }
      }, 100); // Small delay to ensure Lottie is initialized

      return () => clearTimeout(timer);
    }
  }, [animationData]);

  useEffect(() => {
    if (!heroRef.current) return;

    const heroElement = heroRef.current;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault(); // Prevent actual scrolling

      const scrollDelta = e.deltaY;

      if (lottieRef.current && lottieRef.current.goToAndStop) {
        // Get current frame
        const currentFrame = lottieRef.current.animationItem?.currentFrame || 0;
        const totalFrames = lottieRef.current.animationItem?.totalFrames || 100;

        // Calculate scroll sensitivity (3 seconds worth of frames)
        const frameRate = 30; // Assuming 30fps
        const scrollSensitivity = (frameRate * 3) / 100; // 3 seconds of animation per 100px scroll
        
        // Set minimum frame to 3-second mark (users can't scrub back before 3rd second)
        const minFrame = autoPlayFinished ? frameRate * 3 : 0; // 90 frames for 3 seconds at 30fps

        // Calculate new frame based on scroll direction
        const frameChange = scrollDelta * scrollSensitivity * 0.1; // Reduce sensitivity for wheel events
        let newFrame = Math.max(
          minFrame,
          Math.min(totalFrames - 1, currentFrame + frameChange),
        );

        lottieRef.current.goToAndStop(newFrame, true);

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

    // Also add touch events for mobile
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault(); // Prevent scrolling
      const touchY = e.touches[0].clientY;
      const scrollDelta = touchStartY - touchY;

      if (lottieRef.current && lottieRef.current.goToAndStop) {
        const currentFrame = lottieRef.current.animationItem?.currentFrame || 0;
        const totalFrames = lottieRef.current.animationItem?.totalFrames || 100;

        const frameRate = 30;
        const scrollSensitivity = (frameRate * 3) / 100;
        
        // Set minimum frame to 3-second mark (users can't scrub back before 3rd second)
        const minFrame = autoPlayFinished ? frameRate * 3 : 0; // 90 frames for 3 seconds at 30fps
        
        const frameChange = scrollDelta * scrollSensitivity * 0.5;
        let newFrame = Math.max(
          minFrame,
          Math.min(totalFrames - 1, currentFrame + frameChange),
        );

        lottieRef.current.goToAndStop(newFrame, true);

        // Hide scroll arrow when user starts scrolling
        if (showScrollArrow) {
          setShowScrollArrow(false);
        }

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

      touchStartY = touchY;
    };

    // Add event listeners to the hero element instead of window
    heroElement.addEventListener("wheel", handleWheel, { passive: false });
    heroElement.addEventListener("touchstart", handleTouchStart, { passive: true });
    heroElement.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      heroElement.removeEventListener("wheel", handleWheel);
      heroElement.removeEventListener("touchstart", handleTouchStart);
      heroElement.removeEventListener("touchmove", handleTouchMove);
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
