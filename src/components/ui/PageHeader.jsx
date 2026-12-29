import { Bell, Search } from "lucide-react";

/**
 * Shared page header matching the Dashboard greeting bar.
 */
export default function PageHeader({
  title,
  subtitle,
  onNavigate,
  unreadCount = 0,
  rightAction,
}) {
  return (
    <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h2 className="text-xl sm:text-2xl tracking-tighter font-bold text-zinc-900 mb-1">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {rightAction}
        {onNavigate && (
          <>
            <button
              onClick={() => onNavigate("Transactions")}
              aria-label="Search transactions"
              className="p-2 rounded-full cursor-pointer bg-zinc-100 hover:bg-zinc-200 transition-colors"
            >
              <Search size={18} className="text-zinc-600" />
            </button>
            <button
              onClick={() => onNavigate("Notifications")}
              aria-label="View notifications"
              className="relative p-2 cursor-pointer rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors"
            >
              <Bell size={18} className="text-zinc-600" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500" />
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
