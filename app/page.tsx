'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-slate-900/95 backdrop-blur shadow-2xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            🛣️ RoadmapAI
          </div>
          <Link
            href="/roadmap"
            className="px-8 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Launch App →
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-6xl md:text-7xl font-black leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                AI-Powered Learning
              </span>
              <br />
              <span className="text-white">Paths in Seconds</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Get personalized roadmaps, voice commands, AI suggestions, and real-time previews. 
              Your career just got smarter.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Link
                href="/roadmap"
                className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-lg font-bold rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Start Generating →
              </Link>
              <button className="px-10 py-4 border-2 border-purple-500 text-purple-300 hover:bg-purple-500/10 text-lg font-bold rounded-xl transition-all duration-300">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Feature Cards - Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: '🎤',
                title: 'Voice Commands',
                desc: 'Just speak your learning goal'
              },
              {
                icon: '⚡',
                title: 'Instant Generation',
                desc: 'Roadmap in 10-30 seconds'
              },
              {
                icon: '🤖',
                title: 'AI Suggestions',
                desc: 'Smart recommendations included'
              },
              {
                icon: '👁️',
                title: 'Live Preview',
                desc: 'See roadmap as it builds'
              },
              {
                icon: '📊',
                title: 'Breakdown View',
                desc: 'Timeline and effort analysis'
              },
              {
                icon: '🔗',
                title: 'Shareable Links',
                desc: 'Share roadmaps with others'
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 border border-purple-500/30 hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Speak or Type', desc: 'Your learning goal' },
              { step: '2', title: 'Select Options', desc: 'Level, timeline, type' },
              { step: '3', title: 'Generate', desc: 'AI creates roadmap' },
              { step: '4', title: 'Export & Share', desc: 'Download or share' },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-white text-center mb-2">{item.title}</h3>
                <p className="text-gray-400 text-center text-sm">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[40%] h-1 bg-gradient-to-r from-purple-600 to-blue-600"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Premium Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: '🎯 Difficulty Analyzer',
                desc: 'See exact difficulty levels for each module with time estimates'
              },
              {
                title: '📈 Progress Tracker',
                desc: 'Visual progress bars for each learning phase'
              },
              {
                title: '💾 Favorites System',
                desc: 'Save and organize your favorite roadmaps'
              },
              {
                title: '🔄 Comparison Mode',
                desc: 'Compare different roadmaps side-by-side'
              },
              {
                title: '🌓 Dark/Light Mode',
                desc: 'Eye-friendly interface with theme switcher'
              },
              {
                title: '📱 Mobile Optimized',
                desc: 'Perfect experience on any device'
              },
              {
                title: '🔍 Smart Filters',
                desc: 'Filter by cost, time, difficulty, and more'
              },
              {
                title: '📚 Resource Hub',
                desc: 'Curated resources for each roadmap'
              },
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 border border-slate-600 hover:border-purple-500 transition-all">
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Goals */}
      <section className="py-20 px-6 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Career Paths Supported
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              '🤖 AI Engineer',
              '🧠 ML Developer',
              '💼 Placement Prep',
              '🚀 Project Onboarding',
              '🎨 Frontend Dev',
              '⚙️ Backend Dev',
              '🔗 Full-Stack Dev',
              '✨ Custom Path',
            ].map((goal, i) => (
              <div
                key={i}
                className="p-4 rounded-lg bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 text-center text-white font-semibold hover:border-purple-500 transition-all"
              >
                {goal}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { number: '50K+', label: 'Roadmaps Generated' },
              { number: '99%', label: 'Success Rate' },
              { number: '<30s', label: 'Generation Time' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <p className="text-xl text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">Ready to Transform Your Learning?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of learners building their perfect roadmap with AI
          </p>
          <Link
            href="/roadmap"
            className="inline-block px-12 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-xl font-bold rounded-xl transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 hover:scale-105"
          >
            Start Now - It's Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>Built with ❤️ using Next.js, OpenAI, and Supabase</p>
        </div>
      </footer>
    </div>
  );
}
