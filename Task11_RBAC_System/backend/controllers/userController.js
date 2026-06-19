const db = require("../config/db");

// =========================
// GET PROFILE
// =========================
exports.getProfile = (req, res) => {
  db.query(
    "SELECT id,name,email,role_id,status,last_login FROM users WHERE id=?",
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result[0]);
    }
  );
};

// =========================
// GET ALL USERS
// =========================
exports.getUsers = (req, res) => {
  db.query(
    "SELECT id,name,email,role_id,status FROM users",
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
};

// =========================
// UPDATE USER
// =========================
exports.updateUser = (req, res) => {
  const { name, email } = req.body;

  db.query(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [name, email, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "User Updated Successfully"
      });
    }
  );
};

// =========================
// DELETE USER
// =========================
exports.deleteUser = (req, res) => {
  const userId = req.params.id;

  db.query(
    "DELETE FROM login_history WHERE user_id=?",
    [userId],
    (err) => {
      if (err) return res.status(500).json(err);

      db.query(
        "DELETE FROM sessions WHERE user_id=?",
        [userId],
        (err) => {
          if (err) return res.status(500).json(err);

          db.query(
            "DELETE FROM users WHERE id=?",
            [userId],
            (err) => {
              if (err) return res.status(500).json(err);

              res.json({
                message: "User Deleted Successfully"
              });
            }
          );
        }
      );
    }
  );
};