const loanProducts = [
    { slug: "personal", name: "Personal Loan", minIncome: 100000, maxLoanMultiplier: 3, minScore: 550, maxDti: 40, rate: 2 },
    { slug: "salary", name: "Salary Advance", minIncome: 80000, maxLoanMultiplier: 2, minScore: 500, maxDti: 45, rate: 1.5 }
];

function getProduct(slug) {
    return loanProducts.find(p => p.slug === slug) || loanProducts[0];
}

module.exports = { getProduct, loanProducts };