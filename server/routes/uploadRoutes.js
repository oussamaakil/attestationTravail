// routes/uploadRoutes.js
const express = require("express");
const { getAttestation } = require("../controllers/uploadController");
const { authMiddleware } = require("../controllers/authController");

const router = express.Router();

// Route protégée (nécessite authentification)
router.get("/mine", authMiddleware, getAttestation);

module.exports = router;
