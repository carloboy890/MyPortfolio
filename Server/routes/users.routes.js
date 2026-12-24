import express from "express";
import { verifyToken } from "../utils/jwt.utils.js";

export default function userRoutes(db) {
  const router = express.Router();

  router.get("/get-user", async (req, res) => {
    const { username } = req.query;

    try {
      const user = await db.collection("users").findOne({ username });

      res.json({
        success: true,
        user,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  });

  router.post("/set-gender", async (req, res) => {
    const { username, gender } = req.body;

    try {
      await db
        .collection("users")
        .updateOne({ username }, { $set: { gender } });

      console.log(gender);

      res.json({
        success: true,
        message: "Gender saved",
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  });

  router.put("/update-read-count", async (req, res) => {
    try {
      const { username, readCount } = req.body;

      await db.collection("users").updateOne(
        { username },
        {
          $set: {
            adminReadCount: readCount,
          },
        },
      );

      res.json({
        message: "Read count updated",
      });
    } catch (err) {
      console.error(err);

      res.status(500).json({
        message: "Server error",
      });
    }
  });

  router.get("/reg-username", async (req, res) => {
    const { username, gender } = req.body;

    const users = await db.collection("users").find().toArray();
    res.json(users);
  });

  router.get("/userLogin", async (req, res) => {
    const users = await db.collection("users").find().toArray();
    res.json(users);
  });

  //JWT Verify

  router.get("/auth/me", verifyToken, (req, res) => {
    console.log(req.user.username);
    console.log(req.user.gender);
    console.log(req.user.role);

    return res.json({
      success: true,
      user: {
        userId: req.user.userId,
        username: req.user.username,
        gender: req.user.gender,
        role: req.user.role,
      },
    });
  });

  return router;
}
