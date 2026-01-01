const express = require("express");
const router = express.Router();
const { generateFakeCreditScore } = require("../services/creditMock.service");
const { calculateEligibility } = require("../services/loanEligibility.service");
const { calculateLoan } = require("../services/loanCalculation.service");
const { generateExplanation } = require("../services/aiExplainer.service");
const { addApplication } = require("../services/loanHistory.service");
const { getProduct } = require("../services/productRules.service");
const { formatNaira } = require("../services/nairaFormat.util");

// Middleware: get (mock) user from session/header for demo
const getUser = (req) => ({ id: 1, username: "customer" }); // Replace with session/JWT in real code

router.post("/eligibility", async (req, res) => {
    let {
        income, employmentType, hasExistingLoan, existingObligations,
        desiredLoanAmount, tenor = 6, loanType = "personal"
    } = req.body;
    income = Number(income);
    existingObligations = Number(existingObligations);
    desiredLoanAmount = Number(desiredLoanAmount);
    tenor = Number(tenor);

    const user = getUser(req);
    const product = getProduct(loanType);

    // Generate credit score
    const { creditScore } = generateFakeCreditScore({ income, employmentType, hasExistingLoan });

    // Use product-specific rules
    const eligibility = calculateEligibility({
        income, existingObligations, creditScore, desiredLoanAmount, employmentType,
        minIncome: product.minIncome, maxLoanMultiplier: product.maxLoanMultiplier, minScore: product.minScore, maxDti: product.maxDti
    });

    let loanDetails = null;
    if (eligibility.isEligible) {
        loanDetails = calculateLoan({ loanAmount: desiredLoanAmount, tenor, interestRate: product.rate });
    }

    const explanation = await generateExplanation({
        creditScore,
        isEligible: eligibility.isEligible,
        reasons: eligibility.reason,
        loanDetails,
        riskLevel: eligibility.riskLevel
    });

    // Record application (for user histories)
    const appId = String(Date.now());
    const application = {
        id: appId,
        userId: user.id,
        data: {
            ...req.body,
            checkedAt: new Date().toISOString(),
            creditScore,
            explanation,
            eligibility,
            loanDetails
        }
    };
    addApplication(application);

    res.json({
        success: true,
        data: {
            id: appId,
            creditScore,
            ...eligibility,
            loanDetails: loanDetails ? {
                ...loanDetails,
                monthlyPayment: formatNaira(loanDetails.monthlyPayment),
                totalRepayment: formatNaira(loanDetails.totalRepayment)
            } : null,
            explanation
        }
    });
});

module.exports = router;