import React from 'react';
import { Play, Heart, MoreHorizontal, Trophy, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface SongsOfTheWeekProps {
  onPlay: (title: string, artist: string, cover: string) => void;
}

export function SongsOfTheWeek({ onPlay }: SongsOfTheWeekProps) {
  const songs = [
    {
      title: 'disappear ft 16th oct',
      artist: 'Blink (Dyniah)',
      duration: '3:45',
      cover: 'https://images.unsplash.com/photo-1762287730139-afc1af8f2d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Mzg0OTc4NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Lullaby',
      artist: 'Blink (Dyniah)',
      duration: '4:12',
      cover: 'https://images.unsplash.com/photo-1647173849212-b067e93c3fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMG11c2ljJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjM5NzI5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Down (sped up)',
      artist: 'Blink (Dyniah)',
      duration: '2:58',
      cover: 'https://images.unsplash.com/photo-1658843179014-e61b7a3d841e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwc3RhZ2V8ZW58MXx8fHwxNzYzODYyNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'The Taste of Sorrow',
      artist: 'Silent Echo',
      duration: '5:23',
      cover: 'https://images.unsplash.com/photo-1629426958038-a4cb6e3830a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZHMlMjBtdXNpY3xlbnwxfHx8fDE3NjM5Mzg5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Midnight Dreams',
      artist: 'Luna & The Stars',
      duration: '4:05',
      cover: 'https://images.unsplash.com/photo-1718217028088-a23cb3b277c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzYzOTY2ODk4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
  ];

  return (
    <section className="relative z-10 mt-16">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <Trophy className="w-8 h-8 text-purple-500" />
          <div>
            <h2 className="text-3xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Songs of the Week
            </h2>
            <p className="text-gray-400">Top 5 trending tracks this week</p>
          </div>
        </div>
      </div>

      <motion.div 
        className="rounded-3xl overflow-hidden bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 backdrop-blur-sm p-4"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="space-y-2">
          {songs.map((song, index) => (
            <motion.div
              key={index}
              className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-purple-500/30 cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ x: 8, scale: 1.01 }}
            >
              {/* Number with special styling for #1 */}
              <div className={`w-8 flex items-center justify-center ${
                index === 0 ? 'text-yellow-400' : 'text-gray-400 group-hover:text-white'
              } transition-colors relative`}>
                {index === 0 && (
                  <Sparkles className="w-4 h-4 absolute -top-2 -right-2 text-yellow-400" />
                )}
                <span className={index === 0 ? 'text-xl' : ''}>{index + 1}</span>
              </div>

              {/* Cover */}
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/5 flex-shrink-0 group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-all">
                <ImageWithFallback
                  src={song.cover}
                  alt={song.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.button 
                    onClick={() => onPlay(song.title, song.artist, song.cover)}
                    className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.2, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Play className="w-4 h-4 ml-0.5" fill="white" />
                  </motion.button>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="truncate group-hover:text-purple-400 transition-colors">{song.title}</h4>
                <p className="text-sm text-gray-400 truncate">{song.artist}</p>
              </div>

              {/* Duration */}
              <div className="text-gray-400 text-sm hidden sm:block">
                {song.duration}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <motion.button 
                  className="p-2 hover:bg-white/10 rounded-full transition-all"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart className="w-5 h-5 hover:text-pink-500 transition-colors" />
                </motion.button>
                <motion.button 
                  className="p-2 hover:bg-white/10 rounded-full transition-all"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MoreHorizontal className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}