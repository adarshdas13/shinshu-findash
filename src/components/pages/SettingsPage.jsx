import { useState } from "react";
import { Check, DollarSign, Lock, Shield, User } from "lucide-react";
import PageHeader from "../ui/PageHeader";

export default function SettingsPage({ onNavigate, unreadCount }) {
  const [fullName, setFullName] = useState("Micheal Kaiser");
  const [email, setEmail] = useState("micheal.kaiser@findash.com");
  const [role, setRole] = useState("Financial Advisor");
  const [currency, setCurrency] = useState("USD ($)");
  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [paymentReminders, setPaymentReminders] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="flex-1 space-y-8">
      <PageHeader
        title="Settings"
        subtitle="Manage your profile details, security preferences, and billing plan."
        onNavigate={onNavigate}
        unreadCount={unreadCount}
        rightAction={
          savedBanner && (
            <span className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
              <Check size={14} />
              Changes saved
            </span>
          )
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 sm:p-6">
        {/* Profile Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-2 bg-white p-6 rounded-xl card-hover space-y-5"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-zinc-100">
            <img
              src="/user-2.png"
              alt="Micheal Kaiser"
              className="w-12 h-12 rounded-full object-cover bg-zinc-200"
            />
            <div>
              <h3 className="text-base font-bold text-zinc-900">
                Profile Information
              </h3>
              <p className="text-xs text-zinc-500">
                Update your personal and advisor workspace details.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Title / Role
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Primary Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900"
              >
                <option value="USD ($)">USD ($)</option>
                <option value="EUR (€)">EUR (€)</option>
                <option value="JPY (¥)">JPY (¥)</option>
                <option value="GBP (£)">GBP (£)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
            >
              Save Profile
            </button>
          </div>
        </form>

        {/* Plan & Security */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl card-hover space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-green-100 p-2 rounded-full">
                <DollarSign size={18} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900">
                  Shinshu Standard
                </p>
                <p className="text-xs text-zinc-500">Free Tier</p>
              </div>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Upgrade to Shinshu Premium ($9.99/mo) for unlimited bank sync,
              tax-loss harvesting, and priority advisor tools.
            </p>
            <button className="w-full bg-zinc-900 text-white text-sm py-2.5 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer">
              Upgrade to Premium
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl card-hover space-y-4">
            <div className="flex items-center gap-2">
              <Shield size={18} className="text-zinc-700" />
              <h3 className="text-sm font-bold text-zinc-900">Security</h3>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-900">
                  Two-Factor Auth
                </p>
                <p className="text-xs text-zinc-500">Authenticator app</p>
              </div>
              <button
                type="button"
                onClick={() => setTwoFactor(!twoFactor)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                  twoFactor ? "bg-zinc-900" : "bg-zinc-300"
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                    twoFactor ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
            <button
              type="button"
              className="w-full inline-flex items-center justify-center gap-2 bg-zinc-100 text-zinc-800 text-xs font-medium py-2.5 rounded-lg hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <Lock size={14} />
              Change Password
            </button>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="px-4 sm:px-6 pb-6">
        <div className="bg-white p-6 rounded-xl card-hover space-y-4">
          <h3 className="text-base font-bold text-zinc-900">
            Notification Preferences
          </h3>

          <div className="divide-y divide-zinc-100">
            {[
              {
                label: "Budget Threshold Alerts",
                desc: "Notify me when a category exceeds 80% of its monthly limit.",
                enabled: budgetAlerts,
                toggle: () => setBudgetAlerts(!budgetAlerts),
              },
              {
                label: "Scheduled Payment Reminders",
                desc: "Send reminders 24 hours before recurring bills are due.",
                enabled: paymentReminders,
                toggle: () => setPaymentReminders(!paymentReminders),
              },
              {
                label: "Weekly Cash Flow Digest",
                desc: "Receive a summary every Monday morning at 08:00.",
                enabled: weeklyDigest,
                toggle: () => setWeeklyDigest(!weeklyDigest),
              },
            ].map((pref) => (
              <div
                key={pref.label}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-medium text-zinc-900">
                    {pref.label}
                  </p>
                  <p className="text-xs text-zinc-500">{pref.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={pref.toggle}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                    pref.enabled ? "bg-zinc-900" : "bg-zinc-300"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                      pref.enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
