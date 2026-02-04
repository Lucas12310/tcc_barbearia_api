import UsuarioService from "../../services/UsuarioService.js";
import UsuarioRepository from "../../repositories/UsuarioRepository.js";
import bcrypt from "bcrypt";

jest.mock("../../repositories/UsuarioRepository.js");
jest.mock("bcrypt");

describe("UsuarioService", () => {
  const id = "507f1f77bcf86cd799439011"; // ID válido 24 caracteres
  const baseData = { nome: "Lucas", email: "lucas@email.com", senha: "123456" };
  const mockResponse = { _id: id, nome: "Lucas", email: "lucas@email.com" };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("listar", () => {
    it("deve listar usuários com sucesso", async () => {
      const filtro = { ativo: true };
      const mockRepoResponse = { data: [], totalCount: 0 };
      UsuarioRepository.listar.mockResolvedValue(mockRepoResponse);

      const result = await UsuarioService.listar(filtro, 1, 10);

      expect(result).toEqual(mockRepoResponse);
      expect(UsuarioRepository.listar).toHaveBeenCalledWith({ ativo: true }, 1, 10);
    });
  });

  describe("inserir", () => {
    it("deve inserir um usuário com sucesso", async () => {
      UsuarioRepository.findByEmail.mockResolvedValue(null);
      bcrypt.hash.mockResolvedValue("hashedPassword");
      UsuarioRepository.inserir.mockResolvedValue(mockResponse);

      const result = await UsuarioService.inserir(baseData);

      expect(result).toEqual(mockResponse);
      expect(UsuarioRepository.inserir).toHaveBeenCalledWith(expect.objectContaining({
        nome: baseData.nome,
        email: baseData.email,
        senha: "hashedPassword",
      }));
    });

    it("deve lançar erro se email já existir", async () => {
      UsuarioRepository.findByEmail.mockResolvedValue({ _id: id });

      await expect(UsuarioService.inserir(baseData)).rejects.toEqual({
        code: 409,
        message: "Usuário já cadastrado com este email",
      });
    });
  });

  describe("atualizar", () => {
    it("deve atualizar usuário com sucesso", async () => {
      UsuarioRepository.listar.mockResolvedValue({ data: [mockResponse], totalCount: 1 });
      UsuarioRepository.findByEmail.mockResolvedValue(null);
      UsuarioRepository.atualizar.mockResolvedValue(mockResponse);

      const result = await UsuarioService.atualizar(id, baseData);

      expect(result).toEqual(mockResponse);
      expect(UsuarioRepository.atualizar).toHaveBeenCalledWith(id, baseData);
    });

    it("deve lançar erro se usuário não encontrado", async () => {
      UsuarioRepository.listar.mockResolvedValue({ data: [], totalCount: 0 });

      await expect(UsuarioService.atualizar(id, baseData)).rejects.toEqual({
        code: 404,
        message: "Usuário não encontrado",
      });
    });

  });

  describe("excluir", () => {
    it("deve excluir usuário com sucesso", async () => {
      UsuarioRepository.excluir.mockResolvedValue(mockResponse);

      const result = await UsuarioService.excluir(id);

      expect(result).toEqual(mockResponse);
      expect(UsuarioRepository.excluir).toHaveBeenCalledWith(id);
    });

    it("deve lançar erro se usuário não encontrado", async () => {
      UsuarioRepository.excluir.mockResolvedValue(null);

      await expect(UsuarioService.excluir(id)).rejects.toEqual({
        error: true,
        message: "Usuário não encontrado!",
        code: 404,
      });
    });
  });
});
