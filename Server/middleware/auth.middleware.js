//Registration Field

export function checkUsername(req, res, next) {
  const { username } = req.body;

  if (!username || username.trim() === "") {
    return res.json({
      success: false,
      code: "USERNAME_REQUIRED",
      message: "Username is required",
    });
  }

  next();
}

export async function checkUserExists(req, res, next) {
  const { username } = req.body;

  try {
    const isAdmin = username === "admin8080";

    req.existingUser = await db.collection("users").findOne({ username });

    req.isAdmin = isAdmin;
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

//Login Field USER

export async function checkLoginUserExist(req, res, next) {
  const { username } = req.body;

  try {
    const existingUser = await db.collection("users").findOne({ username });

    if (!existingUser) {
      return res.json({
        success: false,
        code: "NO_USER_FOUND",
        message: "User does not exist",
      });
    }

    req.existingUser = existingUser;
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

export async function userToMessage(req, res, next) {
  const { username, adminUsername } = req.body;

  try {
    const existingMessUser = await db
      .collection("AskMe-Messages")
      .find({ username: username });
    if (!existingMessUser) {
      await db.collection("AskMe-Messages").insertOne({ username });
    }
    if (adminUsername === "admin8080") {
      await db.collection("AskMe-Messages").insertOne({ adminUsername });
      if (!existingMessUser) {
      }
    }

    req.existingMessUser = existingMessUser;
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error" });
  }
}

//Login Field admin

export function checkAdminUsername(req, res, next) {
  const { adminUsername } = req.body;

  if (!adminUsername || adminUsername.trim() === "") {
    return res.json({
      success: false,
      code: "USERNAME_REQUIRED",
      message: "Admin username is required",
    });
  }

  next();
}

export async function checkLoginAdminExist(req, res, next) {
  const { adminUsername } = req.body;
  try {
    const existingAdmin = await db
      .collection("admin")
      .findOne({ adminUsername });

    if (!existingAdmin) {
      return res.json({
        success: false,
        code: "NO_ADMIN_FOUND",
        message: "Admin does not exist",
      });
    }

    req.existingAdmin = existingAdmin;
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

export function checkPass(req, res, next) {
  const { adminPassword } = req.body;

  if (!adminPassword || adminPassword.trim() === "") {
    return res.json({
      success: false,
      code: "PASSWORD_REQUIRED",
      message: "Password is required",
    });
  }
  next();
}
