import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface TeamMember {
  id: number;
  name: string;
  title: string;
  bio: string;
  image: string;
}

interface TeamModalProps {
  member: TeamMember | null;
  isOpen: boolean;
  onClose: () => void;
}

const TeamModal = ({ member, isOpen, onClose }: TeamModalProps) => {
  if (!member) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif text-blue-400 mb-4">
            {member.name}
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <img
              src={member.image}
              alt={member.name}
              className="w-32 h-32 rounded-full object-cover border-2 border-blue-400"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-yellow-500 mb-3">{member.title}</h3>
            <p className="text-gray-300 leading-relaxed">{member.bio}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TeamModal;