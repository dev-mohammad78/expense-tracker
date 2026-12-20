import { useState } from "react";

function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");

  const [errors, setErrors] = useState({});

  function validateForm() {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "لطفاً عنوان تراکنش را وارد کنید.";
    }

    const parsedAmount = Number(amount);

    if (
      amount.trim() === "" ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0
    ) {
      newErrors.amount = "لطفاً یک مبلغ معتبر و مثبت وارد کنید.";
    }

    if (!["income", "expense"].includes(type)) {
      newErrors.type = "لطفاً نوع تراکنش را انتخاب کنید.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  const formatAmountInput = (value) => {
    const digits = String(value).replace(/[^\d]/g, "");

    if (!digits) return "";

    return new Intl.NumberFormat("en-US").format(Number(digits));
  };

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    onAddTransaction({
      title: title.trim(),
      amount: Number(amount),
      type,
    });

    setTitle("");
    setAmount("");
    setType("");
    setErrors({});
  }

  return (
    <section
      aria-labelledby="form-heading"
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm"
    >
      <h2 id="form-heading" className="text-lg font-bold">
        افزودن تراکنش جدید
      </h2>

      <p className="mt-1 text-sm text-slate-500 dark:text-[var(--color-text-muted)]">
        درآمد یا هزینه جدید خود را ثبت کنید.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* عنوان تراکنش */}
        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-medium">
            عنوان تراکنش
          </label>

          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setErrors((current) => ({
                ...current,
                title: "",
              }));
            }}
            placeholder="مثلاً حقوق ماهانه"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm outline-none transition focus:border-indigo-500 dark:border-slate-600"
          />

          {errors.title && (
            <p
              id="title-error"
              role="alert"
              className="mt-2 text-xs text-rose-500"
            >
              {errors.title}
            </p>
          )}
        </div>

        {/* مبلغ تراکنش */}
        <div>
          <label htmlFor="amount" className="mb-2 block text-sm font-medium">
            مبلغ (تومان)
          </label>

          <input
            id="amount"
            type="text"
            inputMode="numeric"
            dir="ltr"
            value={formatAmountInput(amount)}
            onChange={(event) => {
              const rawValue = event.target.value.replace(/[^\d]/g, "");

              setAmount(rawValue);
              setErrors((current) => ({
                ...current,
                amount: "",
              }));
            }}
            placeholder="مثلاً ۱۵۰۰۰۰۰"
            aria-invalid={Boolean(errors.amount)}
            aria-describedby={errors.amount ? "amount-error" : undefined}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm outline-none transition focus:border-indigo-500 dark:border-slate-600"
          />

          {errors.amount && (
            <p
              id="amount-error"
              role="alert"
              className="mt-2 text-xs text-rose-500"
            >
              {errors.amount}
            </p>
          )}
        </div>

        {/* نوع تراکنش */}
        <div>
          <label htmlFor="type" className="mb-2 block text-sm font-medium">
            نوع تراکنش
          </label>

          <select
            id="type"
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              setErrors((current) => ({
                ...current,
                type: "",
              }));
            }}
            aria-invalid={Boolean(errors.type)}
            aria-describedby={errors.type ? "type-error" : undefined}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm outline-none transition focus:border-indigo-500 dark:border-slate-600"
          >
            <option value="">انتخاب نوع تراکنش</option>
            <option value="income">درآمد</option>
            <option value="expense">هزینه</option>
          </select>

          {errors.type && (
            <p
              id="type-error"
              role="alert"
              className="mt-2 text-xs text-rose-500"
            >
              {errors.type}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
        >
          + ثبت تراکنش
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
