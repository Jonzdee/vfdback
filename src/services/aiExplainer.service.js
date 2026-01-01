async function generateExplanation({ creditScore, isEligible, reasons, loanDetails, riskLevel }) {
    if (isEligible) {
        return `Based on your credit score of ${creditScore} and current obligations, you are eligible for a loan of ${loanDetails ? loanDetails.totalRepayment : 'N/A'} over ${loanDetails ? loanDetails.tenor : 6} months. Your risk level is ${riskLevel}.`;
    } else {
        return `You are not eligible for a loan at this time. Reasons: ${reasons.join(", ")}. Improve your eligibility by reducing existing debts or increasing your income.`;
    }
}

module.exports = { generateExplanation };
