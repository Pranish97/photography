import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import {
  findUserByEmail,
  createUser,
  getRoleId,
  assignUserRole,
} from "../../models/userModel.js";

//register user
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await findUserByEmail(email);

    if (existingUser.length > 0) {
      return res.json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userId = await createUser(name, email, hashedPassword);

    const roleData = await getRoleId("User");

    await assignUserRole(userId, roleData.role_id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//login user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Get user from DB
    const checkUser = await findUserByEmail(email);

    if (!checkUser || !checkUser.password) {
      return res.json({
        success: false,
        message: "Invalid Credentials!",
        error: true,
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, checkUser.password);

    if (!isPasswordValid) {
      return res.json({
        success: false,
        message: "Invalid Credentials!",
        error: true,
      });
    }

    // Generate token
    const token = jwt.sign(
      {
        id: checkUser.user_id,
        email: checkUser.email,
        role: checkUser.role,
      },
      process.env.CLIENT_SECRET_KEY || "CLIENT_SECRET_KEY",
      { expiresIn: "30m" },
    );

    res
      .cookie("token", token, { httpOnly: true, secure: false })
      .status(200)
      .json({
        success: true,
        message: "Login Successfully!",
        user: {
          id: checkUser.user_id,
          email: checkUser.email,
          role: checkUser.role,
        },
        token: token,
      });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

//logout user
export const logout = async (req, res) => {
  res.clearCookie("token").status(200).json({
    success: true,
    message: "Logout Successfully!",
    error: false,
  });
};
