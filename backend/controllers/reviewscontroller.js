const db = require("../db");

/* OBTENER */
exports.getReviews = (req, res) => {
    db.query("SELECT * FROM reviews ORDER BY id DESC", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

/* CREAR */
exports.createReview = (req, res) => {
    const { titulo, descripcion, contenido, autor, imagenExistente } = req.body;

    const imagen = req.file
        ? req.file.filename
        : imagenExistente || null;

    const sql = `
        INSERT INTO reviews (titulo, descripcion, contenido, imagen, autor)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [titulo, descripcion, contenido, imagen, autor], (err) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Review creada correctamente",
            imagenUsada: imagen
        });
    });
};

/* EDITAR */
exports.updateReview = (req, res) => {
    const { id } = req.params;
    const { titulo, descripcion, contenido, autor, imagenExistente } = req.body;

    let sql = `
        UPDATE reviews 
        SET titulo=?, descripcion=?, contenido=?, autor=?
    `;

    const params = [titulo, descripcion, contenido, autor];

    let imagenFinal = null;

    if (req.file) {
        sql += ", imagen=?";
        imagenFinal = req.file.filename;
        params.push(imagenFinal);
    } 
    else if (imagenExistente) {
        sql += ", imagen=?";
        imagenFinal = imagenExistente;
        params.push(imagenFinal);
    }

    sql += " WHERE id=?";
    params.push(id);

    db.query(sql, params, (err) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Review actualizada",
            imagenUsada: imagenFinal
        });
    });
};

/* ELIMINAR */
exports.deleteReview = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM reviews WHERE id = ?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Review eliminada" });
    });
};