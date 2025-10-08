const { Router } = require("express");
const router = Router();

const mangasController = require("../controllers/mangas.controller");
const handleImageUpload = require("../middlewares/upload");

router.get("/", mangasController.getAllMangas);

router.post("/", handleImageUpload, mangasController.createManga);

module.exports = router;
