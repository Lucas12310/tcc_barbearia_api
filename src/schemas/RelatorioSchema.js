import { z } from 'zod';

class RelatorioSchema {
    static RelatorioSchema = z.object({
        data_inicio: z.coerce.date({
        required_error: 'Horário de início é obrigatório',
        invalid_type_error: 'Horário de início deve ser uma data válida',
      }),
      data_fim: z.coerce.date({
        required_error: 'Horário de fim é obrigatório',
        invalid_type_error: 'Horário de fim deve ser uma data válida',
      }),
    });
    static RelatorioListSchema = RelatorioSchema.RelatorioSchema;
}

export default RelatorioSchema;
