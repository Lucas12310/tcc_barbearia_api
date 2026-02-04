import Agendamento from "../models/Agendamento.js";

class RelatorioRepository {
  static async listar(data) {
    const dataInicio = data.data_inicio;

    // Ajusta dataFim para pegar todo o dia
    const dataFormatada = data.data_fim.toISOString().split("T")[0];
    const dataFim = dataFormatada + "T23:59:59.999Z";

    // Busca agendamentos atendidos dentro do período
    const agendamentos = await Agendamento.find({
      horario_inicio: {
        $gte: new Date(dataInicio),
        $lte: new Date(dataFim)
      },
      status: 'atendido'
    }).populate('cliente_id'); // populamos apenas cliente_id, não servicos

    const clientesUnicos = new Set();
    const servicoFrequencia = {};
    const clienteFrequencia = {};
    let faturamentoTotal = 0;

    for (const agendamento of agendamentos) {
      const cliente = agendamento.cliente_id;
      const servicos = agendamento.servicos; // ✅ agora usamos o snapshot

      // Pacientes únicos
      clientesUnicos.add(cliente._id.toString());

      // Faturamento e contagem de serviços
      for (const servico of servicos) {
        faturamentoTotal += servico.preco;

        if (!servicoFrequencia[servico.nome]) {
          servicoFrequencia[servico.nome] = 1;
        } else {
          servicoFrequencia[servico.nome]++;
        }
      }

      // Frequência de clientes
      const clienteId = cliente._id.toString();
      if (!clienteFrequencia[clienteId]) {
        clienteFrequencia[clienteId] = {
          nome: cliente.nome,
          count: 1
        };
      } else {
        clienteFrequencia[clienteId].count++;
      }
    }

    // Top 5 serviços mais utilizados
    const servicosMaisUsados = Object.entries(servicoFrequencia)
      .map(([nome, count]) => ({ nome, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Quantidade de cada serviço
    const quantidadeServicos = Object.entries(servicoFrequencia)
      .map(([nome, count]) => ({ nome, count }))
      .sort((a, b) => b.count - a.count);

    // Top 5 clientes
    const topClientes = Object.entries(clienteFrequencia)
      .map(([id, info]) => ({
        clienteId: id,
        nome: info.nome,
        count: info.count
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      quantidadeClientes: clientesUnicos.size,
      faturamentoTotal,
      servicosMaisUsados,
      quantidadeServicos,
      topClientes
    };
  }
}

export default RelatorioRepository;
