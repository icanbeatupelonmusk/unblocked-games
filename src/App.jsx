/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Gamepad2, 
  X, 
  Maximize2, 
  ChevronRight,
  TrendingUp,
  Clock,
  LayoutGrid
} from 'lucide-react';
import gamesData from './data/games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(gamesData.map(g => g.category))];
    return cats;
  }, []);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFullScreen = () => {
    const iframe = document.querySelector('iframe');
    if (iframe) {
      if (iframe.requestFullscreen) {
        iframe.requestFullscreen();
      } else if (iframe.webkitRequestFullscreen) { /* Safari */
        iframe.webkitRequestFullscreen();
      } else if (iframe.msRequestFullscreen) { /* IE11 */
        iframe.msRequestFullscreen();
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#0a0a0b]/80 backdrop-blur-md border-b border-[#27272a] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => { setSelectedGame(null); setActiveCategory('All'); }}
          >
            <div className="p-2 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
              <Gamepad2 className="w-6 h-6 text-emerald-500" />
            </div>
            <h1 className="text-xl font-bold tracking-tighter text-white">NOVA<span className="text-emerald-500">GAMES</span></h1>
          </div>

          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#18181b] border border-[#27272a] rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-zinc-600"
            />
          </div>

          <div className="flex items-center gap-4">
             <button className="text-xs uppercase tracking-widest font-semibold text-zinc-500 hover:text-white transition-colors text-zinc-500 hover:text-white transition-colors">
               Discord
             </button>
             <button className="px-4 py-2 bg-[#18181b] border border-[#27272a] rounded-lg text-sm font-medium hover:bg-[#27272a] transition-all">
               Login
             </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <AnimatePresence mode="wait">
          {selectedGame ? (
            <motion.div
              key="game-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between bg-[#18181b] p-4 rounded-xl border border-[#27272a]">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setSelectedGame(null)}
                    className="p-2 hover:bg-[#27272a] rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div>
                    <h2 className="text-lg font-bold text-white">{selectedGame.title}</h2>
                    <p className="text-xs text-emerald-500 font-medium uppercase tracking-wider">{selectedGame.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={toggleFullScreen}
                    className="p-2 hover:bg-[#27272a] rounded-lg transition-colors text-zinc-400 hover:text-white"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="aspect-video w-full bg-black rounded-2xl overflow-hidden border border-[#27272a] shadow-2xl relative group">
                <iframe 
                  src={selectedGame.iframeUrl}
                  className="w-full h-full border-none"
                  allow="fullscreen"
                  title={selectedGame.title}
                />
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-[#18181b] p-6 rounded-2xl border border-[#27272a]">
                    <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Description</h3>
                    <p className="text-zinc-300 leading-relaxed">{selectedGame.description}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-[#18181b] p-6 rounded-2xl border border-[#27272a]">
                    <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">You Might Like</h3>
                    <div className="space-y-3">
                      {gamesData.filter(g => g.id !== selectedGame.id).slice(0, 3).map(game => (
                        <div 
                          key={game.id}
                          className="flex gap-3 group cursor-pointer"
                          onClick={() => handleGameSelect(game)}
                        >
                          <img src={game.thumbnail} className="w-16 h-12 object-cover rounded-md border border-zinc-800 group-hover:border-emerald-500/50 transition-colors" alt={game.title} />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold truncate group-hover:text-emerald-500 transition-colors">{game.title}</h4>
                            <p className="text-[10px] text-zinc-500 uppercase tracking-tight">{game.category}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="main-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Hero Banner or Categories */}
              <div className="flex flex-wrap items-center gap-3">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-semibold transition-all border ${
                      activeCategory === cat 
                        ? 'bg-emerald-500 border-emerald-500 text-white' 
                        : 'bg-[#18181b] border-[#27272a] text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Grid Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LayoutGrid className="w-5 h-5 text-emerald-500" />
                  <h2 className="text-xl font-bold text-white">Browser Games</h2>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Trending</span>
                  <span className="flex items-center gap-1 opacity-50"><Clock className="w-3 h-3" /> New</span>
                </div>
              </div>

              {/* Games Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {filteredGames.length > 0 ? filteredGames.map((game, index) => (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group flex flex-col cursor-pointer"
                    onClick={() => handleGameSelect(game)}
                  >
                    <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#27272a] relative mb-3 group-hover:border-emerald-500/50 transition-all group-hover:scale-[1.02] duration-300">
                      <img 
                        src={game.thumbnail} 
                        alt={game.title} 
                        className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <div className="w-full flex items-center justify-between">
                          <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-tighter">Play Now</span>
                          <ChevronRight className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="px-1">
                      <h3 className="font-bold text-sm text-white group-hover:text-emerald-500 transition-colors uppercase tracking-tight">{game.title}</h3>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">{game.category}</p>
                    </div>
                  </motion.div>
                )) : (
                  <div className="col-span-full py-20 text-center space-y-4">
                    <p className="text-zinc-500 font-medium">No games found matching your search.</p>
                    <button 
                      onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                      className="text-emerald-500 text-sm font-bold underline transition-colors"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#27272a] bg-[#0a0a0b] py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-emerald-500" />
              <h2 className="text-xl font-bold tracking-tighter text-white">NOVA<span className="text-emerald-500">GAMES</span></h2>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">
              The ultimate destination for unblocked web games. Fast, secure, and always free.
            </p>
          </div>
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              {categories.slice(1, 5).map(cat => (
                <li key={cat} className="hover:text-emerald-500 cursor-pointer transition-colors">{cat}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li className="hover:text-emerald-500 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-emerald-500 cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-emerald-500 cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Newsletter</h4>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter email"
                className="bg-[#18181b] border border-[#27272a] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button className="bg-emerald-500 text-white font-bold py-2 rounded-lg text-sm hover:bg-emerald-600 transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[#27272a] text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} Nova Games. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
