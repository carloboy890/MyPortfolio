import express from "express";
import bcrypt from "bcrypt";
import {
  checkUsername,
  checkUserExists,
  checkLoginUserExist,
  checkAdminUsername,
  userToMessage,
  checkPass,
  checkLoginAdminExist,
} from "../middleware/auth.middleware.js";

export default function authRoutes(db) {
  const router = express.Router();

  router.post(
    "/reg-username",
    checkUsername,
    checkUserExists(db),
    async (req, res) => {
      const { username } = req.body;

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

        await db.collection("users").insertOne({ username });

        return res.json({
          success: true,
          message: "User created",
          code: "USER_CREATED",
          message1: "Registration Successful",
          user: { username },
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

        return res.json({
          success: true,
          code: "USER_LOGGED_IN",
          message: "Logging in..",
          username: username,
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

  return router;
}
