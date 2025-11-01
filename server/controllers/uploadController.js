// server/controllers/attestationController.js
const pool = require("../config/db");

// 📄 Récupérer l’attestation d’un enseignant
const getAttestation = async (req, res) => {
  try {
    // On récupère le matricule depuis le token JWT (middleware authMiddleware)
    const matricule = req.user.matricule;

    // 🔍 Rechercher l’enseignant correspondant dans la base
    const result = await pool.query(
      'SELECT "attestation_url", "Nom", "Prenom" FROM "الاساتذة" WHERE "رقم التسجيل" = $1',
      [matricule]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Aucun enseignant trouvé avec ce matricule.",
      });
    }

    const enseignant = result.rows[0];

    // Vérifier si l’enseignant a une attestation associée
    if (!enseignant.attestation_url) {
      return res.status(404).json({
        success: false,
        message: "Aucune attestation enregistrée pour cet enseignant.",
      });
    }

    // ✅ Retourner les infos
    res.json({
      success: true,
      message: "Attestation trouvée avec succès",
      enseignant: {
        nom: enseignant.Nom,
        prenom: enseignant.Prenom,
        url: enseignant.attestation_url,
      },
    });
  } catch (error) {
    console.error("❌ Erreur lors de la récupération :", error);
    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la récupération de l’attestation.",
      details: error.message,
    });
  }
};

module.exports = { getAttestation };
