const users = [
    { id: 1, username: "customer", password: "vfd2024", name: "John Doe", type: "user" },
    { id: 2, username: "admin", password: "vfdsuper", name: "Admin", type: "admin" }
];

function findUser(username, password) {
    return users.find(u => u.username === username && u.password === password);
}

function getUserById(id) {
    return users.find(u => u.id === id);
}

module.exports = { findUser, getUserById };