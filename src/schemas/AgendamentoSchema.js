import { z } from 'zod';

class AgendamentoSchema {
  static objectIdRegex = /^[a-fA-F0-9]{24}$/;

  static objectIdSchema = z.string().refine((value) => this.objectIdRegex.test(value), {
    message: 'ID inválido. O ID deve ter 24 caracteres hexadecimais.',
  });

  static AgendamentoSchema = z.object({
    id: AgendamentoSchema.objectIdSchema,
    cliente_id: AgendamentoSchema.objectIdSchema,
    servico_ids: z
      .array(AgendamentoSchema.objectIdSchema)
      .min(1, 'É necessário informar pelo menos um serviço'),
    horario_inicio: z.coerce.date({
      required_error: 'Horário de início é obrigatório',
      invalid_type_error: 'Horário de início deve ser uma data válida',
    }),
    horario_fim: z.coerce.date({
      required_error: 'Horário de fim é obrigatório',
      invalid_type_error: 'Horário de fim deve ser uma data válida',
    }),
    status: z.enum(['agendado', 'atendido', 'desmarcado'], {
      required_error: 'Status é obrigatório',
      invalid_type_error: 'Status deve ser "agendado", "atendido" ou "desmarcado',
    }),
    duracao: z.number({
        required_error: 'Duração é obrigatória',
        invalid_type_error: 'Duração deve ser um número',
      })
      .positive('A duração deve ser um número positivo'),
  });

  static AgendamentoCreateSchema = AgendamentoSchema.AgendamentoSchema.omit({ id: true, status: true, horario_fim:true });
  static AgendamentoUpdateSchema = AgendamentoSchema.AgendamentoSchema.omit({ id: true, horario_fim:true }).partial();
  static AgendamentoListSchema = AgendamentoSchema.AgendamentoSchema.partial();
}

export default AgendamentoSchema;
