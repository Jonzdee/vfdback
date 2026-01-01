function generateFakeCreditScore({ income, employmentType, hasExistingLoan }) {
    let score = 500;

    if (income >= 300000) score += 150;
    else if (income >= 200000) score += 100;
    else if (income >= 100000) score += 50;

    if (employmentType === "salary") score += 80;
    if (employmentType === "self-employed") score += 40;

    if (hasExistingLoan) score -= 50;

    score += Math.floor(Math.random() * 40) - 20;

    score = Math.max(300, Math.min(score, 850));

    let riskLevel = "High";
    if (score >= 650) riskLevel = "Low";
    else if (score >= 550) riskLevel = "Medium";

    return { creditScore: score, riskLevel };
}

module.exports = { generateFakeCreditScore };
