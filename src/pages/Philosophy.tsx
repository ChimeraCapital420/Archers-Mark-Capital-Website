import Layout from '../components/Layout';

const Philosophy = () => {
  const doctrines = [
    {
      title: 'Praxis',
      subtitle: 'Theory into Action',
      description: 'We believe that true value creation occurs at the intersection of rigorous analysis and decisive execution. Praxis represents our commitment to transforming data-driven insights into tangible results.',
      icon: '⚔️'
    },
    {
      title: 'The Aegis Protocol',
      subtitle: 'Military-Grade Security & Reliability',
      description: 'Our operations are built on a foundation of uncompromising security, reliability, and operational excellence. Every decision is filtered through our commitment to protecting and preserving value.',
      icon: '🛡️'
    },
    {
      title: 'The Apollo Protocol',
      subtitle: 'Visionary Caution',
      description: 'We balance bold vision with strategic prudence. Like Apollo\'s measured approach to the cosmos, we pursue ambitious goals while maintaining disciplined risk management.',
      icon: '🌟'
    },
    {
      title: 'Human-AI Partnership',
      subtitle: 'Augmented Intelligence',
      description: 'Our unique operational model combines human intuition and creativity with AI precision and scale. This partnership creates capabilities that exceed what either could achieve alone.',
      icon: '🤝'
    }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-white mb-6">Our Guiding Doctrines</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            These principles form the philosophical foundation of everything we do at Archer's Mark Capital.
          </p>
        </div>

        <div className="space-y-16">
          {doctrines.map((doctrine, index) => (
            <div key={index} className="bg-gray-800 border border-gray-700 rounded-lg p-8">
              <div className="flex items-start space-x-6">
                <div className="text-4xl">{doctrine.icon}</div>
                <div className="flex-1">
                  <h2 className="text-2xl font-serif text-blue-400 mb-2">{doctrine.title}</h2>
                  <h3 className="text-lg text-yellow-500 mb-4 font-semibold">{doctrine.subtitle}</h3>
                  <p className="text-gray-300 leading-relaxed text-lg">{doctrine.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Philosophy;