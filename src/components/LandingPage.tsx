import React, { useState } from 'react';
import { Music, Play, Headphones, Heart, Zap, Shield, ChevronRight, Star, Users, Radio, TrendingUp, Globe, Sparkles, Check, Clock, Repeat, ListMusic, Search, Download } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface LandingPageProps {
  onEnterApp: () => void;
}

export function LandingPage({ onEnterApp }: LandingPageProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const features = [
    {
      icon: Zap,
      title: '100% Free Forever',
      description: 'No premium plans, no hidden costs. Just pure music streaming that never asks for your credit card.'
    },
    {
      icon: Shield,
      title: 'Zero Advertisements',
      description: 'Enjoy uninterrupted music without any ads. Ever. We believe music should flow without interruption.'
    },
    {
      icon: Heart,
      title: 'Unlimited Playlists',
      description: 'Create and share unlimited playlists with your favorite tracks. Organize your music your way.'
    },
    {
      icon: Headphones,
      title: 'High Quality Audio',
      description: 'Stream music in crystal clear quality for the best experience. Every note, every beat, perfectly clear.'
    },
    {
      icon: Users,
      title: 'Social Features',
      description: 'Share playlists, discover what friends are listening to, and connect through music.'
    },
    {
      icon: Radio,
      title: 'Smart Radio',
      description: 'Discover new music based on your taste. Our algorithms learn what you love.'
    },
    {
      icon: Download,
      title: 'Offline Listening',
      description: 'Download your favorite tracks and listen offline. Take your music anywhere.'
    },
    {
      icon: Globe,
      title: 'Global Access',
      description: 'Access millions of songs from around the world. No regional restrictions.'
    }
  ];

  const stats = [
    { value: '10M+', label: 'Songs Available' },
    { value: '500K+', label: 'Active Artists' },
    { value: '1M+', label: 'Happy Users' },
    { value: '0', label: 'Advertisements' }
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Launch the Demo',
      description: 'Click the demo button and instantly access our full music platform. No sign up required.',
      icon: Play
    },
    {
      step: '2',
      title: 'Explore & Discover',
      description: 'Browse millions of songs, create playlists, and discover new artists you\'ll love.',
      icon: Search
    },
    {
      step: '3',
      title: 'Listen & Enjoy',
      description: 'Stream unlimited music in high quality, completely free, with zero interruptions.',
      icon: Headphones
    }
  ];

  const comparisonFeatures = [
    { name: 'Price', asteroid: '100% Free', others: '$9.99-14.99/month' },
    { name: 'Ads', asteroid: 'Zero Ads', others: 'Frequent Ads' },
    { name: 'Skip Limits', asteroid: 'Unlimited', others: 'Limited Skips' },
    { name: 'Audio Quality', asteroid: 'High Quality', others: 'Premium Only' },
    { name: 'Playlists', asteroid: 'Unlimited', others: 'Limited' },
    { name: 'Offline Mode', asteroid: 'Yes', others: 'Premium Only' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Music Enthusiast',
      comment: 'I can\'t believe it\'s actually free! No ads, high quality, unlimited music. This is exactly what I\'ve been looking for.',
      rating: 5
    },
    {
      name: 'Mike Chen',
      role: 'DJ & Producer',
      comment: 'As a professional DJ, I need instant access to millions of tracks. Asteroid delivers without breaking the bank.',
      rating: 5
    },
    {
      name: 'Emma Rodriguez',
      role: 'College Student',
      comment: 'Finally a music platform that understands students! Free, no strings attached, and actually works perfectly.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#13131a] to-[#0a0a0f] text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
        <motion.div 
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        ></motion.div>
        <motion.div 
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        ></motion.div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 px-6 py-6 bg-black/20 backdrop-blur-xl border-b border-white/10 z-50">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div 
                className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Music className="w-7 h-7" />
              </motion.div>
              <div>
                <h1 className="text-2xl tracking-wider">ASTEROID</h1>
                <p className="text-xs text-gray-400">100% Free Music Platform</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => scrollToSection('features')}
                className="hidden md:block px-4 py-2 text-gray-300 hover:text-white transition-colors"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="hidden md:block px-4 py-2 text-gray-300 hover:text-white transition-colors"
              >
                How It Works
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="hidden md:block px-4 py-2 text-gray-300 hover:text-white transition-colors"
              >
                About
              </button>
              <motion.button
                onClick={onEnterApp}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-500 hover:to-pink-500 transition-all hover:shadow-lg hover:shadow-purple-500/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Try Demo Free
              </motion.button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 lg:py-32 mt-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full mb-6"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span className="text-sm">The World's First 100% Free Music Platform</span>
              </motion.div>

              <h1 className="text-5xl lg:text-7xl mb-6 leading-tight">
                Music Should Be
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Free For Everyone
                </span>
              </h1>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Experience unlimited music streaming without ads, without subscriptions, without limits. 
                Access 10 million+ songs, create unlimited playlists, and discover new artists - all completely free, forever.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <motion.button
                  onClick={onEnterApp}
                  className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-500 hover:to-pink-500 transition-all hover:shadow-lg hover:shadow-purple-500/50 text-lg"
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(168, 85, 247, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Play className="w-6 h-6" fill="white" />
                  <span>Start Listening Now</span>
                </motion.button>

                <motion.button 
                  className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Quick Features */}
              <div className="flex flex-wrap gap-4 mb-12">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-sm">No Credit Card</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-sm">No Ads Ever</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-sm">Instant Access</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-6 pt-12 border-t border-white/10">
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="text-3xl mb-1 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="relative aspect-square rounded-3xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1634717037148-4dc76c09a328?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGhlYWRwaG9uZXMlMjBuZW9ufGVufDF8fHx8MTc2MzkzMTkzN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Music Experience"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/40 to-pink-600/40"></div>
              </motion.div>

              {/* Floating Cards */}
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Shield className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-2xl mb-1">No Ads. Ever.</div>
                    <p className="text-sm text-gray-400">Pure music experience</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -top-6 -right-6 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-2xl mb-1">10M+ Songs</div>
                    <p className="text-sm text-gray-400">Always growing</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="container mx-auto px-6 py-20 bg-white/5 rounded-3xl my-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-4">How It Works</h2>
            <p className="text-xl text-gray-400">Get started in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6 text-3xl">
                    {item.step}
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl flex items-center justify-center mb-6">
                    <item.icon className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-2xl mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8 text-purple-500/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-400">Everything you need for the perfect music experience</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-purple-500/30 transition-all"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Comparison Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-4">Why Asteroid Stands Out</h2>
            <p className="text-xl text-gray-400">Compare us with traditional streaming platforms</p>
          </div>

          <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-b border-white/10">
              <div className="text-sm text-gray-400">Feature</div>
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full">
                  <Music className="w-4 h-4" />
                  <span>Asteroid</span>
                </div>
              </div>
              <div className="text-center text-gray-400">Others</div>
            </div>

            {comparisonFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="grid grid-cols-3 gap-4 p-6 border-b border-white/10 last:border-0 hover:bg-white/5 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-gray-300">{feature.name}</div>
                <div className="text-center">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded-full">
                    <Check className="w-4 h-4" />
                    {feature.asteroid}
                  </span>
                </div>
                <div className="text-center text-gray-500">{feature.others}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Visual Showcase Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-4">Experience the Platform</h2>
            <p className="text-xl text-gray-400">Beautiful interface, powerful features</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              className="relative rounded-3xl overflow-hidden group"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1756978303719-57095d8bd250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBtdXNpYyUyMGZlc3RpdmFsfGVufDF8fHx8MTc2Mzk3MzYyMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Concert Experience"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <div>
                  <h3 className="text-3xl mb-2">Discover Live Music</h3>
                  <p className="text-gray-300">Connect with artists and live performances</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative rounded-3xl overflow-hidden group"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1642177255157-fe900ab513e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMHByb2R1Y3Rpb258ZW58MXx8fHwxNzYzODU3NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Studio Quality"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <div>
                  <h3 className="text-3xl mb-2">Studio Quality Audio</h3>
                  <p className="text-gray-300">Crystal clear sound in every track</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative rounded-3xl overflow-hidden group md:col-span-2"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1732950092748-04ee6e485bda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZHMlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjM5NzM2MjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Music Collection"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <div>
                  <h3 className="text-3xl mb-2">Massive Music Library</h3>
                  <p className="text-gray-300">10 million+ tracks from every genre imaginable</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="about" className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-4">What Users Say</h2>
            <p className="text-xl text-gray-400">Join millions of satisfied music lovers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <span className="text-lg">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <div>{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="relative bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-3xl p-12 lg:p-20 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1617994452722-4145e196248b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGVxdWFsaXplciUyMHNvdW5kJTIwd2F2ZXN8ZW58MXx8fHwxNzYzOTczNjIxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Background"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative z-10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
              </motion.div>
              <h2 className="text-4xl lg:text-6xl mb-6">
                Ready to Experience
                <span className="block mt-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Music Without Limits?
                </span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join millions of music lovers enjoying unlimited, ad-free streaming. 
                No credit card required. No strings attached. Just pure music.
              </p>

              <motion.button
                onClick={onEnterApp}
                className="inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-500 hover:to-pink-500 transition-all hover:shadow-2xl hover:shadow-purple-500/50 text-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="w-6 h-6" fill="white" />
                <span>Launch Demo Now</span>
              </motion.button>

              <p className="text-sm text-gray-400 mt-6">
                No sign up required • Instant access • 100% free forever
              </p>

              <div className="flex flex-wrap justify-center gap-6 mt-8">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-sm">10M+ Songs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-sm">Zero Ads</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-sm">High Quality</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-sm">Unlimited Playlists</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Music className="w-6 h-6" />
              </div>
              <div>
                <h3 className="tracking-wider">ASTEROID</h3>
                <p className="text-xs text-gray-400">© Hetal Ganatra 2025 All rights reserved</p>
              </div>
            </div>

            <div className="flex gap-8 text-sm text-gray-400">
              <button className="hover:text-white transition-colors">About</button>
              <button className="hover:text-white transition-colors">Privacy</button>
              <button className="hover:text-white transition-colors">Terms</button>
              <button className="hover:text-white transition-colors">Contact</button>
              <button className="hover:text-white transition-colors">Support</button>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500 pt-6 border-t border-white/5">
            <p>Made by Hetal Ganatra for music lovers</p>
          </div>
        </footer>
      </div>
    </div>
  );
}