import TransactionItem from "./TransactionItem";

function TransactionList({ transactions, onDeleteTransaction }) {
  return (
    <section
      aria-labelledby="history-heading"
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm "
    >
      <div>
        <h2 id="history-heading" className="text-lg font-bold">
          تاریخچه تراکنش‌ها
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-[var(--color-text-muted)]">
          تعداد تراکنش‌ها: {transactions.length}
        </p>
      </div>

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <span className="text-5xl" aria-hidden="true">
            📭
          </span>

          <h3 className="mt-4 font-semibold">هنوز تراکنشی ثبت نشده است</h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-[var(--color-text-muted)]">
            برای شروع، اولین تراکنش خود را ثبت کنید.
          </p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-slate-100 dark:divide-slate-700">
          {transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onDelete={onDeleteTransaction}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TransactionList;
