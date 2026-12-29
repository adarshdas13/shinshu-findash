import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  CreditCard,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import PageHeader from "../ui/PageHeader";

const filterTabs = ["All", "Unread", "Payments", "Alerts", "Investments"];

const toneStyles = {
  red: { bg: "bg-red-100", text: "text-red-600", Icon: CreditCard },
  orange: { bg: "bg-orange-100", text: "text-orange-600", Icon: AlertTriangle },
  green: { bg: "bg-green-100", text: "text-green-600", Icon: TrendingUp },
  blue: { bg: "bg-blue-100", text: "text-blue-600", Icon: Bell },
  zinc: { bg: "bg-zinc-200", text: "text-zinc-700", Icon: ShieldCheck },
};

export default function NotificationsPage({
  notifications,
  setNotifications,
  onNavigate,
}) {
  const [activeFilter, setActiveFilter] = useState("All");

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filtered = notifications.filter((n) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Unread") return n.unread;
    return n.category === activeFilter;
  });

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <div className="flex-1 space-y-8">
      <PageHeader
        title="Notifications"
        subtitle={`You have ${unreadCount} unread alert${
          unreadCount === 1 ? "" : "s"
        } across your accounts and budgets.`}
        onNavigate={onNavigate}
        unreadCount={unreadCount}
        rightAction={
          unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="inline-flex items-center gap-1.5 bg-zinc-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
            >
              <CheckCheck size={16} />
              <span>Mark All Read</span>
            </button>
          )
        }
      />

      <div className="p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeFilter === tab
                  ? "bg-zinc-900 text-white"
                  : "bg-white text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {tab}
              {tab === "Unread" && unreadCount > 0 ? ` (${unreadCount})` : ""}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-white p-10 rounded-xl text-center text-sm text-zinc-500">
              No notifications in this category.
            </div>
          ) : (
            filtered.map((item) => {
              const style = toneStyles[item.tone] || toneStyles.zinc;
              const IconComponent = style.Icon;

              return (
                <div
                  key={item.id}
                  onClick={() => markAsRead(item.id)}
                  className={`flex items-start justify-between gap-4 p-4 rounded-xl cursor-pointer card-hover transition-all ${
                    item.unread
                      ? "bg-white border-l-4 border-zinc-900"
                      : "bg-white/80"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-full ${style.bg} center-item shrink-0`}
                    >
                      <IconComponent size={18} className={style.text} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-zinc-900">
                          {item.title}
                        </p>
                        {item.unread && (
                          <span className="w-2 h-2 rounded-full bg-orange-500" />
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 mt-1">
                        {item.message}
                      </p>
                      <span className="inline-block mt-2 text-[11px] font-medium text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-full">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs text-zinc-400 whitespace-nowrap">
                    {item.time}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
