const express = require("express");
const router = express.Router();
const db = require("../db/mysql");

router.get("/", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) return res.json(err);
        res.json(result);
    });
});

router.post("/", (req, res) => {
    const { name, email } = req.body;
    db.query(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        [name, email],
        (err, result) => {
            if (err) return res.json(err);
            res.json({ message: "User added" });
        }
    );
});

module.exports = router;
