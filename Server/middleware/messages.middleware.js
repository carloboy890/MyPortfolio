//Sending Message

export function matchUser(db) {
  return async (req, res, next) => {
    const { passedUsername, passedAdminUsername } = req.body;

    try {
      let user = null;
      let adminUser = null;

      if (passedUsername) {
        user = await db.collection("users").findOne({
          username: passedUsername,
        });

        if (!user) {
          return res.status(400).json({
            success: false,
            code: "MESSAGE_FAIL",
            message: "User not found",
          });
        }
      }

      if (passedAdminUsername) {
        adminUser = await db.collection("admin").findOne({
          adminUsername: passedAdminUsername,
        });

        if (!adminUser) {
          return res.status(400).json({
            success: false,
            code: "MESSAGE_FAIL",
            message: "Admin not found",
          });
        }
      }

      if (!user && !adminUser) {
        return res.status(400).json({
          success: false,
          code: "MESSAGE_FAIL",
          message: "No sender found",
        });
      }

      req.matchUser = user;
      req.matchAdminUser = adminUser;

      next();
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  };
}
