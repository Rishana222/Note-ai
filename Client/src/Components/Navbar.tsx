import { Search, Sparkles } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full bg-[#05070a] border-b border-white/5 px-6 py-3 flex items-center">
      
      {/* 1. Logo and Brand */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-9 h-9 bg-gradient-to-br from-purple-400 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/10">
          <Sparkles className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold tracking-tight text-[#d8c5ff]">
          NoteAI
        </span>
      </div>

      {/* 2. Search Bar - simplified */}
      <div className="flex-1 max-w-md ml-12">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-500" />
          </div>
          <input
            type="text"
            placeholder="Search notes..."
            className="block w-full bg-[#111421] border border-white/5 rounded-full py-2 pl-10 pr-4 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500/30 transition-all"
          />
        </div>
      </div>

    </nav>
  );
};

export default Navbar;