import React from 'react';
import { Music, Headphones, Radio, Mic2, Disc3, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

export function GenreSection() {
  const genres = [
    { name: 'Pop', icon: Music, color: 'from-pink-500 to-rose-500', count: '2.5M' },
    { name: 'Rock', icon: Disc3, color: 'from-orange-500 to-red-500', count: '1.8M' },
    { name: 'Hip Hop', icon: Mic2, color: 'from-purple-500 to-indigo-500', count: '2.1M' },
    { name: 'Electronic', icon: Radio, color: 'from-cyan-500 to-blue-500', count: '1.5M' },
    { name: 'Jazz', icon: Headphones, color: 'from-amber-500 to-yellow-500', count: '890K' },
    { name: 'Classical', icon: Volume2, color: 'from-emerald-500 to-teal-500', count: '750K' },
  ];

  return (
    <section className="relative z-10 mt-16">
      <div className="mb-6">
        <h2 className="text-3xl mb-1 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Browse by Genre
        </h2>
        <p className="text-gray-400">Explore millions of tracks across all genres</p>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-6  gap-4">
        {genres.map((genre, index) => (
          <motion.div
            key={index}
            className="group relative cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <div className={`relative aspect-square rounded-2xl bg-gradient-to-br ${genre.color} p-6 overflow-hidden border border-white/20 group-hover:border-white/40 transition-all shadow-lg group-hover:shadow-2xl`}>
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-black rounded-full blur-xl"></div>
              </div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <genre.icon className="w-10 h-10 text-white" />
                </motion.div>
                
                <div>
                  <h3 className="text-xl mb-1 text-white">{genre.name}</h3>
                  <p className="text-sm text-white/80">{genre.count} songs</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
