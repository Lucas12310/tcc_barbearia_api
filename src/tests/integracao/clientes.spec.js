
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

// Gerar nome completo
const nome = faker.person.fullName(); // ou faker.name.fullName()

// Gerar telefone celular brasileiro com DDD
const telefone = faker.string.numeric(11);

const bodyCadastro = {
  nome: nome,
  telefone: telefone,
};
let idValido = "";
let clienteGET = "";
let clientePUT = "";
describe("Testes de clientes", () => {
  it("deve cadastrar um cliente sucesso", async () => {
    const response = await request(app)
      .post("/clientes")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    idValido = response.body.data._id;
  });
  it("deve cadastrar outro cliente sucesso", async () => {
    const response = await request(app)
      .post("/clientes")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({ nome: "Lucas Fernandes", telefone: "69999999999" });
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    clientePUT = response.body.data;
  });
  it("deve dar erro ao cadastrar um cliente", async () => {
    const response = await request(app)
      .post("/clientes")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(409);
  });
  it("deve editar um cliente sucesso", async () => {
    const response = await request(app)
      .put(`/clientes/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(200);
  });
  it("deve listar todos os clientes sucesso", async () => {
    const response = await request(app)
      .get("/clientes")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`);
    expect(response.body.code).toBe(200);
    clienteGET = response.body.data.data[0];
  });
  it("deve listar um cliente especifico sucesso", async () => {
    const response = await request(app)
      .get(
        `/clientes?id=${clienteGET._id}&nome=${clienteGET.nome}&telefone=${clienteGET.telefone}&ativo=true&page=1&limit=10`
      )
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
  });
  it("deve gerar um erro ao tentar lista por id invalido", async () => {
    const response = await request(app)
      .get(`/clientes?id=${clienteGET._id}1`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(400);
  });
  it("deve listar todos os clientes inativos", async () => {
    const response = await request(app)
      .get(`/clientes?ativo=false`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
  });
  it("deve retornar erro ao tentar alterar o cliente para as informações que ja existe no banco", async () => {
    const response = await request(app)
      .put(`/clientes/${clientePUT._id}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(409);
  });
  it("deve excluir um cliente sucesso", async () => {
    const response = await request(app)
      .delete(`/clientes/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.status).toBe(204);
  });
  it("deve retornar erro ao tentar excluir um cliente inexistente", async () => {
    const response = await request(app)
      .delete(`/clientes/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.status).toBe(404);
  });
  it("deve retornar erro ao tentar alterar o cliente que nao existe", async () => {
    const response = await request(app)
      .put(`/clientes/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(404);
  });
});
