import React from 'react';
import { Plus, FileText, Clock, Trash2, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setView: (view: string) => void;
}

const Sidebar = ({ activeView, setView }: SidebarProps) => {
  return (
    <aside className="w-64 h-screen bg-[#05070a] border-r border-white/5 flex flex-col shrink-0">
      
      {/* 1. Action Button Section */}
      <div className="p-4 mb-2">
        <button 
          onClick={() => setView('new')}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/20 active:scale-[0.97]"
        >
          <Plus className="w-5 h-5 stroke-[3px]" />
          <span>New Note</span>
        </button>
      </div>

      {/* 2. Navigation Items */}
      <nav className="flex-1 px-3 space-y-1">
        <NavItem 
          icon={<FileText size={20} />} 
          label="All Notes" 
          active={activeView === 'all'} 
          onClick={() => setView('all')}
        />
        <NavItem 
          icon={<Clock size={20} />} 
          label="Recent" 
          active={activeView === 'recent'} 
          onClick={() => setView('recent')}
        />
        <NavItem 
          icon={<Trash2 size={20} />} 
          label="Trash" 
          active={activeView === 'trash'} 
          onClick={() => setView('trash')}
        />
      </nav>

      {/* 3. User Profile Footer */}
      <div className="p-4 mt-auto border-t border-white/5 bg-[#05070a]">
        <div className="flex items-center justify-between p-2 rounded-xl hover:bg-white/5 transition-all group">
          {/* Profile Info (Clicking this could open profile details) */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format" 
                alt="User" 
                className="w-9 h-9 rounded-full border border-purple-500/40"
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#05070a] rounded-full"></div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-gray-200 truncate w-24">Alex Rivera</span>
              <span className="text-[10px] text-purple-400 font-medium uppercase tracking-wider">Pro</span>
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-1">
            {/* Settings Button */}
            <button 
              title="Settings"
              className="p-2 text-gray-500 hover:text-gray-200 hover:bg-white/5 rounded-lg transition-colors"
            >
              <Settings size={18} />
            </button>
            
            {/* Logout Button */}
            <button 
              onClick={() => console.log("Logout clicked")} // Add your logout logic here
              title="Logout"
              className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

// NavItem Component
const NavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`
      w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
      ${active 
        ? 'bg-[#111421] text-[#d8c5ff] ring-1 ring-white/10 shadow-inner shadow-purple-500/5' 
        : 'text-gray-500 hover:bg-white/5 hover:text-gray-200'
      }
    `}
  >
    <span className={`transition-colors duration-200 ${active ? 'text-purple-400' : 'text-gray-500 group-hover:text-gray-300'}`}>
      {icon}
    </span>
    <span className="text-sm font-medium tracking-wide">{label}</span>
    {active && (
      <div className="ml-auto w-1 h-1 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
    )}
  </button>
);

export default Sidebar;