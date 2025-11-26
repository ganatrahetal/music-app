import React from 'react';
import { Home, List, Flag, FileText, Music } from 'lucide-react';

interface SidebarProps {
  currentPage: 'home' | 'playlist' | 'report' | 'terms';
  onNavigate: (page: 'home' | 'playlist' | 'report' | 'terms') => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const navItems = [
    { id: 'home' as const, icon: Home, label: 'Home' },
    { id: 'playlist' as const, icon: List, label: 'My Playlist' },
    { id: 'report' as const, icon: Flag, label: 'Report Content' },
    { id: 'terms' as const, icon: FileText, label: 'Terms and Policies' },
  ];

  return (
    <aside className="w-64 bg-black/40 backdrop-blur-xl border-r border-white/5 flex flex-col relative z-10">
      {/* Logo */}
      <div className="p-8 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Music className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl tracking-wider">ASTEROID</h1>
            <p className="text-xs text-gray-400">100% Free Music</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-white border border-purple-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Music Queue */}
      <div className="p-4 border-t border-white/5">
        <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
          <Music className="w-5 h-5 text-pink-500" />
          <span>Music Queue</span>
        </button>
      </div>
    </aside>
  );
}