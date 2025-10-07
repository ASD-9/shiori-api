const multer = require('multer');
const upload = require('../services/multer.config');

const handleImageUpload = (req, res, next) => {
  const uploadArray = upload.array('images');

  uploadArray(req, res, (err) => {
    if (err) {
      let errorMessage = "Erreur serveur lors de l'upload.";

      if (err instanceof multer.MulterError) {
        errorMessage = err.code === "LIMIT_FILE_SIZE"
          ? "Le fichier dépasse la taille maximale autorisée (5Mo)."
          : "Erreur lors de l'upload.";
      }

      return res.status(err instanceof multer.MulterError ? 400 : 500).json({ error: errorMessage });
    }

    delete req.body.type;
    next();
  })
}

module.exports = handleImageUpload;
