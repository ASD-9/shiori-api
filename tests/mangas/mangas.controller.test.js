const mangasController = require("../../src/controllers/mangas.controller");
const mangasService = require("../../src/services/mangas.service");

jest.mock("../../src/services/mangas.service"); // Mock the mangasService

// Mock mangas data
const mockManga = {
  id: 1,
  title: "Naruto"
};

const mockManga2 = {
  id: 2,
  title: "One Piece"
};

describe("Test Mangas Controller", () => {
  let res;

  // Set up res before each test
  beforeEach(() => {
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  // Clear mocks after each test
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("getAllMangas", () => {
    it("should return a list of mangas with status 200", async () => {
      const mockMangas = [mockManga, mockManga2];
      mangasService.getAllMangas.mockResolvedValue(mockMangas);

      await mangasController.getAllMangas({}, res);

      expect(mangasService.getAllMangas).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(mockMangas);
    });

    it("should return an error with status 500", async () => {
      const mockError = new Error("Database error");
      mangasService.getAllMangas.mockRejectedValue(mockError);

      await mangasController.getAllMangas({}, res);

      expect(mangasService.getAllMangas).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: "Une erreur est survenue lors de la récupération des mangas.", error: mockError });
    });
  });

  describe("createManga", () => {
    it("should return the new manga with status 201", async () => {
      const mockReq = { body: { title: "Naruto" } };
      mangasService.createManga.mockResolvedValue(mockManga);

      await mangasController.createManga(mockReq, res);

      expect(mangasService.createManga).toHaveBeenCalledWith(mockReq.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(mockManga);
    });

    it("should return an error with status 500", async () => {
      const mockReq = { body: { title: "Naruto" } };
      const mockError = new Error("Database error");
      mangasService.createManga.mockRejectedValue(mockError); 

       await mangasController.createManga(mockReq, res);

      expect(mangasService.createManga).toHaveBeenCalledWith(mockReq.body);
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: "Une erreur est survenue lors de la création du manga.", error: mockError });
    });
  });
});
