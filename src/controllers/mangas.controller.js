const mangaService = require("../services/mangas.service");

const getAllMangas = async (req, res) => {
  try {
    const manga = await mangaService.getAllMangas();
    return res.status(200).json(manga);
  } catch (error) {
    return res.status(500).json({ message: "Une erreur est survenue lors de la récupération des mangas.", error: error });
  }
}

const createManga = async (req, res) => {
  try {
    const manga = await mangaService.createManga(req.body);
    return res.status(201).json(manga);
  } catch (error) {
    return res.status(500).json({ message: "Une erreur est survenue lors de la création du manga.", error: error });
  }
}

module.exports = {
  getAllMangas,
  createManga
}
