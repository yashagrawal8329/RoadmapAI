'use client';
import React, { useMemo } from 'react';

interface DetailedFlowchartProps {
  goal: string;
  duration: string;
  skillLevel: string;
  darkMode: boolean;
  roadmapText: string;
}

export default function DetailedFlowchart({
  goal,
  duration,
  skillLevel,
  darkMode,
  roadmapText,
}: DetailedFlowchartProps) {
  const flowchartData = useMemo(() => {
    return generateFlowchartData(roadmapText, goal, skillLevel);
  }, [roadmapText, goal, skillLevel]);

  return (
    <div className="w-full">
      {/* Start Node */}
      <div className="flex justify-center mb-8">
        <div
          className={`relative px-6 py-3 rounded-lg font-bold text-white ${
            darkMode
              ? 'bg-gradient-to-r from-green-600 to-emerald-600'
              : 'bg-gradient-to-r from-green-500 to-emerald-500'
          } shadow-lg`}
        >
          🎯 START: {goal}
        </div>
      </div>

      {/* Arrow down from start */}
      <div className="flex justify-center mb-6">
        <div className="text-2xl text-blue-500">↓</div>
      </div>

      {/* Phases in grid with connections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {flowchartData.phases.map((phase, index) => (
          <div key={index} className="relative">
            {/* Phase Card */}
            <div
              className={`p-6 rounded-xl border-2 h-full ${
                darkMode
                  ? 'bg-slate-800 border-blue-500'
                  : 'bg-blue-50 border-blue-400'
              } shadow-lg`}
            >
              {/* Phase Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div
                    className={`inline-block px-3 py-1 rounded-full font-bold text-white mb-2 ${
                      index === 0
                        ? 'bg-blue-600'
                        : index === 1
                        ? 'bg-purple-600'
                        : index === 2
                        ? 'bg-orange-600'
                        : 'bg-red-600'
                    }`}
                  >
                    Phase {index + 1}
                  </div>
                  <h3 className="text-lg font-bold">{phase.title}</h3>
                </div>
              </div>

              {/* Duration & Difficulty */}
              <div className="flex gap-2 mb-4 text-xs">
                <div
                  className={`px-2 py-1 rounded-full ${
                    darkMode
                      ? 'bg-purple-900/50 text-purple-300'
                      : 'bg-purple-100 text-purple-700'
                  }`}
                >
                  ⏱️ {phase.duration}
                </div>
                <div
                  className={`px-2 py-1 rounded-full ${
                    darkMode
                      ? 'bg-yellow-900/50 text-yellow-300'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  📊 {phase.difficulty}
                </div>
              </div>

              {/* Description */}
              <p
                className={`text-sm mb-4 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                {phase.description}
              </p>

              {/* Subtopics */}
              <div className="space-y-2 mb-4">
                <p className="text-xs font-bold text-gray-500 uppercase">Topics:</p>
                {phase.topics.map((topic, i) => (
                  <div
                    key={i}
                    className={`text-xs p-2 rounded-lg flex items-center gap-2 ${
                      darkMode
                        ? 'bg-slate-700 text-gray-300'
                        : 'bg-gray-200 text-gray-800'
                    }`}
                  >
                    <span className="text-blue-500">→</span>
                    {topic}
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase">Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {phase.skills.map((skill, i) => (
                    <span
                      key={i}
                      className={`text-xs px-2 py-1 rounded-full ${
                        darkMode
                          ? 'bg-blue-900/50 text-blue-300'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 pt-4 border-t border-slate-600">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-bold">Progress</span>
                  <span className="text-xs font-bold text-blue-500">
                    {Math.round(((index + 1) / flowchartData.phases.length) * 100)}%
                  </span>
                </div>
                <div
                  className={`w-full h-2 rounded-full overflow-hidden ${
                    darkMode ? 'bg-slate-700' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                    style={{
                      width: `${((index + 1) / flowchartData.phases.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Arrow to next phase */}
            {index < flowchartData.phases.length - 1 && (
              <div className="hidden lg:flex absolute -right-8 top-1/2 transform -translate-y-1/2 text-blue-500 text-2xl font-bold">
                →
              </div>
            )}

            {/* Arrow for mobile/tablet */}
            {index < flowchartData.phases.length - 1 && (
              <div className="lg:hidden flex justify-center my-4 text-blue-500 text-2xl">
                ↓
              </div>
            )}
          </div>
        ))}
      </div>

      {/* End Node */}
      <div className="flex justify-center mb-6">
        <div className="text-2xl text-green-500">↓</div>
      </div>

      <div className="flex justify-center">
        <div
          className={`px-6 py-3 rounded-lg font-bold text-white ${
            darkMode
              ? 'bg-gradient-to-r from-green-600 to-emerald-600'
              : 'bg-gradient-to-r from-green-500 to-emerald-500'
          } shadow-lg`}
        >
          ✅ TARGET ACHIEVED: {goal} Expert
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          className={`p-4 rounded-lg text-center ${
            darkMode ? 'bg-slate-800' : 'bg-gray-100'
          }`}
        >
          <p className="text-2xl font-bold text-blue-500">
            {flowchartData.phases.length}
          </p>
          <p className="text-xs text-gray-500">Total Phases</p>
        </div>
        <div
          className={`p-4 rounded-lg text-center ${
            darkMode ? 'bg-slate-800' : 'bg-gray-100'
          }`}
        >
          <p className="text-2xl font-bold text-purple-500">{duration}</p>
          <p className="text-xs text-gray-500">Total Duration</p>
        </div>
        <div
          className={`p-4 rounded-lg text-center ${
            darkMode ? 'bg-slate-800' : 'bg-gray-100'
          }`}
        >
          <p className="text-2xl font-bold text-orange-500">
            {flowchartData.totalTopics}
          </p>
          <p className="text-xs text-gray-500">Topics to Learn</p>
        </div>
        <div
          className={`p-4 rounded-lg text-center ${
            darkMode ? 'bg-slate-800' : 'bg-gray-100'
          }`}
        >
          <p className="text-2xl font-bold text-green-500">
            {flowchartData.totalSkills}
          </p>
          <p className="text-xs text-gray-500">Skills to Master</p>
        </div>
      </div>
    </div>
  );
}

function generateFlowchartData(
  roadmapText: string,
  goal: string,
  skillLevel: string
) {
  const phases: Array<{
    title: string;
    duration: string;
    difficulty: string;
    description: string;
    topics: string[];
    skills: string[];
  }> = [];

  const lines = roadmapText.split('\n');
  let currentPhase: (typeof phases)[0] | null = null;
  let currentSection = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Detect phase headers (## or ###)
    if (line.startsWith('##') && !line.startsWith('###')) {
      if (currentPhase) phases.push(currentPhase);

      const title = line.replace(/^#+\s*/, '').trim();
      if (!title.toLowerCase().includes('conclusion')) {
        currentPhase = {
          title,
          duration: '2-4 weeks',
          difficulty:
            phases.length === 0
              ? 'Easy'
              : phases.length === 1
              ? 'Intermediate'
              : phases.length === 2
              ? 'Intermediate'
              : phases.length === 3
              ? 'Hard'
              : 'Expert',
          description: '',
          topics: [],
          skills: [],
        };
        currentSection = '';
      }
    }

    // Detect subsections (### or ####)
    if ((line.startsWith('###') || line.startsWith('####')) && currentPhase) {
      const sectionName = line.replace(/^#+\s*/, '').trim();
      currentSection = sectionName.toLowerCase();
    }

    // Extract bullet points as topics or skills
    if (line.startsWith('-') || line.startsWith('•') || line.startsWith('*')) {
      const item = line.replace(/^[-•*]\s*/, '').trim();
      if (!item || item.length === 0) continue;

      if (!currentPhase) continue;

      // Categorize as topics or skills
      if (
        currentSection.includes('topic') ||
        currentSection.includes('week') ||
        currentSection.includes('module')
      ) {
        if (currentPhase.topics.length < 4) {
          currentPhase.topics.push(item);
        }
      } else if (
        currentSection.includes('skill') ||
        currentSection.includes('learn')
      ) {
        if (currentPhase.skills.length < 3) {
          currentPhase.skills.push(item);
        }
      } else if (currentPhase.topics.length < 4) {
        // Default to topics
        currentPhase.topics.push(item);
      } else if (currentPhase.skills.length < 3) {
        currentPhase.skills.push(item);
      }
    }

    // Extract duration if mentioned
    if (
      currentPhase &&
      (line.includes('week') || line.includes('month') || line.includes('day'))
    ) {
      const durationMatch = line.match(/(\d+[\s-]*(?:to|-)?\s*\d*)\s*(?:week|month|day)s?/i);
      if (durationMatch) {
        currentPhase.duration = durationMatch[0];
      }
    }

    // Get description from first paragraph
    if (
      currentPhase &&
      currentPhase.description === '' &&
      line.length > 20 &&
      !line.startsWith('-') &&
      !line.startsWith('•') &&
      !line.startsWith('*') &&
      !line.startsWith('#')
    ) {
      currentPhase.description = line.substring(0, 100) + '...';
    }
  }

  if (currentPhase) {
    phases.push(currentPhase);
  }

  // Filter out phases with no content
  const validPhases = phases.filter(p => p.topics.length > 0 || p.title).slice(0, 5);

  // If no phases parsed, create default ones
  if (validPhases.length === 0) {
    validPhases.push({
      title: `${goal} - Foundation`,
      duration: '2-3 weeks',
      difficulty: 'Easy',
      description: 'Learn fundamentals and basics',
      topics: ['Setup', 'Basics', 'Theory', 'Tools'],
      skills: ['Understanding', 'Setup', 'Basics'],
    });
  }

  const totalTopics = validPhases.reduce((sum, p) => sum + p.topics.length, 0);
  const totalSkills = validPhases.reduce((sum, p) => sum + p.skills.length, 0);

  return {
    phases: validPhases,
    totalTopics,
    totalSkills,
  };
}
