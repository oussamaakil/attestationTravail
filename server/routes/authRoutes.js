const express = require("express");
const {
  signIn,
  login,
  logout,
  authMiddleware,
} = require("../controllers/authController");

const router = express.Router();

router.post("/signin", signIn);
router.post("/login", login);
router.post("/logout", logout);
// Exemple d’une route protégée :
router.get("/checkauth", authMiddleware, (req, res) => {
  res.json({ message: `Bienvenue enseignant ${req.user.matricule}` });
});

module.exports = router
