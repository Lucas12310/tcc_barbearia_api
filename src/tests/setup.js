import dotenv from "dotenv";
dotenv.config();

import Agendamento from "../models/Agendamento.js"
import Cliente from "../models/Cliente.js"
import PasswordResetCode from "../models/PasswordResetCode.js"
import Servico from "../models/Servico.js"
import Usuario from "../models/Usuario.js"

import { conectarBanco } from "../config/dbConnect.js";

import bcrypt from "bcrypt";

async function ResetDB() {
  await conectarBanco();
  await Agendamento.deleteMany({});
  await Cliente.deleteMany({});
  await PasswordResetCode.deleteMany({});
  await Usuario.deleteMany({});
  await Servico.deleteMany({});

  const salt = Number(process.env.SALT_LENGTH);

  const SenhaHash = await bcrypt.hash(process.env.USER_PASSWORD, salt);

  const userPadrao = {
    nome: process.env.USER_NAME,
    email: process.env.USER_EMAIL,
    senha: SenhaHash,
  }

  await Usuario.create(userPadrao);

  console.log("Seed finalizado com sucesso!");
  process.exit();

}

ResetDB();
