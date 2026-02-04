import mongoose from 'mongoose';

const ServicoSnapshotSchema = new mongoose.Schema({
  servico_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'servicos',
    required: true
  },
  nome: {
    type: String,
    required: true
  },
  preco: {
    type: Number,
    required: true
  }
}, { _id: false }); 

const AgendamentoSchema = new mongoose.Schema({
  cliente_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'clientes',
    required: true
  },
  servicos: [ServicoSnapshotSchema], // 👈 usa o schema sem _id
  horario_inicio: {
    type: Date,
    required: true
  },
  horario_fim: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['agendado', 'atendido', 'desmarcado'],
    default: 'agendado'
  }
}, { versionKey: false });

const Agendamento = mongoose.model('agendamentos', AgendamentoSchema);

export default Agendamento;
