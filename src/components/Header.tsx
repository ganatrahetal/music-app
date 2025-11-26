import React, { useState } from 'react';
import { Search, Bell, User, LogOut } from 'lucide-react';

interface HeaderProps {
  onLogout?: () => void;
}

export function Header({ onLogout }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="relative z-10 border-b border-white/5 bg-black/20 backdrop-blur-xl">
      <div className="px-8 py-4 flex items-center justify-between gap-6">
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for artists, songs, playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-white/5 rounded-full transition-all">
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
          </button>
          
          <button className="flex items-center gap-3 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/10">
            <User className="w-5 h-5" />
            <span className="text-sm">Profile</span>
          </button>

          {onLogout && (
            <button 
              onClick={onLogout}
              className="flex items-center gap-3 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-full transition-all border border-red-500/30 hover:border-red-500/50"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm">Logout</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}