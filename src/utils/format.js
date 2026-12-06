const inrFormatter = new Intl.NumberFormat("en-IN");

export function formatINR(amount) {
  return `₹${inrFormatter.format(amount)}`;
}

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
