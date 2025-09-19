const bcrypt = require("bcryptjs");

const users = [
  {
    username: "Diwas",
    email: "diwas@gmail.com",
    password: bcrypt.hashSync("Diwas123", 10),
    role: "admin",
  },
];

module.exports = users;
