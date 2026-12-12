import express from "express";
import { matchUser } from "../middleware/messages.middleware.js";

function getConversationId(username, adminUsername) {
  if (!username || !adminUsername) {
    return null;
  }

  return [username, adminUsername].sort().join("_");
}

export default function messagesRoutes(db) {
  const router = express.Router();

  router.post("/AskMe-Messages", matchUser(db), async (req, res) => {
    const { chatText, passedUsername, passedAdminUsername, selectedUser } =
      req.body;

    const userGender = await db.collection("users").findOne({
      username: passedUsername || selectedUser,
    });

    console.log(userGender?.gender);

    try {
      const user = req.matchUser?.username || passedUsername || selectedUser;
      const admin =
        req.matchAdminUser?.adminUsername || passedAdminUsername || "admin8080";

      const conversationId = getConversationId(user, admin);

      // console.log(req.matchUser.username + "hee");

      // console.log(req.matchUser?.gender);

      if (!conversationId) {
        return res.status(400).json({
          success: false,
          message: "Invalid conversation",
        });
      }

      await db.collection("AskMe-Messages").insertOne({
        conversationId,
        username: req.matchUser?.username || req.matchAdminUser?.adminUsername,
        role: req.matchUser ? "user" : "admin",
        text: chatText,
        gender:
          (req.matchAdminUser?.adminUsername || req.matchUser?.username) &&
          userGender?.gender,
        createdAt: new Date(),
      });

      return res.json({ success: true, code: "MESSAGE_SENT" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  });

  router.get("/AskMe-Messages", async (req, res) => {
    const {
      username,
      adminUsername,
      selectedUser,
      limit = 20,
      skip = 0,
    } = req.query;

    console.log(selectedUser);

    try {
      let filter = {};

      // BOTH USER + ADMIN (normal chat view)
      if (username && adminUsername) {
        const conversationId = [username, adminUsername].sort().join("_");

        filter = { conversationId };
      }

      // USER ONLY VIEW (chat with admin)
      else if (username) {
        const conversationId = [username, "admin8080"].sort().join("_");

        filter = { conversationId };
      }

      // ADMIN VIEW (must include selected user)
      else if (adminUsername && selectedUser) {
        const conversationId = [selectedUser, adminUsername].sort().join("_");

        filter = { conversationId };
      }

      const messages = await db
        .collection("AskMe-Messages")
        .find(filter)
        .sort({ createdAt: -1 }) // IMPORTANT: chat order
        .skip(Number(skip))
        .limit(Number(limit))
        .toArray();

      //Counts
      messages.reverse();

      const users = await db.collection("users").find({}).toArray();
      const readCounts = {};

      users.forEach((user) => {
        readCounts[user.username] = user.adminReadCount || 0;
      });

      res.json({
        success: true,
        data: messages,
        readCounts,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Server error",
      });
    }
  });

  router.get("/AskMe-Counts", async (req, res) => {
    const { username, adminUsername, selectedUser, skip = 0 } = req.query;

    try {
      let filter = {};

      // BOTH USER + ADMIN (normal chat view)
      if (username && adminUsername) {
        const conversationId = [username, adminUsername].sort().join("_");

        filter = { conversationId };
      }

      // USER ONLY VIEW (chat with admin)
      else if (username) {
        const conversationId = [username, "admin8080"].sort().join("_");

        filter = { conversationId };
      }

      // ADMIN VIEW (must include selected user)
      else if (adminUsername && selectedUser) {
        const conversationId = [selectedUser, adminUsername].sort().join("_");

        filter = { conversationId };
      }

      const messages = await db
        .collection("AskMe-Messages")
        .find(filter)
        .sort({ createdAt: 1 }) // IMPORTANT: chat order
        .skip(Number(skip))
        .toArray();

      //Counts

      const users = await db.collection("users").find({}).toArray();

      const readCounts = {};

      users.forEach((user) => {
        readCounts[user.username] = user.adminReadCount || 0;
      });

      res.json({
        success: true,
        data: messages,
        readCounts,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Server error",
      });
    }
  });

  return router;
}
