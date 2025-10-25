import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">ChatBot App</h3>
            <p className="text-gray-400">
              A modern chatbot interface for seamless conversations.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link href="/chat" className="text-gray-400 hover:text-white">Chat</Link></li>
              <li><a href="#features" className="text-gray-400 hover:text-white">Features</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <p className="text-gray-400">
              Get in touch for support or feedback.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 ChatBot App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
