import { useEffect, useMemo } from "react";

import Header from "./components/Header";
import BalanceCard from "./components/BalanceCard";
import SummaryCard from "./components/SummaryCard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

import useLocalStorage from "./hooks/useLocalStorage";

function isValidTransactions(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        item.title.trim().length > 0 &&
        typeof item.amount === "number" &&
        Number.isFinite(item.amount) &&
        item.amount > 0 &&
        ["income", "expense"].includes(item.type) &&
        typeof item.date === "string" &&
        Number.isFinite(Date.parse(item.date)),
    )
  );
}

function App() {
  const [savedTransactions, setSavedTransactions] = useLocalStorage(
    "expense-tracker-transactions",
    [],
  );

  const transactions = isValidTransactions(savedTransactions)
    ? savedTransactions
    : [];

  const [theme, setTheme] = useLocalStorage("expense-tracker-theme", "light");

  // Calculate financial summary.
  const summary = useMemo(() => {
    return transactions.reduce(
      (totals, transaction) => {
        if (transaction.type === "income") {
          totals.income += transaction.amount;
        } else {
          totals.expenses += transaction.amount;
        }

        return totals;
      },
      {
        income: 0,
        expenses: 0,
      },
    );
  }, [transactions]);

  const balance = summary.income - summary.expenses;

  // Apply selected theme.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Add transaction.
  const handleAddTransaction = (transactionData) => {
    const newTransaction = {
      ...transactionData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };

    setSavedTransactions((currentTransactions) => {
      const current = isValidTransactions(currentTransactions)
        ? currentTransactions
        : [];

      return [newTransaction, ...current];
    });
  };

  // Delete transaction.
  const handleDeleteTransaction = (id) => {
    setSavedTransactions((currentTransactions) =>
      Array.isArray(currentTransactions)
        ? currentTransactions.filter((transaction) => transaction?.id !== id)
        : [],
    );
  };

  // Toggle theme.
  const handleToggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] transition-colors duration-300">
      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* موجودی کل */}
        <BalanceCard balance={balance} />

        {/* خلاصه مالی */}
        <section
          aria-label="خلاصه مالی"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <SummaryCard
            title="مجموع درآمدها"
            amount={summary.income}
            icon="↗"
            color="border-[var(--color-border-green)] bg-[var(--color-green)] text-[var(--color-text-green)]"
          />

          <SummaryCard
            title="مجموع هزینه‌ها"
            amount={summary.expenses}
            icon="↘"
            color="border-[var(--color-border-rose)] bg-[var(--color-rose)] text-[var(--color-text-rose)]"
          />
        </section>

        {/* مدیریت تراکنش‌ها */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </div>

          <div className="lg:col-span-2">
            <TransactionList
              transactions={transactions}
              onDeleteTransaction={handleDeleteTransaction}
            />
          </div>
        </div>

        <footer className="mt-12 pb-6 text-center text-xs text-[var(--color-text-muted)]">
          مدیریت هزینه‌ها · ساخته شده با React و Tailwind CSS
        </footer>
      </main>
    </div>
  );
}

export default App;
