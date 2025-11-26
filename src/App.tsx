import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MyPlaylistPage } from './components/MyPlaylistPage';
import { ReportContentPage } from './components/ReportContentPage';
import { TermsPoliciesPage } from './components/TermsPoliciesPage';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [showApp, setShowApp] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'playlist' | 'report' | 'terms'>('home');
  const [currentSong, setCurrentSong] = useState<{
    title: string;
    artist: string;
    cover: string;
  } | null>(null);

  const handlePlaySong = (title: string, artist: string, cover: string) => {
    setCurrentSong({ title, artist, cover });
  };

  const handleLogout = () => {
    setShowApp(false);
    setCurrentPage('home');
    setCurrentSong(null);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPlay={handlePlaySong} />;
      case 'playlist':
        return <MyPlaylistPage onPlay={handlePlaySong} />;
      case 'report':
        return <ReportContentPage />;
      case 'terms':
        return <TermsPoliciesPage />;
      default:
        return <HomePage onPlay={handlePlaySong} />;
    }
  };

  // Show landing page first
  if (!showApp) {
    return <LandingPage onEnterApp={() => setShowApp(true)} />;
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#0a0a0f] via-[#13131a] to-[#0a0a0f] text-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onLogout={handleLogout} />
        
        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto pb-32 px-8">
          <div className="max-w-[1600px] mx-auto">
            {renderPage()}
          </div>
        </main>
        
        {/* Music Player */}
        <MusicPlayer currentSong={currentSong} />
      </div>
      
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
}