import React from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

export function ArtistsSection() {
  const artists = [
    { 
      name: 'The Lone Contraband', 
      genre: 'Rock',
      image: 'https://images.unsplash.com/photo-1762287730139-afc1af8f2d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Mzg0OTc4NXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Cmay', 
      genre: 'Electronic',
      image: 'https://images.unsplash.com/photo-1647173849212-b067e93c3fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMG11c2ljJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjM5NzI5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Skid', 
      genre: 'Hip Hop',
      image: 'https://images.unsplash.com/photo-1629426958038-a4cb6e3830a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZHMlMjBtdXNpY3xlbnwxfHx8fDE3NjM5Mzg5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'p*Terrified', 
      genre: 'Alternative',
      image: 'https://images.unsplash.com/photo-1718217028088-a23cb3b277c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzYzOTY2ODk4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Fourty Seven', 
      genre: 'Indie',
      image: 'https://images.unsplash.com/photo-1658843179014-e61b7a3d841e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwc3RhZ2V8ZW58MXx8fHwxNzYzODYyNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
  ];

  return (
    <section className="relative z-10 mt-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl mb-1 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Artists of the Month
          </h2>
          <p className="text-gray-400">Trending artists you should know</p>
        </div>
        <div className="flex gap-2">
          <motion.button 
            className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
          <motion.button 
            className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
        {artists.map((artist, index) => (
          <motion.div 
            key={index}
            className="group relative cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-white/5 border border-white/10 group-hover:border-purple-500/50 transition-all">
              <ImageWithFallback
                src={artist.image}
                alt={artist.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Play Button */}
              <motion.button 
                className="absolute bottom-4 right-4 w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg shadow-purple-500/50"
                whileHover={{ scale: 1.2, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <Play className="w-5 h-5 ml-0.5" fill="white" />
              </motion.button>
            </div>
            
            <h3 className="mb-1 group-hover:text-purple-400 transition-colors truncate">{artist.name}</h3>
            <p className="text-sm text-gray-400">{artist.genre}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}