'use client';
import React, { useMemo } from 'react';

interface RoadmapFlowchartProps {
  goal: string;
  duration: string;
  skillLevel: string;
  darkMode: boolean;
  roadmapText: string;
}

export default function RoadmapFlowchart({
  goal,
  duration,
  skillLevel,
  darkMode,
  roadmapText,
}: RoadmapFlowchartProps) {
  // Parse the roadmap text to extract phases/modules
  const phases = useMemo(() => {
    const lines = roadmapText.split('\n').filter(line => line.trim());
    const phasesArray = [];
    let currentPhase = null;

    for (const line of lines) {
      // Look for headers that indicate phases
      if (line.startsWith('##') || line.startsWith('### ')) {
        currentPhase = line.replace(/^#+\s*/, '').trim();
        if (currentPhase && !currentPhase.toLowerCase().includes('conclusion')) {
          phasesArray.push(currentPhase);
        }
      }
    }

    // If no phases found, generate default ones based on skill level and duration
    if (phasesArray.length === 0) {
      const defaultPhases = {
        Beginner: ['Foundations', 'Core Concepts', 'Basic Projects', 'Practice & Review'],
        Intermediate: ['Foundation Review', 'Advanced Concepts', 'Real Projects', 'Optimization'],
        Advanced: ['Deep Dive', 'Architecture', 'Production Projects', 'Mastery'],
      };
      return defaultPhases[skillLevel as keyof typeof defaultPhases] || defaultPhases.Beginner;
    }

    return phasesArray.slice(0, 5); // Limit to 5 phases
  }, [roadmapText, skillLevel]);

  return (
    <div className="w-full space-y-6">
      {/* Detailed Visual Flowchart */}
      <div className="overflow-x-auto pb-4">
        <div className="flex items-stretch gap-4 min-w-max px-2 py-4">
          {phases.map((phase, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center min-w-max">
                {/* Phase Box - Enhanced */}
                <div
                  className={`rounded-lg border-2 p-5 text-center min-w-56 ${
                    darkMode
                      ? 'bg-gradient-to-br from-slate-700 to-slate-800 border-blue-400'
                      : 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-400'
                  } shadow-xl hover:shadow-2xl transition-shadow`}
                >
                  {/* Phase Number with Badge */}
                  <div className="flex justify-center mb-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-lg">
                      {index + 1}
                    </div>
                  </div>

                  {/* Phase Name */}
                  <p className="font-bold text-sm mb-2">{phase}</p>

                  {/* Duration */}
                  <div className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-semibold mb-3">
                    ⏱️ {getDurationForPhase(index, duration)}
                  </div>

                  {/* Skills Learned */}
                  <div className="text-xs text-gray-400 mb-3 border-t border-slate-600 pt-3">
                    <p className="font-semibold text-gray-300 mb-1">Skills:</p>
                    <p>{getSkillsForPhase(index)}</p>
                  </div>

                  {/* Difficulty Level */}
                  <div className="text-xs mb-2">
                    <span className="text-gray-400">Difficulty: </span>
                    <span className="font-semibold text-yellow-400">{getDifficultyLevel(index)}</span>
                  </div>
                </div>

                {/* Difficulty Indicator Dots */}
                <div className="mt-3 flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i <= index
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-500'
                          : darkMode
                          ? 'bg-slate-600'
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Arrow */}
              {index < phases.length - 1 && (
                <div className="flex items-center px-2">
                  <div
                    className={`text-3xl font-bold ${
                      darkMode ? 'text-blue-400' : 'text-blue-500'
                    }`}
                  >
                    →
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div
          className={`p-4 rounded-lg ${
            darkMode ? 'bg-slate-700' : 'bg-gray-100'
          }`}
        >
          <p className="font-bold text-sm mb-2">📌 Roadmap Details</p>
          <ul className="text-sm space-y-1 text-gray-400">
            <li>Goal: <span className="text-white">{goal}</span></li>
            <li>Level: <span className="text-white">{skillLevel}</span></li>
            <li>Duration: <span className="text-white">{duration}</span></li>
            <li>Phases: <span className="text-white">{phases.length}</span></li>
          </ul>
        </div>

        <div
          className={`p-4 rounded-lg ${
            darkMode ? 'bg-slate-700' : 'bg-gray-100'
          }`}
        >
          <p className="font-bold text-sm mb-2">🎯 Learning Path</p>
          <ul className="text-sm space-y-1">
            <li className="flex items-center gap-2">
              <span className="text-yellow-500">●●</span>
              <span className="text-gray-400">Beginner</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-yellow-500">●●●</span>
              <span className="text-gray-400">Intermediate</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-yellow-500">●●●●</span>
              <span className="text-gray-400">Advanced</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Phase Details */}
      <div className="mt-8">
        <p className="font-bold text-sm mb-4">📋 Phase Breakdown</p>
        <div className="space-y-3">
          {phases.map((phase, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                darkMode
                  ? 'bg-slate-700 border-slate-600'
                  : 'bg-gray-100 border-gray-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-bold flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white text-xs">
                      {index + 1}
                    </span>
                    {phase}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    {getPhaseDescription(index)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-purple-400">
                  {getDurationForPhase(index, duration)}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mt-3 w-full bg-slate-600 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                  style={{ width: `${(index + 1) * (100 / phases.length)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function getDurationForPhase(index: number, duration: string): string {
  const durationMap = {
    '1 month': ['1 week', '1 week', '1-2 days', '2-3 days'],
    '3 months': ['3 weeks', '3 weeks', '2 weeks', '2 weeks'],
    '6 months': ['6 weeks', '8 weeks', '6 weeks', '4 weeks'],
    '1 year': ['12 weeks', '16 weeks', '12 weeks', '8 weeks'],
  };

  const durations = durationMap[duration as keyof typeof durationMap] || durationMap['3 months'];
  return durations[Math.min(index, durations.length - 1)];
}

function getPhaseDescription(index: number): string {
  const descriptions = {
    0: 'Learn fundamentals, set up environment, understand core principles',
    1: 'Build understanding of key concepts, explore practical applications',
    2: 'Hands-on projects to reinforce learning, real-world scenarios',
    3: 'Advanced topics, optimization, and professional practices',
  };

  return descriptions[Math.min(index, 3) as keyof typeof descriptions];
}

function getSkillsForPhase(index: number): string {
  const skills = {
    0: 'Basics, Setup, Theory',
    1: 'Core Skills, Concepts',
    2: 'Practical, Problem-solving',
    3: 'Advanced, Mastery',
  };

  return skills[Math.min(index, 3) as keyof typeof skills];
}

function getDifficultyLevel(index: number): string {
  const levels = {
    0: 'Easy',
    1: 'Intermediate',
    2: 'Hard',
    3: 'Expert',
  };

  return levels[Math.min(index, 3) as keyof typeof levels];
}
