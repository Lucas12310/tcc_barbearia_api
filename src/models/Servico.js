import mongoose from "mongoose";

const ServicoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
    trim: true,
  },
  preco: {
    type: Number,
    required: true,
    min: 0,
  },
  ativo: {
    type: Boolean,
    default: true
  }
}, { versionKey: false });

const Servico = mongoose.model('servicos', ServicoSchema);

export default Servico;