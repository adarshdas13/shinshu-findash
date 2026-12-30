# Shinshu FinDash

A modern multi-page personal finance and advisor dashboard built with React, Vite, Tailwind CSS v4, and Lucide icons.

## Preview

<img width="1469" height="871" alt="Screenshot 2026-12-30 at 11 33 59 AM" src="https://github.com/user-attachments/assets/6d2305b5-2046-44c3-8a29-9e232818b722" />


## Pages & Features

- **Login Screen** (`src/components/LoginScreen.jsx`) — Demo authentication entry screen (`demo@findash.com`) leading into the dashboard workspace.
- **Dashboard** (`src/components/MainContent.jsx`) — Monthly spending summary cards, recent spending feed, budget utilization trackers, and scheduled payments table.
- **Accounts** (`src/components/pages/AccountsPage.jsx`) — Net liquid worth overview, filterable bank/savings/credit accounts, savings goal progress bars, and an interactive **Link New Account** modal.
- **Transactions** (`src/components/pages/TransactionsPage.jsx`) — Income, expense, and net cash flow metrics, search and category/type filters, **Record Transaction** modal, and CSV export.
- **Investments** (`src/components/pages/InvestmentsPage.jsx`) — Portfolio value, timeframe return selector (`1W`, `1M`, `3M`, `1Y`, `ALL`), asset allocation breakdown, and filterable holdings table.
- **Notifications** (`src/components/pages/NotificationsPage.jsx`) — Category-filtered alert center with click-to-read and **Mark All Read** actions synced with the sidebar badge count.
- **Settings** (`src/components/pages/SettingsPage.jsx`) — Profile & currency preferences, Shinshu Standard/Premium plan card, two-factor authentication toggle, and notification preference switches.
- **Help & Support** (`src/components/pages/SupportPage.jsx`) — Searchable FAQ accordion and interactive support request form.
- **Responsive Layout & Agenda** (`src/components/DashboardLayout.jsx`, `src/components/RightPanel.jsx`) — Persistent desktop sidebar, mobile slide-out navigation drawer, and right-hand advisor profile & agenda panel.

## Tech Stack

- **React** `19.3.1`
- **Vite** `8.4.0`
- **Tailwind CSS** `4.3.5` (`@tailwindcss/vite`)
- **Lucide React** `1.84.0`

## Project Structure

```text
src/
├── assets/
│   └── data.jsx              # Navigation tabs and mock financial datasets
├── components/
│   ├── pages/
│   │   ├── AccountsPage.jsx
│   │   ├── InvestmentsPage.jsx
│   │   ├── NotificationsPage.jsx
│   │   ├── SettingsPage.jsx
│   │   ├── SupportPage.jsx
│   │   └── TransactionsPage.jsx
│   ├── ui/
│   │   ├── AccountCard.jsx
│   │   ├── CalendarDay.jsx
│   │   ├── EventCard.jsx
│   │   ├── ExpenseSummaryCard.jsx
│   │   ├── ListItemCard.jsx
│   │   ├── NavItems.jsx
│   │   ├── PageHeader.jsx
│   │   ├── Payments.jsx
│   │   └── ProfileAvatar.jsx
│   ├── DashboardLayout.jsx
│   ├── LoginScreen.jsx
│   ├── MainContent.jsx
│   ├── RightPanel.jsx
│   └── Sidebar.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint
```
