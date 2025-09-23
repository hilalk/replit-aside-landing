import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { motion } from "framer-motion";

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

  // Load animation data
  useEffect(() => {
    fetch("/lottie-animation.json")
      .then((response) => response.json())
      .then((data) => setAnimationData(data))
      .catch((error) => console.error("Error loading animation:", error));
  }, []);

  // Auto-play to 6th second when animation is ready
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
            }
          }, 9000);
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

        // Calculate new frame based on scroll direction
        const frameChange = scrollDelta * scrollSensitivity * 0.1; // Reduce sensitivity for wheel events
        let newFrame = Math.max(
          0,
          Math.min(totalFrames - 1, currentFrame + frameChange),
        );

        lottieRef.current.goToAndStop(newFrame, true);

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
        const frameChange = scrollDelta * scrollSensitivity * 0.5;
        let newFrame = Math.max(
          0,
          Math.min(totalFrames - 1, currentFrame + frameChange),
        );

        lottieRef.current.goToAndStop(newFrame, true);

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
  }, [animationCompleted, onAnimationComplete, onAnimationReset]);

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
            className="w-full h-full object-contain"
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
    </motion.div>
  );
}
