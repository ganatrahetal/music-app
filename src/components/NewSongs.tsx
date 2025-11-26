import React from 'react';
import { Play, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface NewSongsProps {
  onPlay: (title: string, artist: string, cover: string) => void;
}

export function NewSongs({ onPlay }: NewSongsProps) {
  const newSongs = [
    {
      title: 'Electric Love',
      artist: 'Nova Smith',
      releaseDate: 'Nov 20, 2024',
      trending: true,
      cover: 'https://images.unsplash.com/photo-1647173849212-b067e93c3fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMG11c2ljJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjM5NzI5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Midnight Run',
      artist: 'The Night Riders',
      releaseDate: 'Nov 19, 2024',
      trending: false,
      cover: 'https://images.unsplash.com/photo-1762287730139-afc1af8f2d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Mzg0OTc4NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Summer Breeze',
      artist: 'Coastal Dreams',
      releaseDate: 'Nov 18, 2024',
      trending: true,
      cover: 'https://images.unsplash.com/photo-1658843179014-e61b7a3d841e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwc3RhZ2V8ZW58MXx8fHwxNzYzODYyNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Retrograde',
      artist: 'James Blake',
      releaseDate: 'Nov 17, 2024',
      trending: false,
      cover: 'https://images.unsplash.com/photo-1629426958038-a4cb6e3830a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZHMlMjBtdXNpY3xlbnwxfHx8fDE3NjM5Mzg5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Stellar',
      artist: 'Cosmic Waves',
      releaseDate: 'Nov 16, 2024',
      trending: true,
      cover: 'https://images.unsplash.com/photo-1718217028088-a23cb3b277c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzYzOTY2ODk4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Ocean Drive',
      artist: 'Miami Nights',
      releaseDate: 'Nov 15, 2024',
      trending: false,
      cover: 'https://images.unsplash.com/photo-1648260029310-5f1da359af9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBsaWdodHN8ZW58MXx8fHwxNzYzODkwMDQyfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
  ];

  return (
    <section className="relative z-10 mt-16 mb-8">
      <div className="mb-6">
        <h2 className="text-3xl mb-1">New Releases</h2>
        <p className="text-gray-400">Fresh tracks dropped this week</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {newSongs.map((song, index) => (
          <div
            key={index}
            className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 hover:border-purple-500/30"
          >
            {/* Cover */}
            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
              <ImageWithFallback
                src={song.cover}
                alt={song.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button 
                  onClick={() => onPlay(song.title, song.artist, song.cover)}
                  className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                >
                  <Play className="w-4 h-4 ml-0.5" fill="white" />
                </button>
              </div>
              
              {/* Trending Badge */}
              {song.trending && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-3 h-3" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h4 className="truncate mb-1 group-hover:text-purple-400 transition-colors">{song.title}</h4>
              <p className="text-sm text-gray-400 truncate mb-1">{song.artist}</p>
              <p className="text-xs text-gray-500">{song.releaseDate}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
