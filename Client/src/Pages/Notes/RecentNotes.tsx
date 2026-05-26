import React from 'react';
import { Clock, ChevronRight, FileText, Calendar } from 'lucide-react';

const RecentNotes = () => {
  // Grouped Data
  const recentGroups = [
    {
      label: "Today",
      notes: [
        { id: 1, title: "React Basics", preview: "Worked on the useEffect hook and cleanup functions...", time: "2:45 PM" },
        { id: 2, title: "Dashboard UI", preview: "Finalizing the sidebar and navigation logic for the app...", time: "10:15 AM" }
      ]
    },
    {
      label: "Yesterday",
      notes: [
        { id: 3, title: "MongoDB Schema", preview: "Defining the User and Note models for the backend...", time: "Yesterday" },
        { id: 4, title: "Meeting Notes", preview: "Project requirements and deadline discussion...", time: "Yesterday" }
      ]
    },
    {
      label: "Last Week",
      notes: [
        { id: 5, title: "Project Brainstorming", preview: "Initial ideas for the AI note-taking platform...", time: "5 days ago" },
        { id: 6, title: "Tech Stack Research", preview: "Comparing Next.js vs Vite for the frontend...", time: "Oct 20" }
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <Clock className="text-purple-500" size={28} />
          Recent Activity
        </h1>
        <p className="text-gray-500 text-sm mt-1">Pick up right where you left off.</p>
      </div>

      {/* Timeline Sections */}
      <div className="space-y-12">
        {recentGroups.map((group) => (
          <div key={group.label} className="relative">
            {/* Timeline Vertical Line */}
            <div className="absolute left-4 top-10 bottom-0 w-px bg-white/5 hidden md:block"></div>

            {/* Section Heading */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-8 rounded-full bg-[#111421] border border-white/10 flex items-center justify-center z-10">
                <Calendar size={14} className="text-purple-400" />
              </div>
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">
                {group.label}
              </h2>
            </div>

            {/* Notes List */}
            <div className="grid gap-4 ml-0 md:ml-12">
              {group.notes.map((note) => (
                <div 
                  key={note.id}
                  className="group flex items-center justify-between p-4 rounded-2xl bg-[#0a0c14] border border-white/5 hover:border-purple-500/30 hover:bg-[#111421]/50 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:bg-purple-500/20 transition-colors">
                      <FileText size={20} className="text-purple-400" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-gray-200 font-semibold group-hover:text-white transition-colors truncate">
                        {note.title}
                      </h3>
                      <p className="text-sm text-gray-500 truncate mt-0.5">
                        {note.preview}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 ml-4">
                    <span className="text-xs font-medium text-gray-600 group-hover:text-gray-400 transition-colors">
                      {note.time}
                    </span>
                    <ChevronRight size={18} className="text-gray-700 group-hover:text-purple-400 transform group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentNotes;