import { useState } from "react";
import { Calendar, DollarSign, Menu, X } from "lucide-react";
import MainContent from "./MainContent";
import RightPanel from "./RightPanel";
import Sidebar from "./Sidebar";
import AccountsPage from "./pages/AccountsPage";
import TransactionsPage from "./pages/TransactionsPage";
import InvestmentsPage from "./pages/InvestmentsPage";
import NotificationsPage from "./pages/NotificationsPage";
import SettingsPage from "./pages/SettingsPage";
import SupportPage from "./pages/SupportPage";
import { initialNotifications } from "../assets/data";

export default function DashboardLayout({ onLogout }) {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [agendaDrawerOpen, setAgendaDrawerOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleNavigate = (tabName) => {
    setActiveTab(tabName);
    setMobileMenuOpen(false);
  };

  const renderPage = () => {
    switch (activeTab) {
      case "Dashboard":
        return (
          <MainContent
            onNavigate={handleNavigate}
            unreadCount={unreadCount}
          />
        );
      case "Accounts":
        return (
          <AccountsPage
            onNavigate={handleNavigate}
            unreadCount={unreadCount}
          />
        );
      case "Transactions":
        return (
          <TransactionsPage
            onNavigate={handleNavigate}
            unreadCount={unreadCount}
          />
        );
      case "Investments":
        return (
          <InvestmentsPage
            onNavigate={handleNavigate}
            unreadCount={unreadCount}
          />
        );
      case "Notifications":
        return (
          <NotificationsPage
            notifications={notifications}
            setNotifications={setNotifications}
            onNavigate={handleNavigate}
          />
        );
      case "Settings":
        return (
          <SettingsPage
            onNavigate={handleNavigate}
            unreadCount={unreadCount}
          />
        );
      case "Help & Support":
        return (
          <SupportPage
            onNavigate={handleNavigate}
            unreadCount={unreadCount}
          />
        );
      default:
        return (
          <MainContent
            onNavigate={handleNavigate}
            unreadCount={unreadCount}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-100">
      {/* Desktop Left Sidebar */}
      <aside className="w-64 shrink-0 bg-zinc-50 p-6 shadow-md hidden lg:block">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={handleNavigate}
          onLogout={onLogout}
          unreadCount={unreadCount}
        />
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-zinc-50 p-6 shadow-xl h-full overflow-y-auto">
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-200 cursor-pointer"
            >
              <X size={18} />
            </button>
            <Sidebar
              activeTab={activeTab}
              setActiveTab={handleNavigate}
              onLogout={onLogout}
              unreadCount={unreadCount}
            />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8">
        {/* Mobile & Tablet Top Bar */}
        <div className="flex items-center justify-between mb-4 xl:hidden bg-zinc-50 px-4 py-3 rounded-xl shadow-sm">
          <div className="flex items-center space-x-2 lg:hidden">
            <div className="bg-zinc-200 p-1.5 rounded-lg">
              <DollarSign size={18} className="text-zinc-700" />
            </div>
            <span className="text-base tracking-tight font-bold text-zinc-900">
              Shinshu
            </span>
          </div>
          <span className="hidden lg:inline text-sm font-semibold text-zinc-700">
            {activeTab}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAgendaDrawerOpen(true)}
              aria-label="Open agenda"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-medium cursor-pointer"
            >
              <Calendar size={16} />
              <span>Agenda</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 cursor-pointer lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl">{renderPage()}</div>
      </main>

      {/* Agenda Slide-over Drawer for < xl */}
      {agendaDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end xl:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setAgendaDrawerOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-full bg-zinc-100 p-4 shadow-xl h-full overflow-y-auto">
            <button
              onClick={() => setAgendaDrawerOpen(false)}
              aria-label="Close agenda"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-200 cursor-pointer"
            >
              <X size={18} />
            </button>
            <RightPanel />
          </aside>
        </div>
      )}

      {/* Right Panel */}
      <aside className="hidden xl:block w-80 shrink-0 bg-zinc-100 p-4 shadow-md">
        <RightPanel />
      </aside>
    </div>
  );
}
