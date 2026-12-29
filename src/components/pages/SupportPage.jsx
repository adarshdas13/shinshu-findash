import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  Search,
  ShieldQuestion,
} from "lucide-react";
import PageHeader from "../ui/PageHeader";
import ExpenseSummaryCard from "../ui/ExpenseSummaryCard";
import { supportFaqs } from "../../assets/data";

export default function SupportPage({ onNavigate, unreadCount }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState(supportFaqs[0].id);
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("Account Sync");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filteredFaqs = supportFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setSubject("");
    setMessage("");
  };

  return (
    <div className="flex-1 space-y-8">
      <PageHeader
        title="Help & Support"
        subtitle="Find quick answers, browse guides, or contact the Shinshu support team."
        onNavigate={onNavigate}
        unreadCount={unreadCount}
      />

      {/* Quick Help Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <ExpenseSummaryCard
          label="Knowledge Base"
          amount="24 Guides"
          icon={BookOpen}
          colorClass="bg-blue-200"
          iconColor="text-blue-600"
        />
        <ExpenseSummaryCard
          label="Avg Response Time"
          amount="< 2 Hours"
          icon={MessageSquare}
          colorClass="bg-emerald-200"
          iconColor="text-emerald-600"
        />
        <ExpenseSummaryCard
          label="System Status"
          amount="All Operational"
          icon={ShieldQuestion}
          colorClass="bg-amber-200"
          iconColor="text-amber-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 sm:p-6">
        {/* FAQ Accordion */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg tracking-tight font-bold text-zinc-900">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search help articles..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl card-hover overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full p-4 flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-zinc-900 pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-zinc-500 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-zinc-600 leading-relaxed border-t border-zinc-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-6 rounded-xl card-hover space-y-5 h-fit">
          <div>
            <h3 className="text-lg tracking-tight font-bold text-zinc-900">
              Submit a Support Request
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              Need help with a transaction, bank link, or billing? Send us a
              note.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center space-y-2">
              <CheckCircle2
                size={28}
                className="text-emerald-600 mx-auto"
              />
              <p className="text-sm font-semibold text-zinc-900">
                Ticket Submitted
              </p>
              <p className="text-xs text-zinc-600">
                Our team received your request and will reply to your email
                shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 inline-block text-xs font-medium text-zinc-900 underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900"
                >
                  <option value="Account Sync">Account Sync</option>
                  <option value="Transactions & Budgets">
                    Transactions & Budgets
                  </option>
                  <option value="Investments">Investments</option>
                  <option value="Billing & Premium">Billing & Premium</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief summary of your issue"
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe what happened..."
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-zinc-900 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
