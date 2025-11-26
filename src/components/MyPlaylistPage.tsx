import React, { useState } from 'react';
import { Play, Heart, MoreHorizontal, Plus, Clock, Music2, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MyPlaylistPageProps {
  onPlay: (title: string, artist: string, cover: string) => void;
}

export function MyPlaylistPage({ onPlay }: MyPlaylistPageProps) {
  const [playlists, setPlaylists] = useState([
    {
      id: 1,
      name: 'Workout Mix',
      songCount: 24,
      duration: '1h 48m',
      cover: 'https://images.unsplash.com/photo-1647173849212-b067e93c3fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMG11c2ljJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjM5NzI5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      name: 'Chill Vibes',
      songCount: 36,
      duration: '2h 24m',
      cover: 'https://images.unsplash.com/photo-1762287730139-afc1af8f2d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Mzg0OTc4NXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      name: 'Late Night Drive',
      songCount: 18,
      duration: '1h 12m',
      cover: 'https://images.unsplash.com/photo-1658843179014-e61b7a3d841e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwc3RhZ2V8ZW58MXx8fHwxNzYzODYyNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 4,
      name: 'Party Hits',
      songCount: 42,
      duration: '3h 6m',
      cover: 'https://images.unsplash.com/photo-1648260029310-5f1da359af9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBsaWdodHN8ZW58MXx8fHwxNzYzODkwMDQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ]);

  const favoriteSongs = [
    {
      title: 'Electric Love',
      artist: 'Nova Smith',
      duration: '3:45',
      cover: 'https://images.unsplash.com/photo-1647173849212-b067e93c3fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMG11c2ljJTIwcHJvZHVjdGlvbnxlbnwxfHx8fDE3NjM5NzI5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Summer Breeze',
      artist: 'Coastal Dreams',
      duration: '4:12',
      cover: 'https://images.unsplash.com/photo-1658843179014-e61b7a3d841e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwc3RhZ2V8ZW58MXx8fHwxNzYzODYyNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Neon Nights',
      artist: 'Cyber Dreams',
      duration: '3:28',
      cover: 'https://images.unsplash.com/photo-1762287730139-afc1af8f2d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Mzg0OTc4NXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Midnight Dreams',
      artist: 'Luna & The Stars',
      duration: '4:05',
      cover: 'https://images.unsplash.com/photo-1718217028088-a23cb3b277c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzYzOTY2ODk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="relative z-10 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl mb-2">My Playlists</h1>
        <p className="text-gray-400">Your personal music collections</p>
      </div>

      {/* Create New Playlist */}
      <button className="mb-8 flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl hover:from-purple-600/30 hover:to-pink-600/30 transition-all">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
          <Plus className="w-6 h-6" />
        </div>
        <div className="text-left">
          <h3 className="mb-0.5">Create New Playlist</h3>
          <p className="text-sm text-gray-400">Start curating your music</p>
        </div>
      </button>

      {/* Playlists Grid */}
      <section className="mb-12">
        <h2 className="text-2xl mb-6">Your Playlists</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all hover:scale-105"
            >
              {/* Cover */}
              <div className="relative aspect-square">
                <ImageWithFallback
                  src={playlist.cover}
                  alt={playlist.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                
                {/* Play Button */}
                <button 
                  onClick={() => onPlay(playlist.name, 'Playlist', playlist.cover)}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-xl"
                >
                  <Play className="w-6 h-6 ml-0.5" fill="white" />
                </button>

                {/* Delete Button */}
                <button className="absolute top-3 right-3 p-2 bg-black/60 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              {/* Info */}
              <div className="p-4">
                <h3 className="mb-2 group-hover:text-purple-400 transition-colors">{playlist.name}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Music2 className="w-3 h-3" />
                    <span>{playlist.songCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{playlist.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Favorite Songs */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
          <h2 className="text-2xl">Favorite Songs</h2>
        </div>
        <div className="space-y-2">
          {favoriteSongs.map((song, index) => (
            <div
              key={index}
              className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
            >
              {/* Cover */}
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                <ImageWithFallback
                  src={song.cover}
                  alt={song.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => onPlay(song.title, song.artist, song.cover)}
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Play className="w-4 h-4 text-black ml-0.5" fill="black" />
                  </button>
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
                <button className="p-2 hover:bg-white/10 rounded-full transition-all">
                  <Heart className="w-5 h-5 text-pink-500" fill="currentColor" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-full transition-all">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
