const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    req.body.type = req.baseUrl.split("/")[1];
    const { type } = req.body;
    const uploadPath = path.join(process.cwd(), 'public/images', type);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    let fileName = Date.now();
    if (req.body.type == "mangas") {
      fileName = req.body.title.replace(/\s+/g, '-').toLowerCase();
    }
    const fileExtension = path.extname(file.originalname);
    cb(null, `${fileName}${fileExtension}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Type de fichier non supporté. Seuls les fichiers JPEG et PNG sont autorisés.'));
  }
};

const limits = {
  fileSize: 1024 * 1024 * 5 // 5MB
};

const upload = multer({ storage, fileFilter, limits });

module.exports = upload;
