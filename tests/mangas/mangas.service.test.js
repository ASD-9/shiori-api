const pool = require("../../src/config/database.config");
const mangasService = require("../../src/services/mangas.service");

jest.mock("../../src/config/database.config"); // Mock the database

// Mock mangas data
const mockManga = {
  id: 1,
  title: "Naruto"
};

const mockManga2 = {
  id: 2,
  title: "One Piece"
};

describe("Test Mangas Service", () => {
  // Clear mocks after each test
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("getAllMangas", () => {
    it("should return an array of all mangas", async () => {
      const mockMangas = [mockManga, mockManga2];
      pool.execute.mockResolvedValue([mockMangas]);

      const mangas = await mangasService.getAllMangas();
      const query = "SELECT * FROM mangas";

      expect(pool.execute).toHaveBeenCalledWith(query);
      expect(mangas).toEqual(mockMangas);
    });
  });

  describe("createManga", () => {
    it("should create a manga and return the created manga", async () => {
      const mangaData = {
        title: "Naruto"
      };
      const mockResult = { insertId: 1 };
      pool.execute.mockResolvedValue([mockResult]);

      const manga = await mangasService.createManga(mangaData);
      const query = "INSERT INTO mangas (title) VALUES (?)";

      expect(pool.execute).toHaveBeenCalledWith(query, [mangaData.title]);
      expect(manga).toEqual(mockManga);
    });
  });
});
