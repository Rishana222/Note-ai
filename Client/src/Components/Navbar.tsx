import { Search, Sparkles } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full bg-[#05070a] border-b border-white/5 px-6 py-3 flex items-center justify-between">
      {/* Left Side: Logo and Brand */}
      <div className="flex items-center gap-3">
        {/* Your requested Sparkle Icon Box */}
        <div className="w-9 h-9 bg-linear-to-br from-purple-400 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Sparkles className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold tracking-tight text-[#d8c5ff]">
          NoteAI
        </span>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-2xl mx-8">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search notes..."
            className="block w-full bg-[#111421] border border-transparent rounded-full py-2.5 pl-11 pr-4 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500/30 focus:bg-[#161b2c] transition-all"
          />
        </div>
      </div>

      {/* Right Side: Profile Only */}
      <div className="flex items-center">
        <button className="relative w-9 h-9 rounded-full overflow-hidden border border-purple-500/30 hover:border-purple-500/60 transition-colors shadow-lg">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" 
            alt="User profile"
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;