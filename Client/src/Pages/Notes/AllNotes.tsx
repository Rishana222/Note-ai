
import { FileText, MoreVertical, Calendar, Clock } from 'lucide-react';

const AllNotes = () => {
  // Mock data based on your requirements
  const notes = [
    {
      id: 1,
      title: "React Basics",
      preview: "React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called components.",
      time: "2 mins ago",
      tag: "Development"
    },
    {
      id: 2,
      title: "MongoDB Notes",
      preview: "MongoDB is a source-available cross-platform document-oriented database program. Classified as a NoSQL database program, MongoDB uses JSON-like documents with optional schemas.",
      time: "Yesterday",
      tag: "Database"
    },
    {
      id: 3,
      title: "Node.js Architecture",
      preview: "Node.js uses an event-driven, non-blocking I/O model that makes it lightweight and efficient, perfect for data-intensive real-time applications that run across distributed devices.",
      time: "3 days ago",
      tag: "Backend"
    },
    {
      id: 4,
      title: "Tailwind CSS Tips",
      preview: "Focus on utility-first classes to build custom designs without ever leaving your HTML. Use grid and flexbox for layout, and purple-500 for that NoteAI brand feel.",
      time: "1 week ago",
      tag: "Design"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">All Notes</h1>
          <p className="text-gray-500 text-sm mt-1 flex items-center gap-2">
            <FileText size={14} />
            {notes.length} total notes saved
          </p>
        </div>
        
        <div className="flex items-center gap-2">
           <select className="bg-[#111421] border border-white/5 text-gray-400 text-xs rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-purple-500/50">
              <option>Sort by: Recent</option>
              <option>Sort by: Alphabetical</option>
           </select>
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {notes.map((note) => (
          <div 
            key={note.id}
            className="group relative bg-[#0a0c14] border border-white/5 rounded-2xl p-5 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300 cursor-pointer flex flex-col h-[200px]"
          >
            {/* Action Button (Top Right) */}
            <button className="absolute top-4 right-4 text-gray-600 hover:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical size={18} />
            </button>

            {/* Note Content */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">{note.tag}</span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-100 group-hover:text-purple-300 transition-colors mb-2">
                {note.title}
              </h3>
              
              <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed">
                {note.preview}
              </p>
            </div>

            {/* Note Footer */}
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-gray-600">
                <Clock size={14} />
                <span className="text-xs font-medium">{note.time}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <Calendar size={14} />
                <span className="text-[10px]">Oct 24</span>
              </div>
            </div>
          </div>
        ))}

        {/* Create New Note Placeholder Card */}
        <button className="border-2 border-dashed border-white/5 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 text-gray-600 hover:text-purple-400 hover:border-purple-500/20 hover:bg-purple-500/5 transition-all group">
           <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
              <FileText size={20} />
           </div>
           <span className="text-sm font-semibold">Add New Note</span>
        </button>
      </div>
    </div>
  );
};

export default AllNotes;