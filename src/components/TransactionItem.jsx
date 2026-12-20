import formatCurrency from "../utils/formatCurrency";

function TransactionItem({ transaction, onDelete }) {
  const isIncome = transaction.type === "income";

  function formatDate(date) {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  }

  return (
    <li className="flex items-center justify-between gap-3 py-4 px-2 transition hover:bg-[var(--color-background)] rounded-2xl">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${
            isIncome
              ? "bg-emerald-100 text-emerald-600"
              : "bg-rose-100 text-rose-600"
          }`}
          aria-hidden="true"
        >
          {isIncome ? "↗" : "↙"}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{transaction.title}</p>

          <p className="mt-1 text-xs text-slate-500 dark:text-[var(--color-text-muted)]">
            {formatDate(transaction.date)} · {isIncome ? "درآمد" : "هزینه"}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <p
          className={`text-sm font-bold ${
            isIncome ? "text-emerald-600" : "text-rose-500"
          }`}
        >
          {isIncome ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </p>

        <button
          type="button"
          onClick={() => onDelete(transaction.id)}
          aria-label={`حذف ${transaction.title}`}
          title="حذف تراکنش"
          className="rounded-lg px-2 py-2 text-[var(--color-text-muted)] transition hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-950"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="m19 6-1 14H6L5 6" />
            <path d="M10 11v5" />
            <path d="M14 11v5" />
          </svg>
        </button>
      </div>
    </li>
  );
}

export default TransactionItem;
