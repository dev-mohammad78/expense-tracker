import formatCurrency from "../utils/formatCurrency";

function BalanceCard({ balance }) {
  return (
    <section
      aria-label="موجودی کل"
      className="overflow-hidden rounded-2xl bg-[var(--color-primary)] p-6 text-white shadow-lg sm:p-8"
    >
      <p className="text-sm font-medium text-indigo-100">موجودی کل</p>

      <p className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {formatCurrency(balance)}
      </p>

      <p className="mt-3 text-sm text-indigo-100">خلاصه وضعیت مالی شما</p>
    </section>
  );
}

export default BalanceCard;
