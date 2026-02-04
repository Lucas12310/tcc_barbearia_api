import mongoose from "mongoose";

const ClienteSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },
  telefone: {
    type: String,
    required: true,
    validate: {
      validator: function (v) {
        return /^\d{10,11}$/.test(v); // Aceita DDD + número, total de 10 ou 11 dígitos
      },
    }
  },
  observacoes: {
    type: String,
    required: false,
    default: ""
  },
  ativo: {
    type: Boolean,
    default: true
  }
}, { versionKey: false });

const Cliente = mongoose.model("clientes", ClienteSchema);

export default Cliente;
