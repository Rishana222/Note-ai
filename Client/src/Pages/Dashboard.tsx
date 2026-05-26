import { useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";

// Import your page components from the Notes folder
import AllNotes from "./Notes/AllNotes";
import NewNote from "./Notes/NewNote";
import RecentNotes from "./Notes/RecentNotes";
import Trash from "./Notes/Trash";

const Dashboard = () => {
  // 1. Manage state for which "page" is visible
  const [activeView, setView] = useState("all");

  // 2. Function to determine which component to show in the main area
  const renderContent = () => {
    switch (activeView) {
      case "all":
        return <AllNotes />;
      case "new":
        return <NewNote />;
      case "recent":
        return <RecentNotes />;
      case "trash":
        return <Trash />;
      default:
        return <AllNotes />;
    }
  };

  return (
    // "flex h-screen" makes the layout full screen and side-by-side
    <div className="flex h-screen bg-[#05070a] overflow-hidden">
      
      {/* 3. Sidebar: Pass the state and the setter function as props */}
      <Sidebar activeView={activeView} setView={setView} />

      {/* 4. Right Side: This container holds the Navbar and the dynamic Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 text-white custom-scrollbar">
          {/* This is where your NewNote, AllNotes, etc. will show up */}
          {renderContent()}
        </main>
      </div>

    </div>
  );
};

export default Dashboard;