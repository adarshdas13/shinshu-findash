import { useState } from "react";
import MainContent from "./MainContent";
import RightPanel from "./RightPanel";
import Sidebar from "./Sidebar";
import Accounts from "./Accounts";

export default function DashboardLayout({ onLogout }) {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-zinc-100">

      {/* Left Sidebar */}
      <aside className="w-64 shrink-0 bg-zinc-50 p-6 shadow-md hidden lg:block">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLogout={onLogout}
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-6xl">
          {activeTab === "Dashboard" && <MainContent />}
          {activeTab === "Accounts" && <Accounts />}
        </div>
      </main>

      {/* Right Panel */}
      <aside className="hidden xl:block w-80 shrink-0 bg-zinc-100 p-4 shadow-md">
        <RightPanel />
      </aside>

    </div>
  );
}