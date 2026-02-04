import RelatorioService from "../../services/RelatorioService.js";
import RelatorioRepository from "../../repositories/RelatorioRepository.js";

jest.mock("../../repositories/RelatorioRepository.js");

describe("RelatorioService", () => {
  const filtro = { data_inicio: "2025-10-01", data_fim: "2025-10-15" };
  const mockResponse = { data: [{ total: 5, nome_servico: "Corte" }], totalCount: 1 };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("listar", () => {
    it("deve listar relatórios com sucesso", async () => {
      RelatorioRepository.listar.mockResolvedValue(mockResponse);

      const result = await RelatorioService.listar(filtro);

      expect(result).toEqual(mockResponse);

      // Atualizando para refletir o filtro validado pelo Zod
      const filtroValidado = {
        data_inicio: new Date(filtro.data_inicio),
        data_fim: new Date(filtro.data_fim)
      };

      expect(RelatorioRepository.listar).toHaveBeenCalledWith(filtroValidado);
    });

    it("deve lançar erro se filtro for inválido", async () => {
      const filtroInvalido = { data_inicio: "data errada" };

      await expect(RelatorioService.listar(filtroInvalido)).rejects.toThrow();
    });
  });
});
