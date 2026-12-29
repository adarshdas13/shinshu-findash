import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Download,
  Plus,
  Search,
  Wallet,
  X,
} from "lucide-react";
import PageHeader from "../ui/PageHeader";
import ExpenseSummaryCard from "../ui/ExpenseSummaryCard";
import { initialTransactions } from "../../assets/data";

const categories = [
  "All",
  "Income",
  "Groceries",
  "Restaurants",
  "Utilities",
  "Software",
  "Entertainment",
  "Cash",
];

export default function TransactionsPage({ onNavigate, unreadCount }) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Groceries");
  const [txType, setTxType] = useState("Expense");
  const [amount, setAmount] = useState("");
  const [account, setAccount] = useState("Shinshu Checking");

  const totalInflow = transactions
    .filter((tx) => tx.amount > 0)
    .reduce((sum, tx) => sum + tx.amount, 0);
  const totalOutflow = Math.abs(
    transactions
      .filter((tx) => tx.amount < 0)
      .reduce((sum, tx) => sum + tx.amount, 0)
  );
  const netFlow = totalInflow - totalOutflow;

  const filtered = transactions.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.account.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType =
      typeFilter === "All" ||
      (typeFilter === "Income" && tx.amount > 0) ||
      (typeFilter === "Expense" && tx.amount < 0);
    const matchesCategory =
      categoryFilter === "All" || tx.category === categoryFilter;
    return matchesSearch && matchesType && matchesCategory;
  });

  const handleAddTransaction = (e) => {
    e.preventDefault();
    const numeric = Math.abs(parseFloat(amount) || 0);
    const newTx = {
      id: `tx-${Date.now()}`,
      title: title.trim(),
      category,
      account,
      date: "Dec 29, 2026",
      amount: txType === "Income" ? numeric : -numeric,
      status: "Completed",
      src: txType === "Income" ? "/user-5.png" : "/user-6.png",
    };
    setTransactions([newTx, ...transactions]);
    setTitle("");
    setAmount("");
    setShowAddModal(false);
  };

  const handleExportCsv = () => {
    const headers = ["Title,Category,Account,Date,Amount,Status"];
    const rows = filtered.map(
      (tx) =>
        `"${tx.title}","${tx.category}","${tx.account}","${tx.date}",${tx.amount},"${tx.status}"`
    );
    const blob = new Blob([headers.concat(rows).join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shinshu-transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 space-y-8">
      <PageHeader
        title="Transactions"
        subtitle="Inspect every inflow, expense, and recurring charge across your accounts."
        onNavigate={onNavigate}
        unreadCount={unreadCount}
        rightAction={
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 bg-white border border-zinc-300 text-zinc-800 text-sm font-medium px-3.5 py-2 rounded-lg hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <Download size={15} />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 bg-zinc-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
            >
              <Plus size={16} />
              <span>Add Entry</span>
            </button>
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <ExpenseSummaryCard
          label="Total Income"
          amount={`+$${totalInflow.toLocaleString("en-US", {
            minimumFractionDigits: 2,
          })}`}
          icon={ArrowDownLeft}
          colorClass="bg-emerald-200"
          iconColor="text-emerald-600"
        />
        <ExpenseSummaryCard
          label="Total Spending"
          amount={`-$${totalOutflow.toLocaleString("en-US", {
            minimumFractionDigits: 2,
          })}`}
          icon={ArrowUpRight}
          colorClass="bg-pink-200"
          iconColor="text-red-500"
        />
        <ExpenseSummaryCard
          label="Net Cash Flow"
          amount={`${netFlow >= 0 ? "+" : "-"}$${Math.abs(netFlow).toLocaleString(
            "en-US",
            { minimumFractionDigits: 2 }
          )}`}
          icon={Wallet}
          colorClass="bg-blue-200"
          iconColor="text-blue-600"
        />
      </div>

      {/* Filters & Table */}
      <div className="p-4 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search merchant, category, or account..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["All", "Income", "Expense"].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  typeFilter === t
                    ? "bg-zinc-900 text-white"
                    : "bg-white text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {t}
              </button>
            ))}

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white text-zinc-700 border border-zinc-200 focus:outline-none cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-200">
              <thead className="bg-zinc-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Transaction
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Account
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-200">
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-8 text-center text-sm text-zinc-500"
                    >
                      No transactions match your current filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((tx) => (
                    <tr
                      key={tx.id}
                      className="hover:bg-zinc-50 transition-colors"
                    >
                      <td className="p-4 whitespace-nowrap text-sm font-medium text-zinc-900">
                        <div className="flex items-center space-x-3">
                          <div className="size-8 bg-zinc-200 rounded-full overflow-clip shrink-0">
                            <img
                              src={tx.src}
                              alt={tx.title}
                              className="size-full object-cover"
                            />
                          </div>
                          <span>{tx.title}</span>
                        </div>
                      </td>
                      <td className="p-4 whitespace-nowrap text-xs font-medium text-zinc-600">
                        <span className="bg-zinc-100 px-2.5 py-1 rounded-full">
                          {tx.category}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap text-sm text-zinc-600">
                        {tx.account}
                      </td>
                      <td className="p-4 whitespace-nowrap text-sm text-zinc-500">
                        {tx.date}
                      </td>
                      <td className="p-4 whitespace-nowrap text-xs font-medium">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${
                            tx.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              tx.status === "Completed"
                                ? "bg-green-500"
                                : "bg-orange-500"
                            }`}
                          />
                          {tx.status}
                        </span>
                      </td>
                      <td
                        className={`p-4 whitespace-nowrap text-sm font-semibold text-right ${
                          tx.amount >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {tx.amount >= 0 ? "+" : "-"}$
                        {Math.abs(tx.amount).toFixed(2)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-zinc-900">
                Record Transaction
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-500 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddTransaction} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Trader Joe's"
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Type
                  </label>
                  <select
                    value={txType}
                    onChange={(e) => setTxType(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg bg-white"
                  >
                    <option value="Expense">Expense</option>
                    <option value="Income">Income</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="45.00"
                    className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg bg-white"
                  >
                    {categories
                      .filter((c) => c !== "All")
                      .map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Account
                  </label>
                  <select
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg bg-white"
                  >
                    <option value="Shinshu Checking">Shinshu Checking</option>
                    <option value="High-Yield Savings">
                      High-Yield Savings
                    </option>
                    <option value="Sapphire Business Card">
                      Sapphire Business Card
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm font-medium text-zinc-700 bg-zinc-100 rounded-lg hover:bg-zinc-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-700 cursor-pointer"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
