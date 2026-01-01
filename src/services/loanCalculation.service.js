function calculateLoan({ loanAmount, tenor, interestRate = 2 }) {
    // interestRate in percent per month
    const r = interestRate / 100;
    const n = tenor;

    const monthlyPayment = (loanAmount * r) / (1 - Math.pow(1 + r, -n));
    const totalRepayment = monthlyPayment * n;

    return {
        monthlyPayment: parseFloat(monthlyPayment.toFixed(2)),
        totalRepayment: parseFloat(totalRepayment.toFixed(2)),
        interestRate
    };
}

module.exports = { calculateLoan };
