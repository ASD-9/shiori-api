const pool = require("../config/database.config");

const getAllMangas = async () => {
  const query = "SELECT * FROM mangas";
  const [rows] = await pool.execute(query);
  return rows;
}

const createManga = async (mangaData) => {
  const query = "INSERT INTO mangas (title) VALUES (?)";
  const [result] = await pool.execute(query, [mangaData.title]);
  return { id: result.insertId, ...mangaData };
}

module.exports = {
  getAllMangas,
  createManga
}
