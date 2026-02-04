// Mocks
jest.mock("../../schemas/AgendamentoSchema.js", () => ({
  __esModule: true,
  default: {
    AgendamentoCreateSchema: { parse: jest.fn() },
    AgendamentoUpdateSchema: { parse: jest.fn() },
    AgendamentoListSchema: { parse: jest.fn() },
    objectIdSchema: { parse: jest.fn() },
  },
}));

jest.mock("../../services/ServicoService.js");
jest.mock("../../repositories/AgendamentoRepository.js");

import AgendamentoSchema from "../../schemas/AgendamentoSchema.js";
import ServicoService from "../../services/ServicoService.js";
import AgendamentoRepository from "../../repositories/AgendamentoRepository.js";

let AgendamentoService;
beforeAll(() => {
  jest.isolateModules(() => {
    AgendamentoService = require("../../services/AgendamentoService.js").default;
  });
});

describe("AgendamentoService", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("listar", () => {
    it("deve listar agendamentos com sucesso", async () => {
      const filtro = { status: "agendado" };
      const mockResponse = { data: [], totalCount: 0 };
      AgendamentoSchema.AgendamentoListSchema.parse.mockReturnValue(filtro);
      AgendamentoRepository.listar.mockResolvedValue(mockResponse);

      const result = await AgendamentoService.listar(filtro, 1, 10);

      expect(result).toEqual(mockResponse);
      expect(AgendamentoRepository.listar).toHaveBeenCalledWith(filtro, 1, 10);
    });
  });

  describe("atualizar", () => {
    const baseData = {
      horario_inicio: new Date(),
      duracao: 30,
      status: "agendado",
    };
    const id = "abc123";

    it("deve atualizar o agendamento com sucesso", async () => {
      AgendamentoSchema.objectIdSchema.parse.mockReturnValue(id);
      AgendamentoSchema.AgendamentoUpdateSchema.parse.mockReturnValue(baseData);
      AgendamentoRepository.detectarConflito.mockResolvedValue(false);

      const mockResponse = { _id: id, ...baseData };
      AgendamentoRepository.atualizar.mockResolvedValue(mockResponse);

      const result = await AgendamentoService.atualizar(id, baseData);

      expect(result).toEqual(mockResponse);
      expect(AgendamentoRepository.atualizar).toHaveBeenCalled();
    });

    it("deve lançar erro se houver conflito de horário", async () => {
      AgendamentoSchema.objectIdSchema.parse.mockReturnValue(id);
      AgendamentoSchema.AgendamentoUpdateSchema.parse.mockReturnValue(baseData);
      AgendamentoRepository.detectarConflito.mockResolvedValue(true);

      await expect(AgendamentoService.atualizar(id, baseData)).rejects.toEqual({
        error: true,
        message: "Conflito de Horário!",
        code: 409,
      });
    });
  });

  describe("excluir", () => {
    const id = "abc123";

    it("deve excluir agendamento com sucesso", async () => {
      AgendamentoSchema.objectIdSchema.parse.mockReturnValue(id);
      const mockResponse = { _id: id };
      AgendamentoRepository.excluir.mockResolvedValue(mockResponse);

      const result = await AgendamentoService.excluir(id);

      expect(result).toEqual(mockResponse);
      expect(AgendamentoRepository.excluir).toHaveBeenCalledWith(id);
    });

    it("deve lançar erro se agendamento não for encontrado", async () => {
      AgendamentoSchema.objectIdSchema.parse.mockReturnValue(id);
      AgendamentoRepository.excluir.mockResolvedValue(null);

      await expect(AgendamentoService.excluir(id)).rejects.toEqual({
        error: true,
        message: "Agendamento não encontrado!",
        code: 404,
      });
    });
  });
});
