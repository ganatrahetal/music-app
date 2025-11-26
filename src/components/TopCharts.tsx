import React from 'react';
import { Play, TrendingUp, TrendingDown, Minus, Flame } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface TopChartsProps {
  onPlay: (title: string, artist: string, cover: string) => void;
}

export function TopCharts({ onPlay }: TopChartsProps) {
  const songs = [
    {
      title: 'Blinding Lights',
      artist: 'The Weeknd',
      cover: 'https://images.unsplash.com/photo-1762287730139-afc1af8f2d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Mzg0OTc4NXww&ixlib=rb-4.1.0&q=80&w=1080',
      plays: '2.5B',
      trend: 'up',
      change: '+12'
    },
    {
      title: 'Save Your Tears',
      artist: 'The Weeknd',
      cover: 'https://images.unsplash.com/photo-1647173849212-b067e93c3fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMG11c2ljJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjM5NzI5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      plays: '1.8B',
      trend: 'up',
      change: '+5'
    },
    {
      title: 'Levitating',
      artist: 'Dua Lipa',
      cover: 'https://images.unsplash.com/photo-1658843179014-e61b7a3d841e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwc3RhZ2V8ZW58MXx8fHwxNzYzODYyNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      plays: '1.5B',
      trend: 'same',
      change: '0'
    },
    {
      title: 'Peaches',
      artist: 'Justin Bieber',
      cover: 'https://images.unsplash.com/photo-1629426958038-a4cb6e3830a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZHMlMjBtdXNpY3xlbnwxfHx8fDE3NjM5Mzg5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      plays: '1.3B',
      trend: 'down',
      change: '-2'
    },
    {
      title: 'Good 4 U',
      artist: 'Olivia Rodrigo',
      cover: 'https://images.unsplash.com/photo-1718217028088-a23cb3b277c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzYzOTY2ODk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      plays: '1.1B',
      trend: 'up',
      change: '+8'
    },
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-400" />;
      default:
        return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <section className="relative z-10 mt-16">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <Flame className="w-8 h-8 text-orange-500" />
          <div>
            <h2 className="text-3xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Global Top 50
            </h2>
            <p className="text-gray-400">The most played songs worldwide</p>
          </div>
        </div>
      </div>

      <motion.div 
        className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-900/20 to-red-900/20 border border-orange-500/20 backdrop-blur-sm p-6"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="space-y-3">
          {songs.map((song, index) => (
            <motion.div
              key={index}
              className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10 cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ x: 8 }}
            >
              {/* Rank with special styling for top 3 */}
              <div className={`w-10 h-10 flex items-center justify-center rounded-full ${
                index === 0 ? 'bg-gradient-to-br from-yellow-500 to-yellow-600 text-black' :
                index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-black' :
                index === 2 ? 'bg-gradient-to-br from-orange-600 to-orange-700 text-white' :
                'bg-white/5 text-gray-400 group-hover:text-white'
              } transition-colors flex-shrink-0`}>
                <span className="text-lg">{index + 1}</span>
              </div>

              {/* Cover */}
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/5 flex-shrink-0 group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all">
                <ImageWithFallback
                  src={song.cover}
                  alt={song.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.button 
                    onClick={() => onPlay(song.title, song.artist, song.cover)}
                    className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.2, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Play className="w-5 h-5 ml-0.5" fill="white" />
                  </motion.button>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="truncate group-hover:text-purple-400 transition-colors">{song.title}</h4>
                <p className="text-sm text-gray-400 truncate">{song.artist}</p>
              </div>

              {/* Plays */}
              <div className="hidden md:block text-sm text-gray-400">
                {song.plays} plays
              </div>

              {/* Trend */}
              <motion.div 
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
                  song.trend === 'up' ? 'bg-green-500/20 text-green-400' :
                  song.trend === 'down' ? 'bg-red-500/20 text-red-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}
                whileHover={{ scale: 1.1 }}
              >
                {getTrendIcon(song.trend)}
                <span className="text-sm">{song.change}</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
