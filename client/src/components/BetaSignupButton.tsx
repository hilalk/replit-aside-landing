import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ComingSoonSvg from "@assets/Coming soon.svg";
import ComingSoonMobileSvg from "@assets/Coming-soon-marketing-mobile.svg";

interface BetaSignupButtonProps {
  isVisible: boolean;
  onClick: () => void;
}

export default function BetaSignupButton({
  isVisible,
  onClick,
}: BetaSignupButtonProps) {
  if (!isVisible) {
    return null;
  }

  // Detect if mobile device
  const isMobile = () => {
    return (
      window.innerWidth <= 768 ||
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      )
    );
  };

  // Choose appropriate SVG based on device
  const comingSoonImage = isMobile() ? ComingSoonMobileSvg : ComingSoonSvg;

  return (
    <motion.div
      className="fixed inset-0 z-50"
      style={{
        pointerEvents: "none",
      }}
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
      {/* Full bleed background - Use background color instead of SVG with text */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: 'linear-gradient(135deg, #4F46E5 0%, #1A2071 50%, #0F172A 100%)',
          zIndex: 1,
        }}
      />

      {/* Content overlay */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ zIndex: 2 }}
      >
        {/* COMING SOON heading - Mobile Only */}
        {isMobile() && (
          <h1
            className="text-center mb-8"
            style={{
              color: "#FEE191",
              textAlign: "center",
              fontFamily: "'Limelight', serif",
              fontSize: "120px",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "normal",
            }}
            data-testid="text-coming-soon-heading"
          >
            COMING SOON
          </h1>
        )}

        <div
          className="text-center mb-8 max-w-md px-6"
          style={{ pointerEvents: "auto" }}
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
            Sign up today to join the Aside Beta. You'll get free, early access
            to all features, and help shape the app with your feedback before
            the official launch.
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
            pointerEvents: "auto",
          }}
          data-testid="button-beta-signup"
        >
          Sign Up for Beta
        </Button>
      </div>
    </motion.div>
  );
}
