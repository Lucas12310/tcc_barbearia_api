import request from "supertest";
import { expect, it, describe, beforeAll } from "@jest/globals";
import app from "../../app.js";
import mongoose from "mongoose";
import { faker } from "@faker-js/faker";

let token;
let refreshTokenReq;
let userIdValido;
let userEmailValido;

let bodyLogin ={
    email:"lucas12310@hotmail.com", 
    senha:"Lucas123@abc"
}

beforeAll(async () => {
  const response = await request(app)
      .post("/login")
      .send(bodyLogin);
      token = response.body.data.accessToken;
      refreshTokenReq = response.body.data.refreshToken;
      userIdValido = response.body.data.usuario._id
      userEmailValido = response.body.data.usuario.email
});

afterAll(async () => {
  await mongoose.connection.close();
});

let idValidoServico = [];
let idValidoCliente = [];
let idValidoAgendamento = [];
let idValidoAgendamentoTeste = [];
let IdAgendamentos6 = "";
let agendamentoGET = "";

let horarioInicioAgendamento = new Date();
let horarioInicioAgendamentoTeste = new Date(horarioInicioAgendamento);
horarioInicioAgendamentoTeste.setDate(
  horarioInicioAgendamentoTeste.getDate() + 1
);

let dataInicioRelatorio = horarioInicioAgendamento.toISOString().split("T")[0];
let dataFimRelatorio = horarioInicioAgendamento.toISOString().split("T")[0];

async function CadastrarServico() {
  // Gerar nome de cortes de cabelo
  const cortes = [
    "Degradê na zero",
    "Corte americano",
    "Social",
    "Navalhado",
    "Moicano",
    "Taper fade",
    "Flat top",
    "Undercut",
    "Corte à máquina",
    "Slick back",
    "Pompadour",
  ];
  // gerar um nome aleatorio para o serviço
  function corteAleatorio() {
    return cortes[Math.floor(Math.random() * cortes.length)];
  }
  // gerar preço aleatório do serviço
  const preco = faker.number.float({ min: 10, max: 100, multipleOf: 0.5 });
  const bodyCadastroServico = {
    nome: corteAleatorio(),
    preco: preco,
  };

  const response = await request(app)
    .post("/servicos")
    .set("Content-Type", "application/json")
    .set("Authorization", `Bearer ${token}`)
    .send(bodyCadastroServico);

  return response.body.data._id;
}

async function CadastrarCliente() {
  // Gerar nome completo do cliente
  const nome = faker.person.fullName(); // ou faker.name.fullName()

  // Gerar telefone celular brasileiro com DDD do cliente
  const telefone = faker.string.numeric(11);
  const bodyCadastroCliente = {
    nome: nome,
    telefone: telefone,
  };
  const response = await request(app)
    .post("/clientes")
    .set("Content-Type", "application/json")
    .set("Authorization", `Bearer ${token}`)
    .send(bodyCadastroCliente);
  return response.body.data._id;
}

function gerar5DiasSeguidos() {
  const dias = [];
  const hoje = new Date();
  for (let i = 0; i < 6; i++) {
    const dia = new Date(hoje);
    dia.setDate(hoje.getDate() + i);
    dias.push(dia);
  }
  return dias;
}

let diasGerados = gerar5DiasSeguidos();
let idsAgendamentos = [];
const duracaoAgendamento = faker.number.int({ min: 10, max: 60 }); // duração inteira

async function CadastrarAgendamentos() {
  await gerar5DiasSeguidos();
  for (let i = 0; i < 5; i++) {
    const response = await request(app)
      .post("/agendamentos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: idValidoCliente[i],
        servico_ids: [idValidoServico[i]],
        horario_inicio: diasGerados[i],
        duracao: duracaoAgendamento,
      });

    idsAgendamentos.push(response.body.data._id);
  }

  return idsAgendamentos;
}

async function AlterarAgendamentos(IdServicos, IdClientes, IdAgendamentos) {
  for (let i = 0; i < 5; i++) {
    const response = await request(app)
      .put(`/agendamentos/${IdAgendamentos[i]}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: IdClientes[i],
        servico_ids: [IdServicos[i]],
        horario_inicio: diasGerados[i],
        duracao: duracaoAgendamento,
        status: "atendido",
      });
  }
}
describe("Teste de Relatorios", () => {
  it("deve cadastrar 5 serviço sucesso", async () => {
    for (let i = 0; i <= 5; i++) {
      idValidoServico[i] = await CadastrarServico();
    }
  });

  it("deve cadastrar 5 cliente sucesso", async () => {
    for (let i = 0; i <= 5; i++) {
      idValidoCliente[i] = await CadastrarCliente();
    }
  });

  it("deve realizar 5 agendamento sucesso", async () => {
    idValidoAgendamento = await CadastrarAgendamentos();
  });

  it("deve alterar o status do agendamento para atendido", async () => {
    await AlterarAgendamentos(
      idValidoServico,
      idValidoCliente,
      idValidoAgendamento
    );
  });
  it("deve fazer um agendamento", async () => {
    const response = await request(app)
      .post(`/agendamentos`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: idValidoCliente[0],
        servico_ids: [idValidoServico[0]],
        horario_inicio: diasGerados[5],
        duracao: duracaoAgendamento,
      });
    IdAgendamentos6 = response.body.data._id;
  });
  it("alterar o agendamento", async () => {
    const response = await request(app)
      .put(`/agendamentos/${IdAgendamentos6}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: idValidoCliente[0],
        servico_ids: [idValidoServico[0]],
        horario_inicio: diasGerados[5],
        duracao: duracaoAgendamento,
        status: "atendido",
      });
  });

  it("deve gerar um relatório", async () => {
    const dataFormatadaInicio = diasGerados[0].toISOString().split("T")[0];
    const dataFormatadaFim = diasGerados[5].toISOString().split("T")[0];
    const dataFormatada = dataFormatadaFim + "T23:59:59.999Z";

    const response = await request(app)
      .get(
        `/relatorios?data_inicio=${dataFormatadaInicio}&data_fim=${dataFormatada}`
      )
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
  });
  it("deve gerar um relatório", async () => {
    const response = await request(app)
      .get(
        `/relatorios?data_inicio=${diasGerados[0]}&data_fim=${diasGerados[4]}`
      )
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
  });
  it("deve retornar erro ao tentar gerar um relatorio sem passar os parametros obrigatorios", async () => {
    const response = await request(app)
      .get(`/relatorios`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(400);
    expect(response.body.error).toBe(true);
  });
});
