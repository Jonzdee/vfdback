const loanApps = [];

function addApplication(app) {
    loanApps.push(app);
    return app;
}

function getUserLoans(userId) {
    return loanApps.filter(a => a.userId === userId);
}

function getLoanById(id) {
    return loanApps.find(a => a.id === id);
}

module.exports = { addApplication, getUserLoans, getLoanById };
