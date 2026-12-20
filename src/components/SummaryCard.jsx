import formatCurrency from "../utils/formatCurrency";

function SummaryCard({ title, amount, icon, color }) {
  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${color}`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">{title}</p>

        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/50 text-xl"
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>

      <p className="mt-4 text-2xl font-bold">{formatCurrency(amount)}</p>
    </div>
  );
}

export default SummaryCard;
