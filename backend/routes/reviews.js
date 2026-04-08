const express = require("express");
const router = express.Router();
const controller = require("../controllers/reviewsController");

const multer = require("multer");
const auth = require("../middleware/auth");

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

router.get("/", controller.getReviews);
router.post("/", auth, upload.single("imagen"), controller.createReview);

/* EDITAR */
router.put("/:id", auth, upload.single("imagen"), controller.updateReview);

/* ELIMINAR */
router.delete("/:id", auth, controller.deleteReview);

module.exports = router;