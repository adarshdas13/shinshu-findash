import { useState } from "react";
import MainContent from "./MainContent";
import RightPanel from "./RightPanel";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ onLogout }) {
  const [activeTab, setActiveTab] = useState("Dashboard");
  return (
    <div className="flex min-h-screen">
      {/* Left Sidebar */}
      <div className="w-64 bg-zinc-50 p-6 shadow-md lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex p-2 container md:p-6 lg:p-18 max-w-5xl md:mx-auto">
        {activeTab === "Dashboard" && <MainContent />}
      </div>

      {/* Right Panel */}
      <div className="w-80 bg-zinc-100 p-4 shadow-md hidden xl:block">
        <RightPanel />
      </div>
    </div>
  );
}
