
import request from "supertest";
import { expect, it, describe, beforeAll } from "@jest/globals";
import app from "../../app.js";
import mongoose from "mongoose";
import { faker } from "@faker-js/faker";


let token;
let refreshTokenReq;
let userIdValido;
let userEmailValido;

let bodyLogin = {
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

// Gerar nome completo do cliente
const nome = faker.person.fullName(); // ou faker.name.fullName()

// Gerar telefone celular brasileiro com DDD do cliente
const telefone = faker.string.numeric(11);

const bodyCadastroCliente = {
  nome: nome,
  telefone: telefone,
};

let idValidoServico = "";
let idValidoCliente = "";
let idValidoAgendamento = "";
let idValidoAgendamentoTeste = "";

let agendamentoGET = "";

let horarioInicioAgendamento = new Date();
let horarioInicioAgendamentoTeste = new Date(horarioInicioAgendamento);
horarioInicioAgendamentoTeste.setDate(
  horarioInicioAgendamentoTeste.getDate() + 1
);

// gerar duracao do agendamento
const duracaoAgendamento = faker.number.float({
  min: 10,
  max: 60,
  multipleOf: 0.5,
});

describe("Testes de Agendamentos", () => {
  it("deve cadastrar um serviço sucesso", async () => {
    const response = await request(app)
      .post("/servicos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastroServico);
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    idValidoServico = response.body.data._id;
  });

  it("deve cadastrar um cliente sucesso", async () => {
    const response = await request(app)
      .post("/clientes")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastroCliente);
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    idValidoCliente = response.body.data._id;
  });

  it("deve realizar um agendamento sucesso", async () => {
    const response = await request(app)
      .post("/agendamentos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: idValidoCliente,
        servico_ids: [idValidoServico],
        horario_inicio: horarioInicioAgendamento,
        duracao: duracaoAgendamento,
      });
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    idValidoAgendamento = response.body.data._id;
  });
  it("deve realizar outro agendamento sucesso", async () => {
    const response = await request(app)
      .post("/agendamentos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: idValidoCliente,
        servico_ids: [idValidoServico],
        horario_inicio: horarioInicioAgendamentoTeste,
        duracao: duracaoAgendamento,
      });
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    idValidoAgendamentoTeste = response.body.data._id;
  });

  it("deve retornar que gerou conflito de horario", async () => {
    const response = await request(app)
      .post("/agendamentos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: idValidoCliente,
        servico_ids: [idValidoServico],
        horario_inicio: horarioInicioAgendamento,
        duracao: duracaoAgendamento,
      });
    expect(response.body.code).toBe(409);
    expect(response.body.error).toBe(true);
    expect(response.body.message).toBe("Conflito de Horário!");
  });
  it("deve retornar que gerou conflito de horario", async () => {
    const response = await request(app)
      .put(`/agendamentos/${idValidoAgendamentoTeste}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: idValidoCliente,
        servico_ids: [idValidoServico],
        horario_inicio: horarioInicioAgendamento,
        duracao: duracaoAgendamento,
      });
    expect(response.body.code).toBe(409);
    expect(response.body.error).toBe(true);
    expect(response.body.message).toBe("Conflito de Horário!");
  });
  it("deve editar um agendamento sucesso", async () => {
    const response = await request(app)
      .put(`/agendamentos/${idValidoAgendamento}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        cliente_id: idValidoCliente,
        servico_ids: [idValidoServico],
        horario_inicio: horarioInicioAgendamento,
        duracao: duracaoAgendamento,
      });
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
  });

  it("deve listar todos os agendamentos sucesso", async () => {
    const response = await request(app)
      .get("/agendamentos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
    agendamentoGET = response.body.data.data[0];
  });
  it("deve listar um agendamento especifico sucesso", async () => {
    const response = await request(app)
      .get(
        `/agendamentos?id=${agendamentoGET._id}&cliente_id=${idValidoCliente}&status=${agendamentoGET.status}&horario_inicio=${agendamentoGET.horario_inicio}&horario_fim=${agendamentoGET.horario_fim}`
      )
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
  });
  it("deve gerar um erro ao tentar lista por id invalido", async () => {
    const response = await request(app)
      .get(`/agendamentos?id=${agendamentoGET._id}1`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(400);
  });

  it("deve excluir um agendamento sucesso", async () => {
    const response = await request(app)
      .delete(`/agendamentos/${idValidoAgendamento}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.status).toBe(204);
  });

  it("deve retornar erro ao tentar excluir um agendamento inexistente", async () => {
    const response = await request(app)
      .delete(`/agendamentos/${idValidoAgendamento}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.status).toBe(404);
  });
});
