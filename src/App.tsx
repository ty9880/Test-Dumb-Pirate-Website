/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";
import { motion } from "motion/react";
import { Anchor, Compass, Map, Ship, Skull, Swords, Waves } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0502] text-[#e0d8d0] overflow-x-hidden">
      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1920&q=80"
            alt="Dark stormy sea"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0502]" />
        </div>

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Skull className="w-16 h-16 mx-auto mb-6 text-[#ff4e00] drop-shadow-[0_0_15px_rgba(255,78,0,0.5)]" />
            <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-tighter uppercase">
              The Jolly Roger
            </h1>
            <p className="text-xl md:text-2xl font-serif italic text-gray-400 max-w-2xl mx-auto">
              "Dead men tell no tales, but the sea remembers everything."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12"
          >
            <button className="px-8 py-4 bg-[#ff4e00] hover:bg-[#e64600] text-black font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto">
              <Anchor className="w-5 h-5" />
              Join the Crew
            </button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
        >
          <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-gray-500 rounded-full" />
          </div>
        </motion.div>
      </header>

      {/* Features Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <FeatureCard
            icon={<Map className="w-8 h-8" />}
            title="Hidden Treasures"
            description="Follow the ancient maps to find gold buried deep within the forgotten islands."
          />
          <FeatureCard
            icon={<Ship className="w-8 h-8" />}
            title="The Black Pearl"
            description="Command the fastest ship in the seven seas and outrun the Royal Navy."
          />
          <FeatureCard
            icon={<Swords className="w-8 h-8" />}
            title="Pirate Code"
            description="Honor the code or walk the plank. Loyalty is the only currency that matters."
          />
        </div>
      </section>

      {/* Atmospheric Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[#1a100a] transform -skew-y-3" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <Compass className="w-12 h-12 mx-auto mb-8 text-[#ff4e00] animate-spin-slow" />
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Chart Your Own Course</h2>
          <p className="text-lg text-gray-400 leading-relaxed mb-12">
            The horizon is wide and the wind is in our favor. Whether you seek fame, fortune, or the simple freedom of the open water, your journey begins here. No king, no master, only the sea.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Stat label="Islands Explored" value="42" />
            <Stat label="Gold Doubloons" value="12.5k" />
            <Stat label="Crew Members" value="150+" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center text-gray-500 text-sm">
        <div className="flex justify-center gap-6 mb-6">
          <Waves className="w-5 h-5 hover:text-[#ff4e00] cursor-pointer transition-colors" />
          <Anchor className="w-5 h-5 hover:text-[#ff4e00] cursor-pointer transition-colors" />
          <Skull className="w-5 h-5 hover:text-[#ff4e00] cursor-pointer transition-colors" />
        </div>
        <p>© 1720 The Jolly Roger. All rights reserved. No quarter given.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
    >
      <div className="w-16 h-16 bg-[#ff4e00]/20 rounded-xl flex items-center justify-center mb-6 text-[#ff4e00] group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string, value: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-[#ff4e00] mb-1">{value}</div>
      <div className="text-xs uppercase tracking-widest text-gray-500">{label}</div>
    </div>
  );
}

