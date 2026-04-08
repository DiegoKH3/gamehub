const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET;
const ADMIN_KEY = "zg2026";

exports.login = (req, res) => {
    const { username, password, adminKey } = req.body;

    if (adminKey !== ADMIN_KEY) {
        return res.status(401).json({ message: "Clave secreta incorrecta" });
    }

    const sql = "SELECT * FROM users WHERE username = ?";

    db.query(sql, [username], (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length === 0) {
            return res.status(401).json({ message: "Usuario no existe" });
        }

        const user = result[0];
        const valid = bcrypt.compareSync(password, user.password);

        if (!valid) {
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username },
            SECRET,
            { expiresIn: "2h" }
        );

        res.json({ token });
    });
};