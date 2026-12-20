function formatCurrency(amount) {
  return `${new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 0,
  }).format(amount)} تومان`;
}

export default formatCurrency;
