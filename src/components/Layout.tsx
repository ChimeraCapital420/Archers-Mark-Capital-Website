import { ReactNode } from 'react';
import Navigation from './Navigation';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main>{children}</main>
      <footer className="bg-gray-950 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-gray-900 font-bold text-xs">A</span>
              </div>
              <span className="text-gray-400 text-sm">© 2024 Archer's Mark Capital</span>
            </div>
            <p className="text-gray-500 text-sm">Architects of Intelligent Value Creation</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;