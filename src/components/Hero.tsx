import Link from 'next/link';

const Hero: React.FC = () => {
  return (
    <section className="py-20 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Welcome to the Future of Chat
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Experience seamless conversations with our advanced chatbot interface. 
          Designed for modern interactions, easy to use, and ready for your ideas.
        </p>
        <div className="space-x-4">
          <Link 
            href="/chat" 
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Start Chatting
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
