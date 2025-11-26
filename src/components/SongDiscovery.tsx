import React from 'react';
import { Play, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SongDiscoveryProps {
  onPlay: (title: string, artist: string, cover: string) => void;
}

export function SongDiscovery({ onPlay }: SongDiscoveryProps) {
  const discoveries = [
    {
      title: 'Neon Nights',
      artist: 'Cyber Dreams',
      genre: 'Electronic',
      cover: 'https://images.unsplash.com/photo-1647173849212-b067e93c3fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMG11c2ljJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjM5NzI5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Wonder Walls',
      artist: 'The Indie Collective',
      genre: 'Indie Rock',
      cover: 'https://images.unsplash.com/photo-1762287730139-afc1af8f2d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Mzg0OTc4NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Golden Hour',
      artist: 'Sunset Boulevard',
      genre: 'Pop',
      cover: 'https://images.unsplash.com/photo-1658843179014-e61b7a3d841e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwc3RhZ2V8ZW58MXx8fHwxNzYzODYyNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Dance Music',
      artist: 'Beat Masters',
      genre: 'House',
      cover: 'https://images.unsplash.com/photo-1648260029310-5f1da359af9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBsaWdodHN8ZW58MXx8fHwxNzYzODkwMDQyfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Hip-Hop Dreams',
      artist: 'Urban Flow',
      genre: 'Hip Hop',
      cover: 'https://images.unsplash.com/photo-1629426958038-a4cb6e3830a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZHMlMjBtdXNpY3xlbnwxfHx8fDE3NjM5Mzg5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
  ];

  return (
    <section className="relative z-10 mt-16">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-6 h-6 text-yellow-400" />
          <h2 className="text-3xl">Song Discovery</h2>
        </div>
        <p className="text-gray-400">Personalized recommendations just for you</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {discoveries.map((song, index) => (
          <div
            key={index}
            className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-purple-500/50 transition-all hover:scale-105"
          >
            {/* Cover */}
            <div className="relative aspect-square">
              <ImageWithFallback
                src={song.cover}
                alt={song.title}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              
              {/* Play Button */}
              <button 
                onClick={() => onPlay(song.title, song.artist, song.cover)}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-xl"
              >
                <Play className="w-6 h-6 ml-0.5" fill="white" />
              </button>
              
              {/* Genre Badge */}
              <div className="absolute top-3 right-3 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs border border-white/20">
                {song.genre}
              </div>
            </div>
            
            {/* Info */}
            <div className="p-4">
              <h4 className="mb-1 truncate group-hover:text-purple-400 transition-colors">{song.title}</h4>
              <p className="text-sm text-gray-400 truncate">{song.artist}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
