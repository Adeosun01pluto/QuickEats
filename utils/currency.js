export const formatNaira = (amount) => {
  if (!amount && amount !== 0) return "₦0";
  return "₦" + amount.toLocaleString("en-NG");
};
