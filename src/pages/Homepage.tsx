import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

const Homepage = () => {
  const divisions = [
    {
      title: 'Digital Assets',
      description: 'AI-powered quantitative trading strategies across cryptocurrency and digital asset markets.',
      icon: '⚡'
    },
    {
      title: 'Real Assets',
      description: 'Strategic acquisition and optimization of traditional businesses and real-world assets.',
      icon: '🏢'
    },
    {
      title: 'DTC Brands',
      description: 'Direct-to-consumer brands built with data-driven insights and AI-enhanced operations.',
      icon: '🚀'
    },
    {
      title: 'Media Group',
      description: 'Content creation and media properties focused on the future of business and technology.',
      icon: '📡'
    }
  ];

  return (
    <Layout>
      <div className="relative overflow-hidden">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
              Architects of a New, More Intelligent Model of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-yellow-500">
                Value Creation
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Archer's Mark Capital is a holding company built on a foundation of 'Praxis'—the fusion of data-driven theory and real-world execution.
            </p>
          </div>
        </div>

        {/* Divisions Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-serif text-center mb-12">Our Core Divisions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {divisions.map((division, index) => (
              <div key={index} className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-blue-400 transition-colors">
                <div className="text-3xl mb-4">{division.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-blue-400">{division.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{division.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="bg-gray-800 border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl font-serif mb-4">Stay Informed</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Subscribe to The Archer's Mark Report for unfiltered insights into the convergence of AI, finance, and entrepreneurship.
            </p>
            <Link
              to="/newsletter"
              className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all"
            >
              Subscribe to The Report
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Homepage;