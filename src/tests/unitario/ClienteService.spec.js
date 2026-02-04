import ClienteService from "../../services/ClienteService.js";
import ClienteRepository from "../../repositories/ClienteRepository.js";

jest.mock("../../repositories/ClienteRepository.js");

describe("ClienteService", () => {
  const baseData = { nome: "Lucas Fernandes", telefone: "999999999" };
  const id = "507f1f77bcf86cd799439011"; // ID válido 24 caracteres
  const mockResponse = { _id: id, ...baseData };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("listar", () => {
    it("deve listar clientes com sucesso", async () => {
      const filtro = { ativo: true };
      const mockRepoResponse = { data: [], totalCount: 0 };

      ClienteRepository.listar.mockResolvedValue(mockRepoResponse);

      const result = await ClienteService.listar(filtro, 1, 10);

      expect(result).toEqual(mockRepoResponse);
      expect(ClienteRepository.listar).toHaveBeenCalledWith({ ativo: true }, 1, 10);
    });
  });

  describe("inserir", () => {
    it("deve inserir um cliente com sucesso", async () => {
      jest.spyOn(ClienteService, "listar").mockResolvedValue({ data: [], totalCount: 0 });
      ClienteRepository.inserir.mockResolvedValue(mockResponse);

      const result = await ClienteService.inserir(baseData);

      expect(result).toEqual(mockResponse);
      expect(ClienteRepository.inserir).toHaveBeenCalledWith(baseData);
    });

    it("deve lançar erro se cliente já existe", async () => {
      jest.spyOn(ClienteService, "listar").mockResolvedValue({ data: [mockResponse], totalCount: 1 });

      await expect(ClienteService.inserir(baseData)).rejects.toEqual({
        error: true,
        message: "Cliente já cadastrado!",
        code: 409,
      });
    });
  });

  describe("atualizar", () => {

    it("deve lançar erro se cliente não encontrado", async () => {
      jest.spyOn(ClienteService, "listar").mockResolvedValueOnce({ data: [], totalCount: 0 });

      await expect(ClienteService.atualizar(id, baseData)).rejects.toEqual({
        error: true,
        message: "Cliente não encontrado!",
        code: 404,
      });
    });

  });

  describe("excluir", () => {
    it("deve excluir cliente com sucesso", async () => {
      ClienteRepository.excluir.mockResolvedValue(mockResponse);

      const result = await ClienteService.excluir(id);

      expect(result).toEqual(mockResponse);
      expect(ClienteRepository.excluir).toHaveBeenCalledWith(id);
    });

    it("deve lançar erro se cliente não encontrado", async () => {
      ClienteRepository.excluir.mockResolvedValue(null);

      await expect(ClienteService.excluir(id)).rejects.toEqual({
        error: true,
        message: "Cliente não encontrado!",
        code: 404,
      });
    });
  });
});
