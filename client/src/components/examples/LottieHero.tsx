import LottieHero from '../LottieHero';

export default function LottieHeroExample() {
  const handleAnimationComplete = () => {
    console.log('Lottie animation completed!');
  };

  return (
    <div style={{ height: '200vh' }}>
      <LottieHero onAnimationComplete={handleAnimationComplete} />
      <div className="h-screen flex items-center justify-center text-white">
        <p>Scroll up and down to test the Lottie animation scrubbing</p>
      </div>
    </div>
  );
}