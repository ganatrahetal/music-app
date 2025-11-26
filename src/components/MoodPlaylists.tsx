import React from 'react';
import { Play, Sun, Moon, Coffee, Zap, Heart, CloudRain } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface MoodPlaylistsProps {
  onPlay: (title: string, artist: string, cover: string) => void;
}

export function MoodPlaylists({ onPlay }: MoodPlaylistsProps) {
  const moods = [
    {
      name: 'Energetic',
      icon: Zap,
      description: 'Pump up your energy',
      color: 'from-yellow-500 to-orange-500',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmVyZ2V0aWMlMjBtdXNpYyUyMGNvbmNlcnR8ZW58MXx8fHwxNzYzOTcyOTc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tracks: 150
    },
    {
      name: 'Chill Vibes',
      icon: Coffee,
      description: 'Relax and unwind',
      color: 'from-blue-500 to-cyan-500',
      cover: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsbCUyMG11c2ljJTIwdmlicXN8ZW58MXx8fHwxNzYzOTcyOTc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tracks: 200
    },
    {
      name: 'Romantic',
      icon: Heart,
      description: 'Love is in the air',
      color: 'from-pink-500 to-rose-500',
      cover: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMG11c2ljfGVufDF8fHx8MTc2Mzk3Mjk3N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      tracks: 175
    },
    {
      name: 'Morning Boost',
      icon: Sun,
      description: 'Start your day right',
      color: 'from-amber-500 to-yellow-500',
      cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JuaW5nJTIwbXVzaWN8ZW58MXx8fHwxNzYzOTcyOTc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tracks: 120
    },
    {
      name: 'Night Owl',
      icon: Moon,
      description: 'For late night sessions',
      color: 'from-indigo-500 to-purple-500',
      cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMG11c2ljfGVufDF8fHx8MTc2Mzk3Mjk3N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      tracks: 180
    },
    {
      name: 'Rainy Days',
      icon: CloudRain,
      description: 'Cozy and contemplative',
      color: 'from-slate-500 to-gray-500',
      cover: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWlueSUyMG11c2ljfGVufDF8fHx8MTc2Mzk3Mjk3N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      tracks: 140
    },
  ];

  return (
    <section className="relative z-10 mt-16">
      <div className="mb-6">
        <h2 className="text-3xl mb-1 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Music for Every Mood
        </h2>
        <p className="text-gray-400">Curated playlists to match your feelings</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {moods.map((mood, index) => (
          <motion.div
            key={index}
            className="group relative cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <div className="relative h-64 rounded-3xl overflow-hidden border border-white/10 group-hover:border-white/30 transition-all shadow-lg group-hover:shadow-2xl">
              {/* Background Image */}
              <ImageWithFallback
                src={mood.cover}
                alt={mood.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${mood.color} opacity-60 group-hover:opacity-70 transition-opacity`}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                {/* Icon */}
                <motion.div 
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center self-start"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <mood.icon className="w-6 h-6 text-white" />
                </motion.div>

                {/* Bottom Info */}
                <div>
                  <h3 className="text-2xl mb-1 text-white">{mood.name}</h3>
                  <p className="text-white/80 text-sm mb-3">{mood.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">{mood.tracks} tracks</span>
                    <motion.button
                      onClick={() => onPlay(mood.name, 'Various Artists', mood.cover)}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                      whileHover={{ scale: 1.2, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Play className="w-5 h-5 text-black ml-0.5" fill="black" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
