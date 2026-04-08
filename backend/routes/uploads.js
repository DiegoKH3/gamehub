const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const auth = require("../middleware/auth");

router.get("/", auth, (req, res) => {
    const dir = path.join(__dirname, "../uploads");

    fs.readdir(dir, (err, files) => {
        if (err) return res.status(500).json(err);

        res.json(files);
    });
});

module.exports = router;