function calculateEligibility({ income, existingObligations, creditScore, desiredLoanAmount, employmentType, minIncome = 100000, maxLoanMultiplier = 3, minScore = 550, maxDti = 40 }) {
    const monthlyRepaymentEstimate = desiredLoanAmount / 6;
    const totalObligations = Number(existingObligations) + monthlyRepaymentEstimate;
    const dti = (totalObligations / Number(income)) * 100;

    let isEligible = true;
    let reason = [];

    if (creditScore < minScore) {
        isEligible = false;
        reason.push("Credit score too low");
    }
    if (dti > maxDti) {
        isEligible = false;
        reason.push("Debt-to-Income ratio too high");
    }
    if (income < minIncome) {
        isEligible = false;
        reason.push("Income too low");
    }

    let maxLoan = income * maxLoanMultiplier;
    if (!isEligible) maxLoan = 0;

    let riskLevel = "High";
    if (creditScore >= 650 && dti <= 30) riskLevel = "Low";
    else if (creditScore >= 550) riskLevel = "Medium";

    return {
        isEligible,
        reason,
        maxLoan,
        dti: dti.toFixed(2),
        riskLevel
    };
}
module.exports = { calculateEligibility };