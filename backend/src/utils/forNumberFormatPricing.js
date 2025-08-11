const numberFormat = (number, decimals = 0, decimalSeparator = ".", thousandSeparator = ",") => {
    if (number == null || isNaN(number)) return "0";
    return parseFloat(number)
        .toFixed(decimals) // Ensure correct decimal places
        .replace(".", decimalSeparator) // Replace decimal separator
        .replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator); // Add thousand separator
}

module.exports = numberFormat;