const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// 1️⃣ SignIn (création mot de passe)
const signIn = async (req, res) => {
  const { matricule, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT "رقم التسجيل", password FROM "الاساتذة" WHERE "رقم التسجيل" = $1',
      [matricule]
    );

    if (!result.rows.length) {
      return res.status(404).json({ error: "Matricule invalide" });
    }

    const enseignant = result.rows[0];

    if (enseignant.password) {
      return res
        .status(400)
        .json({ error: "Vous êtes déjà inscrit, connectez-vous" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      'UPDATE "الاساتذة" SET password = $1 WHERE "رقم التسجيل" = $2',
      [hashedPassword, matricule]
    );

    res.json({
      message: "Inscription réussie ! Vous pouvez maintenant vous connecter",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// 2️⃣ Login (avec cookie HTTP-only)
const login = async (req, res) => {
  const { matricule, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT "رقم التسجيل", password FROM "الاساتذة" WHERE "رقم التسجيل" = $1',
      [matricule]
    );

    if (!result.rows.length)
      return res
        .status(404)
        .json({ error: "Matricule ou mot de passe incorrect" });

    const enseignant = result.rows[0];

    if (!enseignant.password)
      return res
        .status(400)
        .json({ error: "Vous devez d'abord vous inscrire" });

    const valid = await bcrypt.compare(password, enseignant.password);
    if (!valid)
      return res
        .status(401)
        .json({ error: "Matricule ou mot de passe incorrect" });

    // Créer le token
    const token = jwt.sign(
      { matricule: enseignant["رقم التسجيل"] },
      process.env.SECRET,
      { expiresIn: "1d" }
    );

    // Envoyer le token dans un cookie sécurisé
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // 🔸 mettre true en production (HTTPS)
      sameSite: "Lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 jour
    });

    res.json({ success: true, message: "Connexion réussie" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// 3️⃣ Déconnexion
const logout = (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Déconnexion réussie" });
};

const authMiddleware = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Utilisateur non autorisé (aucun token trouvé)",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET);
    req.user = decoded; // contient { matricule }
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Token invalide ou expiré",
    });
  }
};

module.exports = {
  login,
  signIn,
  logout,
  authMiddleware,
};
