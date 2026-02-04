import ServicoSchema from "../../schemas/ServicoSchema.js";
import ServicoRepository from "../../repositories/ServicoRepository.js";
import ServicoService from "../../services/ServicoService.js";

jest.mock("../../repositories/ServicoRepository.js");

describe("ServicoService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("listar", () => {
    it("deve listar serviços com sucesso", async () => {
      const filtro = { ativo: "true", preco: "50" };
      const mockResponse = { data: [], totalCount: 0 };

      ServicoSchema.ServicoListSchema.parse = jest.fn().mockReturnValue({ ativo: true, preco: 50 });
      ServicoRepository.listar.mockResolvedValue(mockResponse);

      const result = await ServicoService.listar(filtro, 1, 10);

      expect(result).toEqual(mockResponse);
      expect(ServicoRepository.listar).toHaveBeenCalledWith({ ativo: true, preco: 50 }, 1, 10);
    });
  });

  describe("listarIds", () => {
    it("deve retornar os serviços pelos ids", async () => {
      const ids = ["abc123", "def456"];
      const mockResponse = [
        { _id: "abc123", nome: "Corte", preco: 50 },
        { _id: "def456", nome: "Barba", preco: 30 },
      ];

      ServicoRepository.listarIds.mockResolvedValue(mockResponse);

      const result = await ServicoService.listarIds(ids);

      expect(result).toEqual(mockResponse);
      expect(ServicoRepository.listarIds).toHaveBeenCalledWith(ids);
    });
  });

  describe("inserir", () => {
    const baseData = { nome: "Corte Degradê", preco: 40 };

    it("deve inserir um serviço com sucesso", async () => {
      ServicoSchema.ServicoCreateSchema.parse = jest.fn().mockReturnValue(baseData);

      // spy no próprio Service
      jest.spyOn(ServicoService, "listar").mockResolvedValue({ totalCount: 0 });

      const mockResponse = { _id: "abc123", ...baseData };
      ServicoRepository.inserir.mockResolvedValue(mockResponse);

      const result = await ServicoService.inserir(baseData);

      expect(result).toEqual(mockResponse);
      expect(ServicoRepository.inserir).toHaveBeenCalledWith(baseData);
    });

    it("deve lançar erro se serviço já existe", async () => {
      ServicoSchema.ServicoCreateSchema.parse = jest.fn().mockReturnValue(baseData);
      jest.spyOn(ServicoService, "listar").mockResolvedValue({ totalCount: 1 });

      await expect(ServicoService.inserir(baseData)).rejects.toEqual({
        error: true,
        message: "Serviço já cadastrado!",
        code: 409,
      });
    });
  });

  describe("atualizar", () => {
    const id = "abc123";
    const baseData = { nome: "Corte Degradê", preco: 40 };

    it("deve lançar erro se serviço não encontrado", async () => {
      ServicoSchema.objectIdSchema.parse = jest.fn().mockReturnValue(id);
      ServicoSchema.ServicoUpdateSchema.parse = jest.fn().mockReturnValue(baseData);

      jest.spyOn(ServicoService, "listar").mockResolvedValueOnce({ data: [], totalCount: 0 });

      await expect(ServicoService.atualizar(id, baseData)).rejects.toEqual({
        error: true,
        message: "Serviço não encontrado!",
        code: 404,
      });
    });

  });

  describe("excluir", () => {
    const id = "abc123";

    it("deve excluir serviço com sucesso", async () => {
      ServicoSchema.objectIdSchema.parse = jest.fn().mockReturnValue(id);
      const mockResponse = { _id: id };
      ServicoRepository.excluir.mockResolvedValue(mockResponse);

      const result = await ServicoService.excluir(id);

      expect(result).toEqual(mockResponse);
      expect(ServicoRepository.excluir).toHaveBeenCalledWith(id);
    });

    it("deve lançar erro se serviço não encontrado", async () => {
      ServicoSchema.objectIdSchema.parse = jest.fn().mockReturnValue(id);
      ServicoRepository.excluir.mockResolvedValue(null);

      await expect(ServicoService.excluir(id)).rejects.toEqual({
        error: true,
        message: "Serviço não encontrado!",
        code: 404,
      });
    });
  });
});
