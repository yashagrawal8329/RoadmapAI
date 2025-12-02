'use client';
import React, { useEffect, useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { RoadmapInput, RoadmapOutput } from '@/types/roadmap';
import RoadmapFlowchart from '../components/RoadmapFlowchart';
import DetailedFlowchart from '../components/DetailedFlowchart';

export default function RoadmapPage() {
  const [goal, setGoal] = useState('AI Engineer');
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [duration, setDuration] = useState('3 months');
  const [roadmapType, setRoadmapType] = useState('Learning Roadmap');
  const [extra, setExtra] = useState('');
  const [projectHierarchy] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<RoadmapOutput | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [showPreview, setShowPreview] = useState(false);
  const [favorites, setFavorites] = useState<RoadmapOutput[]>([]);
  const [showFlowchart, setShowFlowchart] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [showResourceMap, setShowResourceMap] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [difficultyChart, setDifficultyChart] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState<string>('');
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [checkedItems, setCheckedItems] = useState<boolean[]>([]);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'sentence' | 'flowchart' | 'both'>('both');
  const [flowchartType, setFlowchartType] = useState<'simple' | 'detailed'>('detailed');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      recognitionRef.current = new SpeechRecognitionAPI();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        if (transcript.includes('ai engineer')) setGoal('AI Engineer');
        else if (transcript.includes('ml developer')) setGoal('ML Developer');
        else if (transcript.includes('frontend')) setGoal('Frontend Developer');
        else if (transcript.includes('backend')) setGoal('Backend Developer');
        else if (transcript.includes('full stack')) setGoal('Full-Stack Developer');
        else if (transcript.includes('beginner')) setSkillLevel('Beginner');
        else if (transcript.includes('intermediate')) setSkillLevel('Intermediate');
        else if (transcript.includes('advanced')) setSkillLevel('Advanced');
        else if (transcript.includes('1 month')) setDuration('1 month');
        else if (transcript.includes('3 months')) setDuration('3 months');
        else if (transcript.includes('6 months')) setDuration('6 months');
        else if (transcript.includes('1 year')) setDuration('1 year');
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    const uid = localStorage.getItem('user_id');
    if (uid) setUserId(uid);
    else {
      const newUid = `user-${Date.now()}`;
      localStorage.setItem('user_id', newUid);
      setUserId(newUid);
    }

    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  const startVoiceInput = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  async function generateRoadmap(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    setSaved(false);

    const payload: RoadmapInput = {
      goal,
      skill_level: skillLevel,
      duration,
      roadmap_type: roadmapType,
      extra_preferences: extra,
      project_hierarchy: projectHierarchy,
      user_id: userId,
    };

    try {
      const res = await fetch('/api/roadmap/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to generate roadmap');
      }

      const data = (await res.json()) as RoadmapOutput;
      setResult(data);
      setSaved(true);

      // Show success toast
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  function downloadMarkdown() {
    if (!result) return;
    const blob = new Blob([result.ai_response], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `roadmap-${goal.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function copyToClipboard() {
    if (!result) return;
    navigator.clipboard.writeText(result.ai_response).then(() => {
      alert('✅ Copied to clipboard!');
    });
  }

  function addToFavorites() {
    if (!result) return;
    const newFavorites = [...favorites, result];
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    alert('⭐ Added to favorites!');
  }

  function generateShareLink() {
    if (!result) return;
    const link = `${window.location.origin}/roadmap?share=${btoa(JSON.stringify(result))}`;
    navigator.clipboard.writeText(link);
    alert('🔗 Share link copied!');
  }

  const bgClass = darkMode ? 'bg-slate-950' : 'bg-white';
  const textClass = darkMode ? 'text-white' : 'text-slate-900';
  const inputClass = darkMode
    ? 'bg-slate-800 border-slate-700 text-white'
    : 'bg-gray-100 border-gray-300 text-slate-900';

  return (
    <div className={`min-h-screen ${bgClass} ${textClass} transition-colors duration-300`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-slate-900' : 'bg-gray-100'} border-b ${darkMode ? 'border-slate-800' : 'border-gray-200'} sticky top-0 z-40`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            🛣️ RoadmapAI
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-gray-200'} transition-all`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1">
            <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-6 space-y-5 sticky top-20`}>
              <h2 className="text-2xl font-bold">Build Your Path</h2>

              <form onSubmit={generateRoadmap} className="space-y-5">
                {/* Voice Input Button */}
                <button
                  type="button"
                  onClick={startVoiceInput}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    isListening
                      ? 'bg-red-500 text-white animate-pulse'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg'
                  }`}
                >
                  {isListening ? '🎤 Listening...' : '🎤 Voice Input'}
                </button>

                {/* Goal */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Goal</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${inputClass}`}
                  >
                    <option>AI Engineer</option>
                    <option>ML Developer</option>
                    <option>Placement Prep</option>
                    <option>Project Onboarding</option>
                    <option>Frontend Developer</option>
                    <option>Backend Developer</option>
                    <option>Full-Stack Developer</option>
                  </select>
                </div>

                {/* Skill Level */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Skill Level</label>
                  <select
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${inputClass}`}
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Timeline</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${inputClass}`}
                  >
                    <option>1 month</option>
                    <option>3 months</option>
                    <option>6 months</option>
                    <option>1 year</option>
                  </select>
                </div>

                {/* Roadmap Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Roadmap Type</label>
                  <select
                    value={roadmapType}
                    onChange={(e) => setRoadmapType(e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${inputClass}`}
                  >
                    <option>Learning Roadmap</option>
                    <option>Career Roadmap</option>
                    <option>Project-based Roadmap</option>
                    <option>Custom Roadmap</option>
                  </select>
                </div>

                {/* Extra Preferences */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Extra Preferences</label>
                  <textarea
                    value={extra}
                    onChange={(e) => setExtra(e.target.value)}
                    placeholder="e.g., Focus on frameworks, include project ideas..."
                    rows={3}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none ${inputClass}`}
                  />
                </div>

                {/* Error Display */}
                {error && (
                  <div className="p-3 bg-red-500/20 border border-red-500 text-red-400 rounded-lg text-sm">
                    ⚠️ {error}
                  </div>
                )}

                {/* Generate Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-all duration-200 shadow-lg"
                >
                  {loading ? '✨ Generating...' : '🚀 Generate Roadmap'}
                </button>

                {/* Success Message */}
                {saved && (
                  <p className="text-sm text-green-400 font-medium text-center">
                    ✓ Saved to your history
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Loading State */}
            {loading && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-12 text-center`}>
                <div className="inline-block">
                  <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="mt-6 text-lg font-semibold">Generating your personalized roadmap...</p>
                <p className="text-gray-500 text-sm mt-2">This usually takes 10-30 seconds</p>
              </div>
            )}

            {/* Result Display */}
            {result && !loading && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-3xl font-bold">Your Roadmap</h2>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowPreview(!showPreview)}
                      className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                      title="Toggle preview"
                    >
                      👁️
                    </button>
                  </div>
                </div>

                {/* View Mode Selector */}
                <div className="flex gap-2 mb-6 border-b border-slate-700 pb-4">
                  <button
                    onClick={() => setViewMode('sentence')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      viewMode === 'sentence'
                        ? 'bg-blue-600 text-white'
                        : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                    }`}
                  >
                    📝 Text View
                  </button>
                  <button
                    onClick={() => setViewMode('flowchart')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      viewMode === 'flowchart'
                        ? 'bg-blue-600 text-white'
                        : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                    }`}
                  >
                    📊 Flowchart View
                  </button>
                  <button
                    onClick={() => setViewMode('both')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      viewMode === 'both'
                        ? 'bg-blue-600 text-white'
                        : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                    }`}
                  >
                    📋 Both Views
                  </button>
                </div>

                {/* Sentence View */}
                {(viewMode === 'sentence' || viewMode === 'both') && (
                  <div className={`${darkMode ? 'bg-slate-800' : 'bg-white'} rounded-lg p-6 mb-6 max-h-96 overflow-y-auto`}>
                    <h3 className="text-xl font-bold mb-4">📝 Text Description</h3>
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <ReactMarkdown>{result.ai_response}</ReactMarkdown>
                    </div>
                  </div>
                )}

                {/* Flowchart View */}
                {(viewMode === 'flowchart' || viewMode === 'both') && (
                  <div className={`${darkMode ? 'bg-slate-800' : 'bg-white'} rounded-lg p-6 mb-6 overflow-auto`}>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold">📊 Flowchart Visualization</h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setFlowchartType('simple')}
                          className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                            flowchartType === 'simple'
                              ? 'bg-blue-600 text-white'
                              : `${darkMode ? 'bg-slate-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`
                          }`}
                        >
                          Simple
                        </button>
                        <button
                          onClick={() => setFlowchartType('detailed')}
                          className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                            flowchartType === 'detailed'
                              ? 'bg-blue-600 text-white'
                              : `${darkMode ? 'bg-slate-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`
                          }`}
                        >
                          Detailed
                        </button>
                      </div>
                    </div>

                    {flowchartType === 'simple' ? (
                      <RoadmapFlowchart 
                        goal={goal} 
                        duration={duration} 
                        skillLevel={skillLevel}
                        darkMode={darkMode}
                        roadmapText={result.ai_response}
                      />
                    ) : (
                      <DetailedFlowchart 
                        goal={goal} 
                        duration={duration} 
                        skillLevel={skillLevel}
                        darkMode={darkMode}
                        roadmapText={result.ai_response}
                      />
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                  <button
                    onClick={downloadMarkdown}
                    className="px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all duration-200"
                  >
                    📥 Download
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-200"
                  >
                    📋 Copy
                  </button>
                  <button
                    onClick={addToFavorites}
                    className="px-4 py-2.5 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-semibold transition-all duration-200"
                  >
                    ⭐ Favorite
                  </button>
                  <button
                    onClick={generateShareLink}
                    className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all duration-200"
                  >
                    🔗 Share
                  </button>
                </div>

                {/* Metadata */}
                <details className={`p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-gray-100'}`}>
                  <summary className="font-bold cursor-pointer">📊 View Details</summary>
                  <pre className="mt-3 text-xs overflow-x-auto p-3 rounded bg-slate-950 text-green-400">
                    {JSON.stringify(result.metadata, null, 2)}
                  </pre>
                </details>
              </div>
            )}

            {/* Empty State */}
            {!result && !loading && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-12 text-center`}>
                <div className="text-6xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold mb-2">Ready to Build Your Path?</h3>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Fill in the form on the left and click &quot;Generate&quot; to create your personalized roadmap
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Visualizations Section */}
        {result && !loading && (
          <div className="mt-16 space-y-8">
            {/* Flowchart Visualization */}
            {showFlowchart && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">📊 Learning Flowchart</h3>
                <div className="space-y-4">
                  {['Foundations', 'Core Concepts', 'Practical Projects', 'Advanced Topics', 'Mastery'].map((phase, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                        {i + 1}
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-lg">{phase}</h4>
                        <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                            style={{ width: `${(i + 1) * 20}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-400">{(i + 1) * 20}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline View */}
            {showTimeline && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">⏱️ Weekly Timeline</h3>
                <div className="space-y-3">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="font-bold text-sm w-16">Week {i + 1}</span>
                      <div className="flex-grow">
                        <div className={`p-3 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-white'} border border-purple-500/30`}>
                          <p className="text-sm">Topic {i + 1}: {['Fundamentals', 'Basics', 'Intermediate', 'Advanced'][i % 4]}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">5-10 hrs</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Difficulty Analyzer */}
            {difficultyChart && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">📈 Difficulty Progression</h3>
                <div className="space-y-6">
                  {[
                    { topic: 'Python Basics', difficulty: 30, time: '2 weeks' },
                    { topic: 'Data Structures', difficulty: 60, time: '4 weeks' },
                    { topic: 'Algorithms', difficulty: 75, time: '6 weeks' },
                    { topic: 'ML Fundamentals', difficulty: 85, time: '8 weeks' },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold">{item.topic}</span>
                        <span className="text-sm text-gray-400">{item.time}</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full transition-all ${
                            item.difficulty < 50
                              ? 'bg-green-500'
                              : item.difficulty < 75
                              ? 'bg-yellow-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${item.difficulty}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resource Map */}
            {showResourceMap && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">📚 Recommended Resources</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { type: '📖 Courses', items: ['Udemy', 'Coursera', 'edX', 'LinkedIn Learning'] },
                    { type: '📺 Videos', items: ['YouTube', 'Pluralsight', 'Treehouse', 'Skillshare'] },
                    { type: '📝 Documentation', items: ['Official Docs', 'GitHub', 'Medium', 'Dev.to'] },
                    { type: '💻 Practice', items: ['LeetCode', 'HackerRank', 'Codewars', 'Project Euler'] },
                  ].map((category, i) => (
                    <div key={i} className={`${darkMode ? 'bg-slate-800' : 'bg-white'} p-4 rounded-lg border border-purple-500/30`}>
                      <p className="font-bold text-lg mb-3">{category.type}</p>
                      <ul className="space-y-2">
                        {category.items.map((item, j) => (
                          <li key={j} className="text-sm text-gray-400 hover:text-purple-400 cursor-pointer transition">
                            → {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Comparison Mode */}
            {showComparison && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">🔄 Compare Roadmaps</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left p-3 font-bold">Aspect</th>
                        <th className="text-left p-3 font-bold">Quick Track</th>
                        <th className="text-left p-3 font-bold">Standard</th>
                        <th className="text-left p-3 font-bold">Deep Dive</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { aspect: 'Duration', quick: '1 month', std: '3 months', deep: '1 year' },
                        { aspect: 'Modules', quick: '5', std: '15', deep: '25+' },
                        { aspect: 'Projects', quick: '2', std: '5', deep: '10+' },
                        { aspect: 'Time/Week', quick: '10 hrs', std: '20 hrs', deep: '40 hrs' },
                      ].map((row, i) => (
                        <tr key={i} className="border-b border-slate-800">
                          <td className="p-3 font-semibold">{row.aspect}</td>
                          <td className="p-3 text-green-400">{row.quick}</td>
                          <td className="p-3 text-yellow-400">{row.std}</td>
                          <td className="p-3 text-purple-400">{row.deep}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Progress Tracker */}
            {showProgress && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">📊 Progress Tracker</h3>
                <div className="space-y-6">
                  {/* Overall Progress */}
                  <div>
                    <div className="flex justify-between mb-3">
                      <span className="text-lg font-bold">Overall Progress</span>
                      <span className="text-2xl font-bold text-purple-400">{progressPercentage}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={progressPercentage}
                      onChange={(e) => setProgressPercentage(Number(e.target.value))}
                      className="w-full h-3 rounded-full cursor-pointer"
                    />
                    <div className="flex gap-4 mt-4 text-sm">
                      <div>
                        <p className="text-gray-400">Hours Completed</p>
                        <p className="text-lg font-bold">{Math.round((progressPercentage / 100) * 120)}/120 hrs</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Modules Done</p>
                        <p className="text-lg font-bold">{Math.round((progressPercentage / 100) * 15)}/15</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Days Left</p>
                        <p className="text-lg font-bold">{Math.max(0, 90 - Math.round((progressPercentage / 100) * 90))} days</p>
                      </div>
                    </div>
                  </div>

                  {/* Module Progress */}
                  <div className="pt-4 border-t border-slate-700">
                    <h4 className="font-bold mb-4">Module Breakdown</h4>
                    {['Fundamentals', 'Core Concepts', 'Projects', 'Advanced'].map((module, i) => (
                      <div key={i} className="mb-4">
                        <div className="flex justify-between mb-1 text-sm">
                          <span>{module}</span>
                          <span className="text-green-400">{25 * (i + 1)}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                            style={{ width: `${25 * (i + 1)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Checklist */}
            {showChecklist && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">✅ Learning Checklist</h3>
                <div className="space-y-3">
                  {[
                    'Complete Python fundamentals course',
                    'Understand data structures (Arrays, Lists, Trees)',
                    'Master sorting and searching algorithms',
                    'Build 5 mini-projects',
                    'Study AI/ML basics',
                    'Implement a neural network',
                    'Complete capstone project',
                    'Practice coding interviews',
                  ].map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                        checkedItems[i]
                          ? `${darkMode ? 'bg-green-900/30' : 'bg-green-100'} border border-green-500`
                          : `${darkMode ? 'bg-slate-800' : 'bg-white'} border border-slate-700`
                      }`}
                      onClick={() => {
                        const newChecked = [...checkedItems];
                        newChecked[i] = !newChecked[i];
                        setCheckedItems(newChecked);
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checkedItems[i] || false}
                        readOnly
                        className="w-5 h-5 cursor-pointer"
                      />
                      <span className={checkedItems[i] ? 'line-through text-gray-500' : ''}>{item}</span>
                      {checkedItems[i] && <span className="ml-auto text-green-400">✓</span>}
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-center text-sm text-gray-400">
                  Completed: {checkedItems.filter(Boolean).length}/{checkedItems.length}
                </p>
              </div>
            )}

            {/* Achievements */}
            {showAchievements && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">🏆 Achievements & Badges</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: '🚀', title: 'Quick Starter', desc: 'Started a roadmap' },
                    { icon: '📚', title: 'Knowledge Seeker', desc: 'Completed 5 modules' },
                    { icon: '⚡', title: 'Speed Demon', desc: 'Finished in 1 month' },
                    { icon: '🎯', title: 'Goal Crusher', desc: 'Achieved 100% progress' },
                    { icon: '💪', title: 'Consistency King', desc: '30 day streak' },
                    { icon: '🌟', title: 'Rising Star', desc: 'Mastered 3 skills' },
                    { icon: '🔥', title: 'On Fire', desc: '50 day streak' },
                    { icon: '👑', title: 'Master', desc: 'Expert level reached' },
                  ].map((achievement, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-lg text-center border-2 transition-all cursor-pointer ${
                        achievements.includes(achievement.title)
                          ? 'border-yellow-500 bg-yellow-900/20'
                          : `border-gray-600 ${darkMode ? 'bg-slate-800' : 'bg-white'} opacity-50`
                      }`}
                      onClick={() => {
                        if (!achievements.includes(achievement.title)) {
                          setAchievements([...achievements, achievement.title]);
                        }
                      }}
                    >
                      <div className="text-4xl mb-2">{achievement.icon}</div>
                      <p className="font-bold text-sm">{achievement.title}</p>
                      <p className="text-xs text-gray-400 mt-1">{achievement.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notes Section */}
            {showNotes && (
              <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-8`}>
                <h3 className="text-2xl font-bold mb-6">📝 Study Notes</h3>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add your notes, thoughts, and important points here..."
                  className={`w-full h-40 p-4 rounded-lg border ${
                    darkMode
                      ? 'bg-slate-800 border-slate-700 text-white'
                      : 'bg-white border-gray-300'
                  } focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none`}
                />
                <div className="mt-4 flex justify-between">
                  <span className="text-sm text-gray-500">{notes.length} characters</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(notes);
                      alert('📋 Notes copied!');
                    }}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold"
                  >
                    Copy Notes
                  </button>
                </div>
              </div>
            )}

            {/* Visualization Controls */}
            <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-6`}>
              <h3 className="text-lg font-bold mb-4">📊 Visualization Tools</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <button
                  onClick={() => setShowFlowchart(!showFlowchart)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    showFlowchart
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  📊 Flowchart
                </button>
                <button
                  onClick={() => setShowTimeline(!showTimeline)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    showTimeline
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  ⏱️ Timeline
                </button>
                <button
                  onClick={() => setDifficultyChart(!difficultyChart)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    difficultyChart
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  📈 Difficulty
                </button>
                <button
                  onClick={() => setShowResourceMap(!showResourceMap)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    showResourceMap
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  📚 Resources
                </button>
                <button
                  onClick={() => setShowComparison(!showComparison)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    showComparison
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  🔄 Compare
                </button>
              </div>
            </div>

            {/* Advanced Features */}
            <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-2xl border shadow-xl p-6`}>
              <h3 className="text-lg font-bold mb-4">🚀 Advanced Features</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button
                  onClick={() => setShowProgress(!showProgress)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    showProgress
                      ? 'bg-green-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  📊 Progress
                </button>
                <button
                  onClick={() => setShowChecklist(!showChecklist)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    showChecklist
                      ? 'bg-green-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  ✅ Checklist
                </button>
                <button
                  onClick={() => setShowAchievements(!showAchievements)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    showAchievements
                      ? 'bg-yellow-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  🏆 Badges
                </button>
                <button
                  onClick={() => setShowNotes(!showNotes)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    showNotes
                      ? 'bg-purple-600 text-white'
                      : `${darkMode ? 'bg-slate-800 text-gray-300' : 'bg-white text-gray-700'}`
                  }`}
                >
                  📝 Notes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Favorites Section */}
        {favorites.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-6">⭐ Your Favorites</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {favorites.map((fav, i) => (
                <div
                  key={i}
                  className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-200'} rounded-xl border p-4 cursor-pointer hover:shadow-lg transition-all`}
                  onClick={() => setResult(fav)}
                >
                  <p className="font-bold truncate">{fav.metadata?.goal || 'Saved Roadmap'}</p>
                  <p className="text-sm text-gray-500">Level: {fav.metadata?.skill_level}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
