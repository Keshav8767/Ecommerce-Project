export function formatMoney(amountPaise) {
    // Format as Indian Rupees with no decimal places
    // amountPaise is in paise (100 paise = ₹1)
    const amountRupees = Math.round(amountPaise / 100);
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amountRupees);
}