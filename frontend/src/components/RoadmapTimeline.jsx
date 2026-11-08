import React from 'react';
import { Map, Clock, CheckCircle, ArrowRight, BookOpen, Rocket, ExternalLink, ShieldCheck, GraduationCap } from 'lucide-react';

// Helper function to generate clean search links for W3Schools, GFG, and Paid platforms
const getResourceLinks = (title = "") => {
  // Clean up title (e.g., "Phase 1: TypeScript Mastery" -> "TypeScript")
  const query = title
    .replace(/^Phase\s+\d+:\s*/i, '')
    .replace(/\s+Mastery$/i, '')
    .trim();

  const encoded = encodeURIComponent(query);

  return {
    free: [
      {
        name: `${query} Tutorial`,
        provider: 'W3Schools',
        url: `https://www.w3schools.com/${query.toLowerCase()}/`
      },
      {
        name: `${query} Notes & Practice`,
        provider: 'GeeksforGeeks',
        url: `https://www.geeksforgeeks.org/${query.toLowerCase().replace(/\s+/g, '-')}/`
      }
    ],
    paid: [
      {
        name: `Complete ${query} Bootcamp`,
        provider: 'Udemy',
        url: `https://www.udemy.com/courses/search/?q=${encoded}`
      },
      {
        name: `${query} Professional Specialization`,
        provider: 'Coursera',
        url: `https://www.coursera.org/search?query=${encoded}`
      }
    ]
  };
};

export const RoadmapTimeline = ({ phases = [] }) => {
  if (!phases || phases.length === 0) {
    return (
      <div className="text-center py-10 text-slate-500 text-sm">
        No roadmap steps available yet. Please complete a portfolio analysis.
      </div>
    );
  }

  return (
    <div className="relative pl-6 md:pl-8 space-y-8 before:absolute before:left-3 md:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-brand-indigo before:via-brand-purple before:to-slate-800">
      {phases.map((phase, idx) => {
        // Generate courses based on phase title or use passed array if available
        const resources = phase.courses || getResourceLinks(phase.title);

        return (
          <div key={idx} className="relative group">
            {/* Phase Node Indicator */}
            <div className="absolute -left-6 md:-left-8 top-1 w-6 h-6 rounded-full bg-slate-900 border-2 border-brand-indigo flex items-center justify-center text-white text-xs font-bold font-mono shadow-md group-hover:scale-110 group-hover:bg-brand-indigo transition-all">
              {phase.phase}
            </div>

            <div className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-slate-700 transition-all shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div>
                  <h4 className="text-base font-bold text-white flex items-center space-x-2">
                    <span>{phase.title}</span>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-brand-indigo/15 text-brand-indigo border border-brand-indigo/30">
                      {phase.priority} Priority
                    </span>
                  </h4>
                  <span className="text-xs text-slate-400 font-mono">Category: {phase.category}</span>
                </div>

                <div className="flex items-center space-x-3 text-xs text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-brand-amber" />
                    <span>Est. {phase.estimated_hours} Hours</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                    {phase.difficulty_level}
                  </span>
                </div>
              </div>

              {/* Phase Description */}
              <p className="text-xs text-slate-300 mt-3">{phase.reason}</p>

              {/* --- FREE AND PAID COURSES SECTION --- */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-900/60 rounded-lg border border-slate-800/80">
                {/* Free Resources */}
                <div>
                  <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider flex items-center mb-2 font-mono">
                    <BookOpen className="w-3 h-3 mr-1.5" /> Free Learning Platforms
                  </span>
                  <ul className="space-y-1.5">
                    {resources.free.map((item, i) => (
                      <li key={i}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-slate-300 hover:text-emerald-400 transition-colors inline-flex items-center group/link"
                        >
                          <span className="text-emerald-500 font-bold mr-1.5">•</span>
                          <span className="font-medium text-slate-200">{item.provider}:</span>
                          <span className="ml-1 text-slate-400 group-hover/link:underline">{item.name}</span>
                          <ExternalLink className="w-2.5 h-2.5 ml-1 opacity-60 group-hover/link:opacity-100" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Paid Resources */}
                <div>
                  <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider flex items-center mb-2 font-mono">
                    <GraduationCap className="w-3 h-3 mr-1.5" /> Paid Courses & Certificates
                  </span>
                  <ul className="space-y-1.5">
                    {resources.paid.map((item, i) => (
                      <li key={i}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-slate-300 hover:text-indigo-400 transition-colors inline-flex items-center group/link"
                        >
                          <span className="text-indigo-500 font-bold mr-1.5">•</span>
                          <span className="font-medium text-slate-200">{item.provider}:</span>
                          <span className="ml-1 text-slate-400 group-hover/link:underline">{item.name}</span>
                          <ExternalLink className="w-2.5 h-2.5 ml-1 opacity-60 group-hover/link:opacity-100" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prerequisites & Milestone Section */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-800/60">
                {phase.prerequisites?.length > 0 && (
                  <div className="text-xs text-slate-400">
                    <span className="font-semibold text-slate-300 block mb-1">Prerequisites:</span>
                    <div className="flex flex-wrap gap-1">
                      {phase.prerequisites.map((p) => (
                        <span key={p} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 font-mono text-[11px]">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {phase.recommended_project && (
                  <div className="text-xs text-slate-400">
                    <span className="font-semibold text-brand-purple block mb-1 flex items-center">
                      <Rocket className="w-3 h-3 mr-1" /> Milestone Project:
                    </span>
                    <span className="text-slate-200 font-medium">{phase.recommended_project}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};