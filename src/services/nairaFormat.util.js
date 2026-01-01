function formatNaira(amount) {
    if (isNaN(amount) || amount === "" || amount === null) return "--";
    return "₦" + Number(amount).toLocaleString("en-NG");
}
module.exports = { formatNaira };