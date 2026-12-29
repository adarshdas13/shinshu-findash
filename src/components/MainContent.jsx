import {
  Bell,
  Droplet,
  Film,
  ForkKnife,
  Goal,
  Landmark,
  Search,
  ShoppingBasket,
  TrendingDown,
} from "lucide-react";
import ExpenseSummaryCard from "./ui/ExpenseSummaryCard";
import ListItemCard from "./ui/ListItemCard";
import AccountCard from "./ui/AccountCard";
import Payments from "./ui/Payments";

export default function MainComponent({ onNavigate, unreadCount = 0 }) {
  return (
    <div className="flex-1 space-y-6 sm:space-y-8">
      {/* greeting */}
      <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl tracking-tighter font-bold text-zinc-900 mb-1">
            Welcome back Micheal
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600">
            Track your spending, manage your budget & control your cash flow.
          </p>
        </div>

        <div className="flex items-center space-x-3 self-start sm:self-auto">
          <button
            onClick={() => onNavigate?.("Transactions")}
            aria-label="Search transactions"
            className="p-2 rounded-full cursor-pointer bg-zinc-100 hover:bg-zinc-200 transition-colors"
          >
            <Search size={18} className="text-zinc-600" />
          </button>
          <button
            onClick={() => onNavigate?.("Notifications")}
            aria-label="View notifications"
            className="relative p-2 cursor-pointer rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors"
          >
            <Bell size={18} className="text-zinc-600" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500" />
            )}
          </button>
        </div>
      </div>

      {/* expense summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <ExpenseSummaryCard
          label="Spent This Month"
          amount="$1,850"
          icon={TrendingDown}
          colorClass="bg-pink-200"
          iconColor="text-red-500"
        />
        <ExpenseSummaryCard
          label="Budget Remaining"
          amount="$450"
          icon={Goal}
          colorClass="bg-blue-200"
          iconColor="text-emerald-500"
        />
        <ExpenseSummaryCard
          label="Highest Category"
          amount="Groceries"
          icon={Landmark}
          colorClass="bg-emerald-200"
          iconColor="text-orange-500"
        />
      </div>

      {/* recent transactions & budget */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 sm:p-6">
          <h3 className="text-lg tracking-tight font-bold mb-4 text-zinc-900">
            Recent Spending
          </h3>

          <div className="space-y-3">
            <ListItemCard
              title="Supermarket Run"
              subtitle="Groceries"
              value="-$85.00"
              valueColor="text-red-600"
              src="/user-6.png"
            />
            <ListItemCard
              title="Online Subscription"
              subtitle="Software"
              value="-$19.00"
              valueColor="text-red-600"
              src="/user-3.png"
            />
            <ListItemCard
              title="ATM Withdrawal"
              subtitle="Cash"
              value="-$100.00"
              valueColor="text-red-600"
              src="/user-4.png"
            />
            <ListItemCard
              title="Paycheck Deposit"
              subtitle="Income"
              value="+$3,500.00"
              valueColor="text-green-600"
              src="/user-5.png"
            />
          </div>
        </div>

        {/* budgets */}
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg tracking-tight font-bold text-zinc-900">
              My Budgets
            </h3>

            <button
              onClick={() => onNavigate?.("Accounts")}
              className="text-sm font-normal cursor-pointer text-blue-600 hover:underline"
            >
              Manage All
            </button>
          </div>

          <div className="space-y-3">
            <AccountCard
              name="Groceries"
              description="Spending: $450 / $600"
              actionColor="bg-red-100 text-red-700"
              actionLabel="75% Used"
              Icon={ShoppingBasket}
              bgColor="bg-emerald-100"
              iconColor="text-emerald-700"
            />
            <AccountCard
              name="Restaurants"
              description="Spending: $120 / $300"
              actionColor="bg-green-100 text-green-700"
              actionLabel="40% Used"
              Icon={ForkKnife}
              bgColor="bg-amber-100"
              iconColor="text-amber-700"
            />
            <AccountCard
              name="Utilities"
              description="Spending: $200 / $200"
              actionColor="bg-red-100 text-red-700"
              actionLabel="100% Used"
              Icon={Droplet}
              bgColor="bg-blue-100"
              iconColor="text-blue-700"
            />
            <AccountCard
              name="Entertainment"
              description="Spending: $50 / $150"
              actionColor="bg-blue-100 text-blue-700"
              actionLabel="33% Used"
              Icon={Film}
              bgColor="bg-pink-100"
              iconColor="text-pink-700"
            />
          </div>
        </div>
      </div>

      {/* scheduling payements */}
      <Payments />
    </div>
  );
}
