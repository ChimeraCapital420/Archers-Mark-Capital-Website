import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Navigation Component
const Navigation = () => {
  const location = useLocation();
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/philosophy', label: 'Philosophy' },
    { path: '/team', label: 'Team' },
    { path: '/newsletter', label: 'Newsletter' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-yellow-500 rounded-full flex items-center justify-center">
              <span className="text-gray-900 font-bold text-sm">A</span>
            </div>
            <span className="text-white font-serif text-xl">Archer's Mark Capital</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

// Layout Component
const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main>{children}</main>
      <footer className="bg-gray-950 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2024 Archer's Mark Capital - Architects of Intelligent Value Creation</p>
        </div>
      </footer>
    </div>
  );
};

// All Pages in One Component
const AppContent = () => {
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [selectedMember, setSelectedMember] = useState<any>(null);

  const teamMembers = [
    { id: 1, name: 'ARIA-7', title: 'Chief AI Officer', image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808607110_49670f49.jpeg' },
    { id: 2, name: 'QUANTUM-3', title: 'Head of Digital Assets', image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808626860_4c258fa7.jpg' },
    { id: 3, name: 'ATLAS-9', title: 'Director of Operations', image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808627426_9608a2b5.jpeg' },
    { id: 4, name: 'NEXUS-5', title: 'Chief Technology Officer', image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808628893_e4a98a41.jpeg' }
  ];

  // Homepage
  if (location.pathname === '/') {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">
              Architects of a New, More Intelligent Model of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-yellow-500">
                Value Creation
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-12 max-w-4xl mx-auto">
              Archer's Mark Capital is a holding company built on a foundation of 'Praxis'—the fusion of data-driven theory and real-world execution.
            </p>
            <Link to="/newsletter" className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold">
              Subscribe to The Report
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  // Philosophy Page
  if (location.pathname === '/philosophy') {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h1 className="text-5xl font-serif text-white mb-12 text-center">Our Guiding Doctrines</h1>
          <div className="space-y-8">
            <div className="bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-serif text-blue-400 mb-4">Praxis</h2>
              <p className="text-gray-300">Theory into action - transforming data-driven insights into tangible results.</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-serif text-blue-400 mb-4">The Aegis Protocol</h2>
              <p className="text-gray-300">Military-grade security and reliability in all operations.</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Team Page
  if (location.pathname === '/team') {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h1 className="text-5xl font-serif text-white mb-12 text-center">Our Executive Team</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="text-center">
                <img src={member.image} alt={member.name} className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-gray-700" />
                <h3 className="text-lg font-semibold text-white mt-4">{member.name}</h3>
                <p className="text-sm text-gray-400">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  // Newsletter Page
  if (location.pathname === '/newsletter') {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-5xl font-serif text-white mb-6 text-center">Intelligence, Delivered</h1>
          <p className="text-xl text-gray-300 mb-12 text-center">Subscribe to The Archer's Mark Report</p>
          <div className="bg-gray-800 p-8 rounded-lg text-center">
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full max-w-md px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white mb-4"
                required
              />
              <button type="submit" className="w-full max-w-md px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </Layout>
    );
  }

  // Contact Page
  if (location.pathname === '/contact') {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h1 className="text-5xl font-serif text-white mb-12 text-center">Contact Us</h1>
          <div className="bg-gray-800 p-8 rounded-lg">
            <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
              <input type="text" placeholder="Name" className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white mb-4" required />
              <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white mb-4" required />
              <textarea placeholder="Message" rows={5} className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white mb-4" required />
              <button type="submit" className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold">Send Message</button>
            </form>
          </div>
        </div>
      </Layout>
    );
  }

  return <Layout><div className="text-center py-20"><h1 className="text-4xl text-white">Page Not Found</h1></div></Layout>;
};

const Index = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<AppContent />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Index;