import { useState } from "react";
import {
  CreditCard,
  Landmark,
  PiggyBank,
  Plus,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";
import PageHeader from "../ui/PageHeader";
import ExpenseSummaryCard from "../ui/ExpenseSummaryCard";
import { initialAccounts, initialSavingsGoals } from "../../assets/data";

const accountTypes = ["All", "Checking", "Savings", "Credit"];

export default function AccountsPage({ onNavigate, unreadCount }) {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [filterType, setFilterType] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newInstitution, setNewInstitution] = useState("");
  const [newType, setNewType] = useState("Checking");
  const [newBalance, setNewBalance] = useState("");

  const totalAssets = accounts
    .filter((acc) => acc.balance > 0)
    .reduce((sum, acc) => sum + acc.balance, 0);
  const creditBalance = Math.abs(
    accounts
      .filter((acc) => acc.balance < 0)
      .reduce((sum, acc) => sum + acc.balance, 0)
  );
  const netWorth = totalAssets - creditBalance;

  const filteredAccounts =
    filterType === "All"
      ? accounts
      : accounts.filter((acc) => acc.type === filterType);

  const handleAddAccount = (e) => {
    e.preventDefault();
    const parsedBalance = parseFloat(newBalance) || 0;
    const styleByType = {
      Checking: { colorClass: "bg-blue-200", iconColor: "text-blue-700" },
      Savings: { colorClass: "bg-emerald-200", iconColor: "text-emerald-700" },
      Credit: { colorClass: "bg-pink-200", iconColor: "text-red-600" },
    };

    const created = {
      id: `acc-${Date.now()}`,
      name: newName.trim(),
      institution: newInstitution.trim() || `${newType} •••• 7742`,
      type: newType,
      balance: newType === "Credit" ? -Math.abs(parsedBalance) : parsedBalance,
      change: newType === "Savings" ? "+4.50% APY" : "Synced",
      status: "Active",
      ...styleByType[newType],
    };

    setAccounts([created, ...accounts]);
    setNewName("");
    setNewInstitution("");
    setNewBalance("");
    setShowModal(false);
  };

  return (
    <div className="flex-1 space-y-8">
      <PageHeader
        title="Accounts & Vaults"
        subtitle="Manage your linked bank accounts, credit lines, and savings goals."
        onNavigate={onNavigate}
        unreadCount={unreadCount}
        rightAction={
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 bg-zinc-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
          >
            <Plus size={16} />
            <span>Add Account</span>
          </button>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <ExpenseSummaryCard
          label="Net Liquid Worth"
          amount={`$${netWorth.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
          icon={Landmark}
          colorClass="bg-blue-200"
          iconColor="text-blue-600"
        />
        <ExpenseSummaryCard
          label="Total Cash & Savings"
          amount={`$${totalAssets.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
          icon={PiggyBank}
          colorClass="bg-emerald-200"
          iconColor="text-emerald-600"
        />
        <ExpenseSummaryCard
          label="Credit Card Balance"
          amount={`$${creditBalance.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
          icon={CreditCard}
          colorClass="bg-pink-200"
          iconColor="text-red-500"
        />
      </div>

      {/* Accounts Section */}
      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-lg tracking-tight font-bold text-zinc-900">
            Connected Accounts
          </h3>

          <div className="flex flex-wrap gap-2">
            {accountTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  filterType === type
                    ? "bg-zinc-900 text-white"
                    : "bg-white text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAccounts.map((acc) => (
            <div
              key={acc.id}
              className="bg-white p-5 rounded-xl card-hover flex flex-col justify-between space-y-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${acc.colorClass} center-item`}
                  >
                    {acc.type === "Credit" ? (
                      <CreditCard size={18} className={acc.iconColor} />
                    ) : acc.type === "Savings" ? (
                      <PiggyBank size={18} className={acc.iconColor} />
                    ) : (
                      <Landmark size={18} className={acc.iconColor} />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">
                      {acc.name}
                    </p>
                    <p className="text-xs text-zinc-500">{acc.institution}</p>
                  </div>
                </div>

                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    acc.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {acc.status}
                </span>
              </div>

              <div className="flex items-end justify-between pt-2 border-t border-zinc-100">
                <div>
                  <p className="text-xs text-zinc-500 mb-0.5">Current Balance</p>
                  <p className="text-xl font-bold text-zinc-900">
                    {acc.balance < 0 ? "-" : ""}$
                    {Math.abs(acc.balance).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <span className="text-xs font-medium text-zinc-600 bg-zinc-100 px-2.5 py-1 rounded-full">
                  {acc.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Savings Goals */}
      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg tracking-tight font-bold text-zinc-900">
            Savings Goals
          </h3>
          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
            <ShieldCheck size={15} className="text-emerald-600" />
            FDIC Insured Vaults
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {initialSavingsGoals.map((goal) => {
            const pct = Math.min(
              100,
              Math.round((goal.current / goal.target) * 100)
            );
            return (
              <div
                key={goal.id}
                className="bg-white p-5 rounded-xl card-hover space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">
                      {goal.name}
                    </p>
                    <p className="text-xs text-zinc-500">
                      Target: {goal.deadline}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${goal.badgeColor}`}
                  >
                    {pct}%
                  </span>
                </div>

                <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-zinc-900 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-600">
                  <span>${goal.current.toLocaleString()} saved</span>
                  <span className="inline-flex items-center gap-1 font-medium text-zinc-900">
                    <TrendingUp size={13} className="text-emerald-600" />$
                    {goal.target.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Account Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-zinc-900">
                Link New Account
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-500 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddAccount} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Account Name
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g., Business Checking"
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Institution / Label
                </label>
                <input
                  type="text"
                  value={newInstitution}
                  onChange={(e) => setNewInstitution(e.target.value)}
                  placeholder="e.g., Chase Bank •••• 3310"
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Account Type
                  </label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 bg-white"
                  >
                    <option value="Checking">Checking</option>
                    <option value="Savings">Savings</option>
                    <option value="Credit">Credit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Initial Balance ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newBalance}
                    onChange={(e) => setNewBalance(e.target.value)}
                    placeholder="2500.00"
                    className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm font-medium text-zinc-700 bg-zinc-100 rounded-lg hover:bg-zinc-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-700 cursor-pointer"
                >
                  Link Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
