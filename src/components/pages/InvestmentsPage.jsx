import { useState } from "react";
import { BarChart3, PieChart, TrendingUp } from "lucide-react";
import PageHeader from "../ui/PageHeader";
import ExpenseSummaryCard from "../ui/ExpenseSummaryCard";
import { portfolioHoldings } from "../../assets/data";

const timeframes = ["1W", "1M", "3M", "1Y", "ALL"];
const assetTypes = ["All", "ETF", "Stock", "Bonds", "Crypto"];

const performanceByRange = {
  "1W": { returnPct: "+1.8%", gain: "+$984.20" },
  "1M": { returnPct: "+4.6%", gain: "+$2,410.50" },
  "3M": { returnPct: "+9.4%", gain: "+$4,720.00" },
  "1Y": { returnPct: "+18.7%", gain: "+$8,690.40" },
  ALL: { returnPct: "+42.3%", gain: "+$16,420.00" },
};

export default function InvestmentsPage({ onNavigate, unreadCount }) {
  const [range, setRange] = useState("1Y");
  const [typeFilter, setTypeFilter] = useState("All");

  const totalPortfolioValue = portfolioHoldings.reduce(
    (sum, item) => sum + item.shares * item.price,
    0
  );

  const filteredHoldings =
    typeFilter === "All"
      ? portfolioHoldings
      : portfolioHoldings.filter((h) => h.type === typeFilter);

  return (
    <div className="flex-1 space-y-8">
      <PageHeader
        title="Investments"
        subtitle="Monitor your portfolio performance, asset allocation, and market positions."
        onNavigate={onNavigate}
        unreadCount={unreadCount}
        rightAction={
          <div className="flex items-center bg-white rounded-lg p-1 border border-zinc-200">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => setRange(tf)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  range === tf
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <ExpenseSummaryCard
          label="Portfolio Value"
          amount={`$${totalPortfolioValue.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
          icon={PieChart}
          colorClass="bg-blue-200"
          iconColor="text-blue-600"
        />
        <ExpenseSummaryCard
          label={`Return (${range})`}
          amount={performanceByRange[range].returnPct}
          icon={TrendingUp}
          colorClass="bg-emerald-200"
          iconColor="text-emerald-600"
        />
        <ExpenseSummaryCard
          label={`Net Gain (${range})`}
          amount={performanceByRange[range].gain}
          icon={BarChart3}
          colorClass="bg-amber-200"
          iconColor="text-amber-600"
        />
      </div>

      {/* Allocation Breakdown */}
      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg tracking-tight font-bold text-zinc-900">
            Asset Allocation
          </h3>
          <span className="text-xs text-zinc-500">Target Risk: Balanced</span>
        </div>

        <div className="bg-white p-5 rounded-xl card-hover space-y-4">
          <div className="flex h-3 w-full rounded-full overflow-hidden gap-0.5">
            <div className="bg-blue-500 h-full" style={{ width: "46%" }} />
            <div className="bg-emerald-500 h-full" style={{ width: "33%" }} />
            <div className="bg-amber-400 h-full" style={{ width: "14%" }} />
            <div className="bg-orange-500 h-full" style={{ width: "7%" }} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <div>
                <p className="text-xs text-zinc-500">Index ETFs</p>
                <p className="text-sm font-semibold text-zinc-900">46%</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <div>
                <p className="text-xs text-zinc-500">Equities</p>
                <p className="text-sm font-semibold text-zinc-900">33%</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div>
                <p className="text-xs text-zinc-500">Fixed Income</p>
                <p className="text-sm font-semibold text-zinc-900">14%</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              <div>
                <p className="text-xs text-zinc-500">Digital Assets</p>
                <p className="text-sm font-semibold text-zinc-900">7%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-lg tracking-tight font-bold text-zinc-900">
            Holdings
          </h3>

          <div className="flex flex-wrap gap-2">
            {assetTypes.map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  typeFilter === type
                    ? "bg-zinc-900 text-white"
                    : "bg-white text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-200">
              <thead className="bg-zinc-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase">
                    Asset
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase">
                    Type
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase">
                    Shares
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase">
                    Price
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase">
                    24h Change
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {filteredHoldings.map((h) => {
                  const total = h.shares * h.price;
                  return (
                    <tr
                      key={h.symbol}
                      className="hover:bg-zinc-50 transition-colors"
                    >
                      <td className="p-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full ${h.bgColor} ${h.textColor} center-item text-xs font-bold`}
                          >
                            {h.symbol}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-zinc-900">
                              {h.symbol}
                            </p>
                            <p className="text-xs text-zinc-500">{h.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 whitespace-nowrap text-xs font-medium text-zinc-600">
                        <span className="bg-zinc-100 px-2.5 py-1 rounded-full">
                          {h.type}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap text-sm text-zinc-700 text-right">
                        {h.shares}
                      </td>
                      <td className="p-4 whitespace-nowrap text-sm text-zinc-700 text-right">
                        ${h.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-4 whitespace-nowrap text-right">
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            h.changePct >= 0
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {h.changePct >= 0 ? "+" : ""}
                          {h.changePct}%
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap text-sm font-bold text-zinc-900 text-right">
                        ${total.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
