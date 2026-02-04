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

// Gerar nome completo
const nome = faker.person.fullName(); // ou faker.name.fullName()
// Gerar email
const email = faker.internet.email();

//gerar senha valida
const gerarSenha = () => {
  const letras = faker.string.alpha({ count: 3, casing: "lower" }); // 'abc'
  const numeros = faker.string.numeric(3); // '123'
  const primeiraLetraMaiuscula = faker.string.alpha({
    count: 1,
    casing: "upper",
  }); // 'A'
  const simbolo = "@";

  return `${primeiraLetraMaiuscula}dmin${numeros}${simbolo}${letras}`;
};

const senha = gerarSenha();

const bodyCadastro = {
  nome: nome,
  email: email,
  senha,
};
let idValido = "";
let usuarioGET = "";
let usuarioPUT = "";

describe("Testes de usuarios", () => {
  it("deve cadastrar um usuario sucesso", async () => {
    const response = await request(app)
      .post("/usuarios")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    idValido = response.body.data._id;
  });
  it("deve cadastrar outro usuario sucesso", async () => {
    const response = await request(app)
      .post("/usuarios")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Lucas Fernandes",
        email: "lucas@example.com",
        senha: senha,
      });
    expect(response.body.code).toBe(200);
    expect(response.body.error).toBe(false);
    expect(response.body.message).toBe("Requisição bem sucedida.");
    usuarioPUT = response.body.data;
  });
  it("deve dar erro ao cadastrar um usuario", async () => {
    const response = await request(app)
      .post("/usuarios")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(409);
  });
  it("deve editar um usuario sucesso", async () => {
    const response = await request(app)
      .put(`/usuarios/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(200);
  });
  it("deve listar todos os usuario sucesso", async () => {
    const response = await request(app)
      .get("/usuarios")
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
    usuarioGET = response.body.data.data[0];
  });
  it("deve listar um usuario especifico sucesso", async () => {
    const response = await request(app)
      .get(
        `/usuarios?id=${usuarioGET._id}&nome=${usuarioGET.nome}&email=${usuarioGET.email}&ativo=true&page=1&limit=10`
      )
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
  });
  it("deve gerar um erro ao tentar listar por id invalido", async () => {
    const response = await request(app)
      .get(`/usuarios?id=${usuarioGET._id}1`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(400);
  });
  it("deve listar todos os usuarios inativos", async () => {
    const response = await request(app)
      .get(`/usuarios?ativo=false`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.body.code).toBe(200);
  });
  it("deve retornar erro ao tentar alterar o usuario para as informações que ja existe no banco", async () => {
    const response = await request(app)
      .put(`/usuarios/${usuarioPUT._id}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(409);
  });
  it("deve excluir um usuario sucesso", async () => {
    const response = await request(app)
      .delete(`/usuarios/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.status).toBe(204);
  });
  it("deve retornar erro ao tentar excluir um usuario inexistente", async () => {
    const response = await request(app)
      .delete(`/usuarios/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
    expect(response.status).toBe(404);
  });
  it("deve retornar erro ao tentar alterar o usuario que nao existe", async () => {
    const response = await request(app)
      .put(`/usuarios/${idValido}`)
      .set("Content-Type", "application/json")
      .set("Authorization", `Bearer ${token}`)
      .send(bodyCadastro);
    expect(response.body.code).toBe(404);
  });
});
