import AuthService from "../../services/AuthService.js";
import AuthRepository from "../../repositories/AuthRepository.js";
import UsuarioRepository from "../../repositories/UsuarioRepository.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { sendEmail } from "../../utils/sendEmail.js";
import { generateResetCode } from "../../utils/generateResetCode.js";
import { ZodError } from "zod";

jest.mock("../../repositories/AuthRepository.js");
jest.mock("../../repositories/UsuarioRepository.js");
jest.mock("../../utils/sendEmail.js");
jest.mock("../../utils/generateResetCode.js");
jest.mock("jsonwebtoken");
jest.mock("bcrypt");

describe("AuthService", () => {
  const validId = "64d3f1a2b3c4d5e6f7a8b901"; // ID válido de 24 caracteres
  const userMock = {
    _id: validId,
    nome: "Lucas",
    email: "lucas@example.com",
    senha: "hashedSenha",
    ativo: true,
    refreshToken: "refreshTokenMock"
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("login", () => {
    it("deve lançar erro se email ou senha não forem fornecidos", async () => {
      await expect(AuthService.login({})).rejects.toThrow(ZodError);
    });

    it("deve realizar login com sucesso", async () => {
      AuthRepository.login.mockResolvedValue(userMock);
      jwt.sign.mockReturnValueOnce("accessTokenMock").mockReturnValueOnce("refreshTokenMock");
      AuthRepository.updateTokens.mockResolvedValue();

      const result = await AuthService.login({ email: userMock.email, senha: "senha123" });

      expect(result.accessToken).toBe("accessTokenMock");
      expect(result.refreshToken).toBe("refreshTokenMock");
      expect(result.usuario.senha).toBeUndefined();
      expect(AuthRepository.login).toHaveBeenCalledWith(userMock.email, "senha123");
      expect(AuthRepository.updateTokens).toHaveBeenCalledWith(userMock._id, "refreshTokenMock");
    });
  });

  describe("logout", () => {
    it("deve remover tokens do usuário", async () => {
      await AuthService.logout(validId);
      expect(AuthRepository.removeTokens).toHaveBeenCalledWith(validId);
    });

    it("deve lançar erro se userId não for informado", async () => {
      await expect(AuthService.logout()).rejects.toMatchObject({ code: 400, message: "ID do usuário é obrigatório." });
    });
  });

  describe("revokeToken", () => {
    it("deve remover token do usuário", async () => {
      await AuthService.revokeToken(validId);
      expect(AuthRepository.removeTokens).toHaveBeenCalledWith(validId);
    });

    it("deve lançar erro se userId não for informado", async () => {
      await expect(AuthService.revokeToken()).rejects.toMatchObject({ code: 400, message: "ID do usuário é obrigatório." });
    });
  });

  describe("refreshTokens", () => {
    it("deve gerar um novo access token", async () => {
      const refreshToken = "refreshTokenMock";
      jwt.verify.mockReturnValue({ _id: validId });
      UsuarioRepository.findById.mockResolvedValue({ ...userMock, refreshToken });
      jwt.sign.mockReturnValue("newAccessToken");

      const result = await AuthService.refreshTokens(refreshToken);

      expect(result.accessToken).toBe("newAccessToken");
      expect(UsuarioRepository.findById).toHaveBeenCalledWith(validId);
    });

    it("deve lançar erro se refresh token for inválido", async () => {
      const refreshToken = "invalidToken";
      jwt.verify.mockReturnValue({ _id: validId });
      UsuarioRepository.findById.mockResolvedValue({ ...userMock, refreshToken: "otherToken" });

      await expect(AuthService.refreshTokens(refreshToken)).rejects.toMatchObject({
        code: 401,
        message: "Refresh token inválido."
      });
    });
  });

  describe("forgotPassword", () => {
    it("deve gerar código de recuperação e enviar email", async () => {
      UsuarioRepository.findByEmail.mockResolvedValue(userMock);
      generateResetCode.mockReturnValue("123456");
      AuthRepository.createResetCode.mockResolvedValue();
      sendEmail.mockResolvedValue();

      await AuthService.forgotPassword(userMock.email);

      expect(AuthRepository.createResetCode).toHaveBeenCalled();
      expect(sendEmail).toHaveBeenCalled();
    });

    it("deve lançar erro se email não existir", async () => {
      UsuarioRepository.findByEmail.mockResolvedValue(null);
      await expect(AuthService.forgotPassword("naoexiste@example.com")).rejects.toMatchObject({
        code: 404,
        message: "Email não encontrado."
      });
    });
  });

  describe("resetPassword", () => {
    it("deve redefinir senha com sucesso", async () => {
      AuthRepository.findValidResetCode.mockResolvedValue({ _id: "resetCodeId" });
      UsuarioRepository.findByEmail.mockResolvedValue(userMock);
      bcrypt.hash.mockResolvedValue("hashedNewPassword");
      UsuarioRepository.updateUserPassword.mockResolvedValue({ ...userMock, senha: "hashedNewPassword" });
      AuthRepository.markCodeAsUsed.mockResolvedValue();

      const result = await AuthService.resetPassword(userMock.email, "123456", "novaSenha");

      expect(result.senha).toBe("hashedNewPassword");
      expect(AuthRepository.markCodeAsUsed).toHaveBeenCalledWith("resetCodeId");
    });

    it("deve lançar erro se código inválido ou expirado", async () => {
      AuthRepository.findValidResetCode.mockResolvedValue(null);
      await expect(AuthService.resetPassword(userMock.email, "123456", "novaSenha")).rejects.toMatchObject({
        code: 400,
        message: "Código inválido ou expirado."
      });
    });

    it("deve lançar erro se email não for encontrado", async () => {
      AuthRepository.findValidResetCode.mockResolvedValue({ _id: "resetCodeId" });
      UsuarioRepository.findByEmail.mockResolvedValue(null);

      await expect(AuthService.resetPassword("naoexiste@example.com", "123456", "novaSenha")).rejects.toMatchObject({
        code: 404,
        message: "Email não encontrado."
      });
    });
  });
});
