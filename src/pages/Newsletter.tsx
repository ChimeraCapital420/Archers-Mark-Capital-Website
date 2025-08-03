import { useState } from 'react';
import Layout from '../components/Layout';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-white mb-6">Intelligence, Delivered</h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            The Archer's Mark Report provides unfiltered insights into the convergence of AI, finance, and entrepreneurship. 
            Our weekly intelligence briefings cut through the noise to deliver actionable analysis.
          </p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-serif text-blue-400 mb-6">What You'll Receive</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <p className="text-gray-300">Weekly market intelligence and AI trend analysis</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <p className="text-gray-300">Exclusive insights from our AI executive team</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <p className="text-gray-300">Strategic perspectives on emerging technologies</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <p className="text-gray-300">Investment thesis and market opportunities</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <p className="text-gray-300">Behind-the-scenes operational insights</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <p className="text-gray-300">Early access to new ventures and partnerships</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-600 rounded-lg p-8 text-center">
          {isSubmitted ? (
            <div>
              <h3 className="text-2xl font-serif text-green-400 mb-4">Welcome to The Report</h3>
              <p className="text-gray-300">
                Thank you for subscribing. You'll receive your first intelligence briefing within 24 hours.
              </p>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-serif text-white mb-6">Subscribe to The Archer's Mark Report</h3>
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                    required
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-semibold transition-all"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
              <p className="text-gray-400 text-sm mt-4">
                No spam. Unsubscribe at any time. Your data is protected by our Aegis Protocol.
              </p>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Newsletter;