const db = require("../config/db");

exports.getDashboardStats = (req, res) => {

  const stats = {};

  db.query(
    "SELECT COUNT(*) AS totalUsers FROM users",
    (err, result) => {

      if (err) return res.status(500).json(err);

      stats.totalUsers = result[0].totalUsers;

      db.query(
        "SELECT COUNT(*) AS activeUsers FROM users WHERE status='Active'",
        (err, result) => {

          if (err) return res.status(500).json(err);

          stats.activeUsers = result[0].activeUsers;

          db.query(
            "SELECT role_id, COUNT(*) AS count FROM users GROUP BY role_id",
            (err, result) => {

              if (err) return res.status(500).json(err);

              stats.admins = 0;
              stats.managers = 0;
              stats.instructors = 0;
              stats.students = 0;

              result.forEach((row) => {
                if (row.role_id === 1) stats.admins = row.count;
                if (row.role_id === 2) stats.managers = row.count;
                if (row.role_id === 3) stats.instructors = row.count;
                if (row.role_id === 4) stats.students = row.count;
              });

              res.json(stats);
            }
          );
        }
      );
    }
  );
};