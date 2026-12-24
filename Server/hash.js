import bcrypt from "bcrypt";

const password = process.env.ADMIN_PASSWORD;

bcrypt.hash(password, 10).then((hash) => {
  console.log("HASH:", hash);
});
