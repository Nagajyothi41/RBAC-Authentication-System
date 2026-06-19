const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password, role_id } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(name,email,password,role_id) VALUES(?,?,?,?)",
      [name, email, hashedPassword, role_id],
      (err) => {
        if (err) return res.status(500).json(err);

        res.status(201).json({
          message: "User Registered Successfully",
        });
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
};

// LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(400).json({
          message: "User Not Found",
        });
      }

      const user = result[0];

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {
        return res.status(400).json({
          message: "Invalid Password",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role_id: user.role_id,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );

      // Update Last Login
      db.query(
        "UPDATE users SET last_login=NOW() WHERE id=?",
        [user.id]
      );

      // Store Login History
      db.query(
        "INSERT INTO login_history(user_id,login_time) VALUES(?,NOW())",
        [user.id]
      );

      // Store Session
      db.query(
        "INSERT INTO sessions(user_id,token,expiry_time) VALUES(?,?,DATE_ADD(NOW(),INTERVAL 1 DAY))",
        [user.id, token]
      );

      res.json({
      message: "Login Successful",
      token,
      role_id: user.role_id,
      user_id: user.id
    });
    }
  );
};

// FORGOT PASSWORD
exports.forgotPassword = (req, res) => {
  const { email } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({
          message: "User Not Found",
        });
      }

      res.json({
        message: "Reset Password Link Sent Successfully",
      });
    }
  );
};

// RESET PASSWORD
exports.resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  const hashedPassword = await bcrypt.hash(
    newPassword,
    10
  );

  db.query(
    "UPDATE users SET password=? WHERE email=?",
    [hashedPassword, email],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Password Reset Successfully",
      });
    }
  );
};