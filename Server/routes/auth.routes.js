import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  generateToken,
  setTokenCookie,
  cookieOptions,
} from "../utils/jwt.utils.js";
import {
  checkUsername,
  checkUserExists,
  checkLoginUserExist,
  checkAdminUsername,
  userToMessage,
  checkPass,
  checkLoginAdminExist,
  checkGender,
} from "../middleware/auth.middleware.js";

export default function authRoutes(db) {
  const router = express.Router();

  router.post(
    "/reg-username",
    checkUsername,
    checkUserExists(db),
    checkGender(),
    async (req, res) => {
      const { username, gender } = req.body;

      try {
        if (req.isAdmin) {
          req.existingAdmin = await db
            .collection("admin")
            .findOne({ username });
          if (req.existingAdmin) {
            return res.json({
              success: false,
              code: "USER_EXISTS",
              message: "User already exists!",
            });
          }
        }

        const users = await db.collection("users").find().toArray();
        const adminUser = await db.collection("admin").find().toArray();

        if (req.existingUser) {
          return res.json({
            success: false,
            code: "USER_EXISTS",
            message: "User already exists!",
          });
        }

        await db.collection("users").insertOne({ username, gender });

        return res.json({
          success: true,
          message: "User created",
          code: "USER_CREATED",
          message1: "Registration Successful",
          user: { username, gender },
        });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error" });
      }
    },
  );

  router.post(
    "/userLogin",
    checkUsername,
    checkLoginUserExist(db),
    userToMessage(db),
    async (req, res) => {
      const { username } = req.body;

      try {
        if (req.existingUser.username !== username) {
          return res.json({
            success: false,
            code: "INVALID_USERNAME",
            message: "Invalid Username",
          });
        }

        const gender = req.existingUser.gender;

        // NEW: Generate JWT
        const token = generateToken({
          _id: req.existingUser._id,
          username: req.existingUser.username,
          gender: req.existingUser.gender,
          role: "user",
        });

        // NEW: Store JWT in HttpOnly cookie
        setTokenCookie(res, token);

        console.log(setTokenCookie);

        return res.json({
          success: true,
          code: "USER_LOGGED_IN",
          message: "Logging in..",
          user: { username, gender },
        });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
      }
    },
  );

  router.post(
    "/adminLogin",
    checkAdminUsername,
    checkPass,
    checkLoginAdminExist(db),
    async (req, res) => {
      const { adminUsername, adminPassword } = req.body;

      try {
        const isMatch = await bcrypt.compare(
          adminPassword,
          req.existingAdmin.adminPassword,
        );

        if (!isMatch) {
          return res.json({
            success: false,
            code: "INVALID_PASSWORD",
            message: "Invalid Admin Password",
          });
        }

        // NEW: Generate JWT
        const token = generateToken({
          _id: req.existingAdmin._id,
          username: req.existingAdmin.adminUsername,
          role: "admin",
        });

        // NEW: Store JWT in HttpOnly cookie
        setTokenCookie(res, token);

        return res.json({
          success: true,
          adminUsername: adminUsername,
          code: "ADMIN_LOGGED_IN",
          message: "Admin Logging in. .",
        });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
      }
    },
  );

  //JWT CLEARING

  router.post("/auth/logout", (req, res) => {
    res.clearCookie("token", cookieOptions());

    return res.json({
      success: true,
      message: "Logged out successfully",
    });
  });

  return router;
}
