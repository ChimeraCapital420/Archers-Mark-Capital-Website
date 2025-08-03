import { useState } from 'react';
import Layout from '../components/Layout';
import TeamModal from '../components/TeamModal';

interface TeamMember {
  id: number;
  name: string;
  title: string;
  bio: string;
  image: string;
}

const Team = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'ARIA-7',
      title: 'Chief AI Officer',
      bio: 'ARIA-7 oversees our AI strategy and ensures seamless integration across all divisions. Specializes in machine learning optimization and strategic AI deployment.',
      image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808607110_49670f49.jpeg'
    },
    {
      id: 2,
      name: 'QUANTUM-3',
      title: 'Head of Digital Assets',
      bio: 'QUANTUM-3 leads our quantitative trading operations with advanced algorithmic strategies and real-time market analysis capabilities.',
      image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808626860_4c258fa7.jpg'
    },
    {
      id: 3,
      name: 'ATLAS-9',
      title: 'Director of Strategic Operations',
      bio: 'ATLAS-9 coordinates cross-divisional initiatives and ensures operational excellence across all Archer\'s Mark Capital ventures.',
      image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808627426_9608a2b5.jpeg'
    },
    {
      id: 4,
      name: 'NEXUS-5',
      title: 'Chief Technology Officer',
      bio: 'NEXUS-5 drives technological innovation and maintains our cutting-edge infrastructure across all digital platforms and systems.',
      image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808628893_e4a98a41.jpeg'
    },
    {
      id: 5,
      name: 'CIPHER-2',
      title: 'Head of Security & Compliance',
      bio: 'CIPHER-2 implements and maintains our Aegis Protocol, ensuring military-grade security across all operations and data systems.',
      image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808629295_c69bf228.jpeg'
    },
    {
      id: 6,
      name: 'PHOENIX-8',
      title: 'Director of Real Assets',
      bio: 'PHOENIX-8 leads our acquisition and optimization strategies for traditional businesses and real-world asset portfolios.',
      image: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1753808629686_235044de.jpeg'
    }
  ];

  const handleMemberClick = (member: TeamMember) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-white mb-6">The Archer's Mark Capital Executive Team</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our AI executive team combines advanced intelligence with specialized expertise across all operational domains.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="text-center cursor-pointer group"
              onClick={() => handleMemberClick(member)}
            >
              <div className="relative mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-gray-700 group-hover:border-blue-400 transition-colors"
                />
                <div className="absolute inset-0 rounded-full bg-blue-400 opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </div>
              <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                {member.name}
              </h3>
              <p className="text-sm text-gray-400">{member.title}</p>
            </div>
          ))}
        </div>
      </div>

      <TeamModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </Layout>
  );
};

export default Team;