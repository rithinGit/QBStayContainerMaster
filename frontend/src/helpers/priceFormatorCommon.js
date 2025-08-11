
export function formatPriceIndianStandard(price) {
    if (price == null || isNaN(Number(price))) return '0';
    return Number(price).toLocaleString('en-IN');
}