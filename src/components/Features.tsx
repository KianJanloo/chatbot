const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 px-4 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Key Features
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Real-time Chat
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Engage in seamless conversations with instant responses.
            </p>
          </div>
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Modern Design
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Clean, responsive interface that works on all devices.
            </p>
          </div>
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Fast & Reliable
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Built with modern technologies for optimal performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
