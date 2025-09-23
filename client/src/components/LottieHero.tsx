import { useEffect, useRef, useState } from 'react';
import Lottie from 'lottie-react';
import { motion } from 'framer-motion';

interface LottieHeroProps {
  onAnimationComplete?: () => void;
}

export default function LottieHero({ onAnimationComplete }: LottieHeroProps) {
  const lottieRef = useRef<any>(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [animationCompleted, setAnimationCompleted] = useState(false);
  const [animationData, setAnimationData] = useState<any>(null);


  // Load animation data
  useEffect(() => {
    fetch('/lottie-animation.json')
      .then(response => response.json())
      .then(data => setAnimationData(data))
      .catch(error => console.error('Error loading animation:', error));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      
      if (lottieRef.current && lottieRef.current.goToAndStop) {
        // Get current frame
        const currentFrame = lottieRef.current.animationItem?.currentFrame || 0;
        const totalFrames = lottieRef.current.animationItem?.totalFrames || 100;
        
        // Calculate scroll sensitivity (3 seconds worth of frames)
        const frameRate = 30; // Assuming 30fps
        const scrollSensitivity = (frameRate * 3) / 100; // 3 seconds of animation per 100px scroll
        
        // Calculate new frame based on scroll direction
        const frameChange = scrollDelta * scrollSensitivity;
        let newFrame = Math.max(0, Math.min(totalFrames - 1, currentFrame + frameChange));
        
        lottieRef.current.goToAndStop(newFrame, true);
        
        // Check if animation is complete (near the end)
        if (newFrame >= totalFrames - 5 && !animationCompleted) {
          setAnimationCompleted(true);
          onAnimationComplete?.();
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY, animationCompleted, onAnimationComplete]);

  return (
    <motion.div 
      className="flex justify-center items-center min-h-screen w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full max-w-2xl aspect-square">
        {animationData ? (
          <Lottie
            lottieRef={lottieRef}
            animationData={animationData}
            loop={false}
            autoplay={false}
            className="w-full h-full"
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