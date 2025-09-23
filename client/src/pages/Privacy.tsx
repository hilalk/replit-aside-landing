import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#1A2071] text-white">
      <div className="container mx-auto px-6 py-8 pb-24 max-w-4xl">
        {/* Back to Home Button */}
        <Link href="/">
          <button className="mb-8 flex items-center text-white hover:text-gray-200 transition-colors" data-testid="link-back-home">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
        </Link>

        {/* Privacy Content */}
        <div className="prose prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-8" style={{ fontFamily: 'Avenir, sans-serif' }}>
            Privacy Policy
          </h1>
          
          <p className="text-gray-300 mb-6">Last updated: September 23, 2025</p>
          
          <p className="mb-6">
            We take your privacy seriously and are committed to protecting your personal information and creative content. This policy explains what data we collect, how it is used, and your rights in controlling that information.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
          
          <h3 className="text-xl font-semibold mt-6 mb-3">Account & Identity</h3>
          <p className="mb-4">
            When you sign in with Google or Apple, we collect your name, email address, and authentication tokens to create and manage your account.
          </p>
          <p className="mb-6">
            Tokens are stored securely on your device and in our account system to link your identity across sessions.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">User Content (Scripts)</h3>
          <p className="mb-4">
            Scripts you upload (PDFs, images, or text) are stored securely to deliver analysis and rehearsal features.
          </p>
          <p className="mb-4">
            Portions of your script may be processed by our AI providers to generate insights and acting tools.
          </p>
          <p className="mb-6">
            Analysis results and transcripts are stored in your account until you delete them.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Audio & Video (Self-Tapes)</h3>
          <p className="mb-4">
            Self-tape recordings use your device camera and microphone. Recordings are saved to your device's photo library by default.
          </p>
          <p className="mb-4">
            We may store metadata (like project title or scene name) to help organize your work.
          </p>
          <p className="mb-6">
            Recordings remain local unless you choose to share them.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Speech Recognition (STT)</h3>
          <p className="mb-4">
            When you use voice features, your microphone audio may be transmitted securely to a third-party speech recognition provider to generate transcripts in real time.
          </p>
          <p className="mb-6">
            Audio is processed only to deliver the requested feature and is not retained afterward.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Text-to-Speech (TTS)</h3>
          <p className="mb-4">
            Non-user dialogue is generated through third-party voice services.
          </p>
          <p className="mb-6">
            Short excerpts of script text are transmitted securely to generate audio, which may be cached locally or stored in secure storage for reuse.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Permissions & Local Data</h3>
          <p className="mb-4">
            The app may request access to your camera, microphone, photo library, and file system to support self-taping, saving files, and playback features.
          </p>
          <p className="mb-6">
            Cached audio and self-tape recordings remain on your device until you delete them.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="mb-4"><strong>Core Service:</strong> To analyze scripts, generate AI insights, provide scene partner voices, and support self-taping features.</p>
          <p className="mb-4"><strong>Account Management:</strong> To link your scripts and analyses to your account.</p>
          <p className="mb-6"><strong>Audio Features:</strong> To generate real-time transcripts and voice playback during rehearsals or recordings.</p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Third-Party Services</h2>
          <p className="mb-4">We work with trusted third-party providers to deliver essential functionality, including:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Authentication and secure account management</li>
            <li>Cloud storage and database hosting</li>
            <li>AI services for script analysis and voice generation</li>
            <li>Speech recognition and transcription services</li>
          </ul>
          <p className="mb-6">
            These providers process your data only as needed to deliver the requested features, and in line with their own published privacy policies.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Data Storage and Security</h2>
          <p className="mb-4"><strong>Storage:</strong> Scripts, analyses, transcripts, and AI responses are stored securely in our cloud database.</p>
          <p className="mb-4"><strong>Access Controls:</strong> Your data is linked to your account ID, and you can only access your own content.</p>
          <p className="mb-4"><strong>Retention:</strong> Data is kept until you delete it or request full account deletion.</p>
          <p className="mb-6"><strong>Device Storage:</strong> Self-tapes and cached audio remain local on your device unless you remove them.</p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">5. What We Don't Do</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>We never sell or rent your data.</li>
            <li>We don't use your scripts to train AI models.</li>
            <li>We don't track your browsing activity outside the app.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Your Rights and Control</h2>
          <p className="mb-4"><strong>Access:</strong> You can view your uploaded scripts and analyses in your account.</p>
          <p className="mb-4"><strong>Deletion:</strong> You may delete scripts, analyses, or recordings at any time through the app.</p>
          <p className="mb-4"><strong>Data Export:</strong> You may request a copy of your data (JSON/CSV) by contacting us.</p>
          <p className="mb-6"><strong>Full Account Deletion:</strong> You can request permanent deletion of your account and associated data. We will confirm deletion within 30 days.</p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Compliance</h2>
          <p className="mb-4"><strong>GDPR/CCPA:</strong> We support rights of access, deletion, and portability.</p>
          <p className="mb-4"><strong>COPPA:</strong> Our app is not intended for children under 13.</p>
          <p className="mb-6"><strong>Security:</strong> We enforce authentication and input validation on all data access and review logs to prevent accidental retention of sensitive data.</p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">8. Changes to This Policy</h2>
          <p className="mb-6">
            We may update this Privacy Policy as our app evolves. Any significant changes will be communicated through the app, and the "last updated" date will be revised.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">9. Contact Us</h2>
          <p className="mb-6">
            If you have questions about this policy or your data, please contact us at:<br />
            📩 <a href="mailto:info@aside.actor" className="text-blue-300 hover:text-blue-200">info@aside.actor</a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-10">
        <Footer />
      </div>
    </div>
  );
}