import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#1A2071] text-white">
      <div className="container mx-auto px-6 py-8 pb-24 max-w-4xl">
        {/* Back to Home Button */}
        <Link href="/">
          <button
            className="mb-8 flex items-center text-white hover:text-gray-200 transition-colors"
            data-testid="link-back-home"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
        </Link>

        {/* Terms Content */}
        <div className="prose prose-invert max-w-none">
          <h1
            className="text-4xl font-bold mb-8"
            style={{ fontFamily: "Avenir, sans-serif" }}
          >
            Aside Beta Terms of Service
          </h1>

          <p className="text-gray-300 mb-6">Last updated: September 23, 2025</p>

          <p className="mb-6">
            By signing up for and using the Aside beta (the "Service"), you
            agree to these terms. If you do not agree, please do not use the
            Service.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            1. Beta Disclaimer
          </h2>
          <p className="mb-6">
            Aside is currently offered as a beta version. Features may change,
            performance may vary, and data loss or service interruptions may
            occur. By using the Service, you acknowledge and accept these risks.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            2. Service Description
          </h2>
          <p className="mb-4">During the beta, Aside provides:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              AI-powered script analysis (character breakdowns, scene context,
              coaching insights).
            </li>
            <li>Voice playback of non-user dialogue using text-to-speech.</li>
            <li>
              Real-time speech recognition and transcription for rehearsal and
              self-tape."
            </li>
            <li>
              Self-tape recording using your device's camera and microphone.
            </li>
            <li>
              File Support: You may upload scripts in PDF, image (JPG, PNG), or
              text format.
            </li>
            <li>Account: Sign-in is available with Google or Apple.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            3. Acceptable Use Policy
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              Do not upload copyrighted material you do not have rights to,
              illegal content, or offensive material.
            </li>
            <li>
              The Service is intended for acting preparation, audition work, and
              educational use only.
            </li>
            <li>
              Attempts to exploit vulnerabilities, misuse features, or access
              other users' data may result in suspension.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            4. Security and Data Protection
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              We use authentication, file validation, and other measures to
              protect your account and data.
            </li>
            <li>
              Uploaded scripts and recordings are tied only to your
              authenticated account.
            </li>
            <li>
              See our Privacy Policy for details on data handling and your
              rights.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            5. Intellectual Property
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              <strong>Your Content:</strong> You retain full rights to your
              scripts and recordings.
            </li>
            <li>
              <strong>AI-Generated Content:</strong> Analyses and insights are
              licensed for your personal and professional acting use.
              Redistribution or resale requires permission.
            </li>
            <li>
              <strong>Platform Technology:</strong> The app, algorithms, and
              methods remain proprietary to Aside.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            6. Service Availability
          </h2>
          <p className="mb-6">
            We aim for reliable service but cannot guarantee uninterrupted
            access during the beta. Features may be added, removed, or changed
            without notice.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">
            7. Disclaimers and Limitations
          </h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              Analyses are creative interpretations and educational tools, not
              guaranteed outcomes.
            </li>
            <li>
              Aside is provided "as is" during the beta, without warranties of
              any kind.
            </li>
            <li>
              Our liability is limited to the fullest extent permitted by law.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">8. Termination</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              <strong>By You:</strong> You may stop using the beta at any time.
            </li>
            <li>
              <strong>By Us:</strong> We may suspend or end beta access for
              misuse, technical reasons, or at our discretion.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">9. Governing Law</h2>
          <p className="mb-6">
            These Terms are governed by the laws of New York, USA, without
            regard to conflict of law rules.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">10. Contact</h2>
          <p className="mb-6">
            For support or questions, reach us at:
            <br />
            📩{" "}
            <a
              href="mailto:info@aside.actor"
              className="text-blue-300 hover:text-blue-200"
            >
              info@aside.actor
            </a>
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
