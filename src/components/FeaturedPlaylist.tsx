import React from 'react';
import { Play, Clock, Music2, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface FeaturedPlaylistProps {
  onPlay: (title: string, artist: string, cover: string) => void;
}

export function FeaturedPlaylist({ onPlay }: FeaturedPlaylistProps) {
  const coverImage = 'https://images.unsplash.com/photo-1648260029310-5f1da359af9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBsaWdodHN8ZW58MXx8fHwxNzYzODkwMDQyfDA&ixlib=rb-4.1.0&q=80&w=1080';

  return (
    <section className="relative z-10 mt-16">
      <div className="mb-6">
        <h2 className="text-3xl mb-1 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Featured Playlist
        </h2>
        <p className="text-gray-400">November 2024 Edition</p>
      </div>

      <motion.div 
        className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 backdrop-blur-sm shadow-2xl shadow-purple-500/20"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {/* Animated Background Glow */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-0 left-0 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"
            animate={{ 
              scale: [1.3, 1, 1.3],
              opacity: [0.5, 0.3, 0.5]
            }}
            transition={{ duration: 5, repeat: Infinity, delay: 1.5 }}
          />
        </div>

        <div className="relative grid md:grid-cols-2 gap-8 p-8">
          {/* Left: Cover Art */}
          <motion.div 
            className="relative group"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <ImageWithFallback
                src={coverImage}
                alt="Featured Playlist Cover"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-2xl opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-2xl opacity-50"></div>
            
            {/* Play Button Overlay */}
            <motion.button 
              onClick={() => onPlay('Summer Vibes 2024', 'Various Artists', coverImage)}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/50 opacity-0 group-hover:opacity-100"
              whileHover={{ scale: 1.2, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Play className="w-8 h-8 ml-1" fill="white" />
            </motion.button>
          </motion.div>

          {/* Right: Details */}
          <div className="flex flex-col justify-center relative z-10">
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-500/40 rounded-full text-sm mb-4 w-fit"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
              <span>PLAYLIST OF THE MONTH</span>
            </motion.div>
            
            <h3 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Summer Vibes 2024
            </h3>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Get ready for the ultimate summer experience with our carefully curated playlist featuring the hottest tracks of the season. From chart-toppers to hidden gems, this collection has everything you need to keep the party going all summer long.
            </p>

            <div className="flex items-center gap-6 text-sm text-gray-400 mb-8">
              <motion.div 
                className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              >
                <Music2 className="w-4 h-4 text-purple-400" />
                <span>50 Songs</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              >
                <Clock className="w-4 h-4 text-pink-400" />
                <span>3h 24m</span>
              </motion.div>
            </div>

            <motion.button 
              onClick={() => onPlay('Summer Vibes 2024', 'Various Artists', coverImage)}
              className="w-fit flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-500/30"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(168, 85, 247, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-5 h-5" fill="white" />
              <span className="text-lg">Play Now</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}