import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Lottie from "lottie-react";

interface BetaSignupButtonProps {
  isVisible: boolean;
  onClick: () => void;
}

export default function BetaSignupButton({
  isVisible,
  onClick,
}: BetaSignupButtonProps) {
  const [animationData, setAnimationData] = useState<any>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect if mobile device
    const checkMobile = () => {
      return (
        window.innerWidth <= 768 ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent,
        )
      );
    };

    const updateAnimation = async () => {
      const mobile = checkMobile();
      setIsMobile(mobile);

      // Load appropriate Lottie animation based on device
      const animationFile = mobile ? "/v2-mobile.json" : "/v2-desktop.json";

      try {
        const response = await fetch(animationFile);
        const data = await response.json();
        setAnimationData(data);
      } catch (error) {
        console.error("Error loading Lottie animation:", error);
      }
    };

    updateAnimation();

    // Update on resize
    const handleResize = () => {
      updateAnimation();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      className="fixed inset-0 z-50"
      style={
        {
          pointerEvents: "none",
          "--footer-height": "60px",
        } as React.CSSProperties
      }
      initial={{ opacity: 0, y: "-100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 0.8,
      }}
    >
      {/* Curtain SVG - Mobile Only - Outermost Layer */}
      {isMobile && (
        <img
          src="/curtain.svg"
          alt=""
          className="absolute top-0 left-0 w-full"
          style={{
            zIndex: 9999,
            pointerEvents: "none",
          }}
          data-testid="img-curtain"
        />
      )}

      {/* Proportional Layout: 2/3 for Lottie, 1/3 for content */}
      <div
        className="absolute inset-0 flex flex-col"
        style={{
          zIndex: 2,
          paddingBottom: "var(--footer-height)",
        }}
      >
        {/* Lottie Container - 2/3 of available height */}
        {animationData && (
          <div
            className="w-full flex items-center justify-center lottie-hero-container"
            style={{
              pointerEvents: "none",
              height: "calc((100vh - var(--footer-height)) * 0.6667)",
              minHeight: "200px",
              overflow: "hidden",
              backgroundColor: isMobile ? "transparent" : "#000064",
            }}
            data-testid="container-lottie"
          >
            <Lottie
              animationData={animationData}
              loop={true}
              autoplay={true}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
              data-testid="lottie-v2-animation"
            />
          </div>
        )}

        {/* Content Container - 1/3 of available height */}
        <div
          className="w-full flex flex-col items-center justify-center px-6"
          style={{
            height: "calc((100vh - var(--footer-height)) * 0.3333)",
            minHeight: "150px",
            pointerEvents: "auto",
          }}
          data-testid="container-content"
        >
          {/* Beta signup text */}
          <div
            className={`text-center mb-6 ${isMobile ? "max-w-md" : "max-w-2xl"}`}
          >
            <p
              className="text-white text-lg leading-relaxed"
              style={{
                fontFamily: "Avenir, sans-serif",
                fontSize: "18px",
                fontWeight: 400,
                lineHeight: "28px",
                letterSpacing: "-0.43px",
                fontFeatureSettings: "'liga' off, 'clig' off",
              }}
              data-testid="text-beta-description"
            >
              Join the Aside Beta, get free, early access to all features, and
              help shape it before the official launch.
            </p>
          </div>

          <Button
            onClick={onClick}
            className="px-5 py-4 text-lg font-medium rounded-full bg-white text-[#1A2071] hover:scale-105 transform transition-transform duration-200 border-0 shadow-lg"
            style={{
              fontFamily: "Avenir, sans-serif",
              fontSize: "14px",
              fontWeight: 400,
              lineHeight: "22px",
              letterSpacing: "-0.43px",
              fontFeatureSettings: "'liga' off, 'clig' off",
              borderRadius: "100px",
              display: "inline-flex",
              flexDirection: "column" as const,
              justifyContent: "center",
              alignItems: "center",
            }}
            data-testid="button-beta-signup"
          >
            Sign Up for Beta
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
