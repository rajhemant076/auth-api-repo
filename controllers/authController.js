const { hashPassword, comparePassword } = require("../utils/hash");
const { findUserByEmail, createUser } = require("../models/userModel");

exports.signup = async (req, res) => {

  const { name, email, password } = req.body;

  findUserByEmail(email, async (err, result) => {

    // Handle DB error
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    // Check if user exists
    if (result && result.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    try {

      const hashedPassword = await hashPassword(password);

      createUser(name, email, hashedPassword, (err) => {

        if (err) {
          console.error(err);
          return res.status(500).json({ message: "Database insert error" });
        }

        res.json({ message: "Signup successful" });

      });

    } catch (error) {
      res.status(500).json({ message: "Password hashing failed" });
    }

  });

};


exports.login = async (req, res) => {

  const { email, password } = req.body;

  findUserByEmail(email, async (err, result) => {

    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (!result || result.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    try {

      const user = result[0];

      const match = await comparePassword(password, user.password);

      if (!match) {
        return res.status(401).json({ message: "Invalid password" });
      }

      res.json({ message: "Login successful" });

    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }

  });

};