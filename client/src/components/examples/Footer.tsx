import Footer from '../Footer';

export default function FooterExample() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Footer Component Demo</h2>
          <p>The footer appears at the bottom of this container</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}