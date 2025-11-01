const fs = require("fs");
const path = require("path");
const cloudinary = require("cloudinary").v2;
const pool = require("../config/db");
require("dotenv").config();

// ⚙️ Configuration Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

(async () => {
  try {
    console.log("🚀 Démarrage du test d’upload...");

    // 📂 Dossier contenant les attestations scannées
    const folderPath = path.resolve(
      "C:/Users/PCONLINE/Desktop/React project/attestationTravail/server/assets/attestations_scannées"
    );

    // 📄 Récupération des fichiers PDF
    const files = fs.readdirSync(folderPath).filter((f) => f.endsWith(".pdf"));

    if (files.length === 0) {
      console.log("⚠️ Aucun fichier PDF trouvé dans le dossier !");
      return;
    }

    // 🧪 Test sur un seul fichier (exemple)
    const file = files[0];
    const baseName = path.basename(file, ".pdf"); // ex: "Akil_Oussama"
    const filePath = path.join(folderPath, file);

    // Découper le nom du fichier en Nom + Prenom
    const [Nom, Prenom] = baseName.split("_");

    if (!Nom || !Prenom) {
      console.log(`⚠️ Le fichier ${file} ne respecte pas le format Nom_Prenom.pdf`);
      return;
    }

    console.log(`⬆️ Upload de ${file} pour ${Nom} ${Prenom} ...`);

    // ☁️ Upload sur Cloudinary
    const uploadResult = await cloudinary.uploader.upload(filePath, {
      folder: "attestations_scannées",
      resource_type: "raw",
      type: "upload",
      format: "pdf",
      use_filename: true,
      unique_filename: false,
    });

    const url = uploadResult.secure_url;
    console.log(`✅ Upload réussi : ${url}`);

    // 💾 Mise à jour de la base via Nom + Prenom
    const result = await pool.query(
      'UPDATE "الاساتذة" SET "attestation_url" = $1 WHERE "Nom" = $2 AND "Prenom" = $3',
      [url, Nom, Prenom]
    );

    if (result.rowCount === 0) {
      console.log(`⚠️ Aucun enseignant trouvé avec Nom=${Nom} et Prenom=${Prenom}`);
    } else {
      console.log(`✅ URL ajoutée pour ${Nom} ${Prenom}`);
    }

    console.log("🎉 Test terminé avec succès !");
    process.exit(0);
  } catch (error) {
    console.error("❌ Erreur pendant le test :", error);
    process.exit(1);
  }
})();
