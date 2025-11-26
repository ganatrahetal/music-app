import React from 'react';
import { ArtistsSection } from './ArtistsSection';
import { FeaturedPlaylist } from './FeaturedPlaylist';
import { SongsOfTheWeek } from './SongsOfTheWeek';
import { SongDiscovery } from './SongDiscovery';
import { NewSongs } from './NewSongs';
import { GenreSection } from './GenreSection';
import { TopCharts } from './TopCharts';
import { MoodPlaylists } from './MoodPlaylists';
import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Star, Music2 } from 'lucide-react';

interface HomePageProps {
  onPlay: (title: string, artist: string, cover: string) => void;
}

export function HomePage({ onPlay }: HomePageProps) {
  return (
    <div className="relative">
      {/* Hero Welcome Section */}
      <motion.div 
        className="relative mt-8 mb-12 rounded-3xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative bg-gradient-to-r from-purple-900/40 via-pink-900/40 to-purple-900/40 border border-purple-500/30 p-12 rounded-3xl backdrop-blur-sm">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div 
              className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 w-64 h-64 bg-pink-600/20 rounded-full blur-3xl"
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.5, 0.3, 0.5]
              }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            />
          </div>

          <div className="relative z-10">
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-500/40 rounded-full mb-4"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Welcome to Asteroid</span>
            </motion.div>
            
            <h1 className="text-5xl lg:text-6xl mb-4">
              Discover Your
              <span className="block mt-2 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Perfect Sound
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-2xl">
              Explore millions of tracks, create unlimited playlists, and enjoy ad-free music streaming - completely free, forever.
            </p>

            <div className="flex flex-wrap gap-6 mt-8">
              <motion.div 
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl">10M+</div>
                  <div className="text-sm text-gray-400">Songs</div>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl">500K+</div>
                  <div className="text-sm text-gray-400">Artists</div>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-rose-600 rounded-full flex items-center justify-center">
                  <Music2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl">100%</div>
                  <div className="text-sm text-gray-400">Free</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content Sections with staggered animations */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <ArtistsSection />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <GenreSection />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <FeaturedPlaylist onPlay={onPlay} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <TopCharts onPlay={onPlay} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <SongsOfTheWeek onPlay={onPlay} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <MoodPlaylists onPlay={onPlay} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <SongDiscovery onPlay={onPlay} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      >
        <NewSongs onPlay={onPlay} />
      </motion.div>
    </div>
  );
}