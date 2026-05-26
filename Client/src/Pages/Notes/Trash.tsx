import React from 'react';
import { Trash2, RotateCcw, XCircle, AlertCircle, Info } from 'lucide-react';

const Trash = () => {
  // Mock deleted notes
  const deletedNotes = [
    {
      id: 1,
      title: "React Notes",
      preview: "Initial drafts about components and props that were later merged into React Basics...",
      deletedDate: "Deleted 2 days ago"
    },
    {
      id: 2,
      title: "Old Project Idea",
      preview: "A shopping list app concept that I decided not to pursue anymore...",
      deletedDate: "Deleted 5 days ago"
    },
    {
      id: 3,
      title: "Random Snippets",
      preview: "Unorganized code snippets and terminal commands from last month...",
      deletedDate: "Deleted 1 week ago"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <Trash2 className="text-red-500" size={28} />
            Trash
          </h1>
          <p className="text-gray-500 text-sm mt-1">Notes here will be permanently deleted after 30 days.</p>
        </div>
        
        {/* Bulk Action */}
        <button className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-sm font-semibold transition-all">
          Empty Trash
        </button>
      </div>

      {/* Info Alert */}
      <div className="mb-8 flex items-start gap-3 p-4 bg-blue-500/5 border border-blue-500/20 rounded-2xl">
        <Info className="text-blue-400 shrink-0 mt-0.5" size={18} />
        <p className="text-sm text-blue-200/70 leading-relaxed">
          Need to recover something? Use the <span className="text-blue-400 font-bold">Restore</span> button to move a note back to your All Notes list. Items in Trash no longer appear in your AI summaries.
        </p>
      </div>

      {/* Grid of Deleted Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {deletedNotes.map((note) => (
          <div 
            key={note.id}
            className="group bg-[#0a0c14] border border-white/5 rounded-2xl p-5 flex flex-col h-[220px] transition-all hover:border-white/10"
          >
            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-3">
                 <h3 className="text-lg font-bold text-gray-300">{note.title}</h3>
                 <AlertCircle size={16} className="text-gray-700" />
              </div>
              <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                {note.preview}
              </p>
              <span className="inline-block mt-3 text-[10px] font-bold text-gray-700 uppercase tracking-widest">
                {note.deletedDate}
              </span>
            </div>

            {/* Trash Actions */}
            <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 hover:bg-purple-500/10 text-gray-400 hover:text-purple-400 text-xs font-bold transition-all border border-transparent hover:border-purple-500/20">
                <RotateCcw size={14} />
                Restore
              </button>
              
              <button className="flex items-center justify-center gap-2 py-2 rounded-lg bg-red-500/5 hover:bg-red-500/20 text-gray-500 hover:text-red-400 text-xs font-bold transition-all border border-transparent hover:border-red-500/20">
                <XCircle size={14} />
                Delete Forever
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (Shown if no deleted notes) */}
      {deletedNotes.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
            <Trash2 size={32} className="text-gray-700" />
          </div>
          <h2 className="text-xl font-semibold text-gray-400">Trash is empty</h2>
          <p className="text-gray-600 text-sm mt-1">When you delete notes, they'll appear here.</p>
        </div>
      )}
    </div>
  );
};

export default Trash;