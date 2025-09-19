const mongoose = require("mongoose");
const dotenv = require("dotenv");

const User = require("./models/userModel.js");
const users = require("./data/users.js");

dotenv.config();
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI).then(() => {
  console.log("MongoDB Connected");
});

const importData = async () => {
  try {
    await User.deleteMany();
    await User.insertMany(users);
    console.log("Admin User Imported!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    console.log("Users Destroyed!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
