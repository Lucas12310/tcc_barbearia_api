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

// gerar um nome aleatorio
function corteAleatorio() {
  return cortes[Math.floor(Math.random() * cortes.length)];
}

// gerar preço aleatório
const preco = faker.number.float({ min: 10, max: 100, multipleOf: 0.5 });
const bodyCadastro = {
  nome: corteAleatorio(),
  preco: preco,
};
let idValido = "";
let servicoGET = "";
let servicoPUT = "";

describe("Testes de serviços", () => {
  it("deve cadastrar um serviço sucesso", async () => {
    const response = await request(app)
      .post("/servicos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    idValido = response.body.data._id;
  });
  it("deve cadastrar outro serviço sucesso", async () => {
    const response = await request(app)
      .post("/servicos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({ nome: "Buzz Cut", preco: 10 });
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    servicoPUT = response.body.data;
  });
  it("deve dar erro ao cadastrar um serviço", async () => {
    const response = await request(app)
      .post("/servicos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(409);
  });
  it("deve editar um serviço sucesso", async () => {
    const response = await request(app)
      .put(`/servicos/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(200);
  });
  it("deve listar todos os serviços sucesso", async () => {
    const response = await request(app)
      .get("/servicos")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
    servicoGET = response.body.data.data[0];
  });
  it("deve listar um serviço especifico sucesso", async () => {
    const response = await request(app)
      .get(
        `/servicos?id=${servicoGET._id}&nome=${servicoGET.nome}&telefone=${servicoGET.preco}&page=1&limit=10`
      )
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
  });
  it("deve gerar um erro ao tentar lista por id invalido", async () => {
    const response = await request(app)
      .get(`/servicos?id=${servicoGET._id}1`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(400);
  });
  it("deve retornar erro ao tentar alterar o serviço para as informações que ja existe no banco", async () => {
    const response = await request(app)
      .put(`/servicos/${servicoPUT._id}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(409);
  });
  it("deve excluir um serviço sucesso", async () => {
    const response = await request(app)
      .delete(`/servicos/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.status).toBe(204);
  });
  it("deve retornar erro ao tentar excluir um serviço inexistente", async () => {
    const response = await request(app)
      .delete(`/servicos/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.status).toBe(404);
  });
  it("deve retornar erro ao tentar alterar o serviço que nao existe", async () => {
    const response = await request(app)
      .put(`/servicos/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(404);
  });
});
