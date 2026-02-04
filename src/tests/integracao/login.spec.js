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


describe("testes de login", () => {

    it("Deve revogar o acesso do usuario excluindo o token", async () => {
      const response = await request(app)
        .post("/revoke-token")
        .send({userId:userIdValido})
        .set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Requisição bem sucedida.");
    });

    it("Deve realizar login com sucesso", async () => {
      const response = await request(app)
        .post("/login")
        .send(bodyLogin);
      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("accessToken");
      expect(response.body.data).toHaveProperty("refreshToken");
      token = response.body.data.accessToken;
    refreshTokenReq = response.body.data.refreshToken;
    }, 15000);

    it("Deve retornar erro ao tentar logar com email inválido", async () => {
      const response = await request(app)
        .post("/login")
        .send({
          email: "asdasdad",
          senha: "Admin123@abc",
        });
      expect(response.body).toHaveProperty("code", 400);
      expect(response.body).toHaveProperty("message");
      expect(response.body.message).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            path: "email",
            message: "Email invalido",
          }),
        ])
      );
    });

    it("Deve retornar erro ao tentar logar com senha inválida", async () => {
      const response = await request(app)
        .post("/login")
        .send({
          email: "admin@gmail.com",
          senha: "senha",
        });
      expect(response.body.message).toEqual("Email ou senha inválidos.");
    }, 15000);

    it("Deve retornar erro ao tentar logar com campos vazios", async () => {
      const response = await request(app)
        .post("/login")
        .send({});
      expect(response.body).toHaveProperty("code", 400);
      expect(response.body).toHaveProperty("message");
      expect(response.body.message).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            path: "email",
            message: "Required",
          }),
          expect.objectContaining({
            path: "senha",
            message: "Required",
          }),
        ])
      );
    });

    it("Deve gerar o novo token de acesso", async () => {
      const response = await request(app)
        .post("/refresh-token")
        .send({refreshToken:refreshTokenReq})
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Requisição bem sucedida.");
    });

    it("Deve realizar logout com sucesso", async () => {
      const response = await request(app)
        .post("/logout")
        .send({ userId: userIdValido })
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.data.message).toBe("Logout realizado com sucesso.");
    });

    it("Deve retornar erro ao tentar realizar logout sem userId", async () => {
      const response = await request(app)
        .post("/logout")
        .send({})
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(400);
      expect(response.body.message).toBe("ID do usuário é obrigatório.");
    });

    it("Deve retornar erro ao tentar realizar logout com userId inválido", async () => {
      const response = await request(app)
        .post("/logout")
        .send({ userId: "uajsiuugudaudguagd" })
        .set("Authorization", `Bearer ${token}`);

      expect(response.body).toHaveProperty("code", 400);
      expect(response.body).toHaveProperty("message");
      expect(response.body.message).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            path: "userId",
            message: "O campo 'id' deve ser um ID válido (HEXADECIMAL COM 24 CARACTERES).",
          }),
        ])
      );
    });
    
    it("Deve retornar erro ao tentar realizar logout com userId inválido", async () => {
      const response = await request(app)
        .post("/logout")
        .send({ userId: "" })
        .set("Authorization", `Bearer ${token}`);

      expect(response.body).toHaveProperty("code", 400);
      expect(response.body).toHaveProperty("message");
      expect(response.body.message).toBe("ID do usuário é obrigatório.");
    });

    it("Deve gerar erro ao tentar passar um refresh token inválido", async () => {
      const response = await request(app)
        .post("/refresh-token")
        .send({refreshToken:refreshTokenReq})
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Refresh token inválido.");
    });
    it("Deve gerar erro se não enviar um refresh token", async () => {
          const response = await request(app)
            .post("/refresh-token")
            .send({})
            .set("Authorization", `Bearer ${token}`);
          expect(response.body.code).toBe(400);
          expect(response.body.message[0].message).toBe("O campo 'refreshToken' é obrigatório.");
        });
    it("Deve revogar o acesso do usuario excluindo o token", async () => {
      const response = await request(app)
        .post("/revoke-token")
        .send({userId:userIdValido})
        .set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Usuário já está sem refresh token.");
    });
    it("Deve retornar erro ao tentar retirar os tokens sem passar o ID do usuario", async () => {
      const response = await request(app)
        .post("/revoke-token")
        .send({userId:""})
        .set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(400);
      expect(response.body.message).toBe("ID do usuário é obrigatório.");
    });
    it("Deve solicitar a redefinição de senha", async () => {
      const response = await request(app)
        .post("/forgot-password")
        .send({email:userEmailValido})
        .set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Requisição bem sucedida.");
    });

    it("Deve retornar erro ao tentar solicitar senha", async () => {
      const response = await request(app)
        .post("/forgot-password")
        .send({email:""})
        .set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Email não encontrado.");
    });

    it("Deve retornar erro ao tentar redefinir a senha", async () => {
      const response = await request(app)
        .post("/reset-password")
        .send({email:userEmailValido,code:'',senha:"Admin123@abc"})
        .set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(400);
      expect(response.body.message).toBe("Código inválido ou expirado.");
    });
});

