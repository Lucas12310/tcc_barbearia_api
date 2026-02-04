import { z } from 'zod';

class ClienteSchema {
    static objectIdRegex = /^[a-fA-F0-9]{24}$/;
    static objectIdSchema = z.string().refine((value) => this.objectIdRegex.test(value), {
      message: 'ID inválido. O ID deve ter 24 caracteres hexadecimais.',
    });
    static ClienteSchema = z.object({
        id: ClienteSchema.objectIdSchema,
        nome: z.string({message:'Nome deve ser string'}).min(1,"Nome é obrigatório!").max(50, "Nome do cliente deve ter no máximo 50 caracteres"),
        telefone: z.string({message:'Telefone deve ser string'}).min(1,"Telefone é obrigatório!").max(11, "Telefone inválido"),
        observacoes: z.string().max(200, "Descrição deve ter no máximo 200 caracteres").optional(),
        ativo: z.boolean({ message: 'O campo ativo deve ser verdadeiro ou falso' })
    });
    static ClienteCreateSchema = ClienteSchema.ClienteSchema.omit({ id: true, ativo:true });
    static ClienteUpdateSchema = ClienteSchema.ClienteSchema.omit({ id: true }).partial();
    static ClienteListSchema = ClienteSchema.ClienteSchema.partial();
}

export default ClienteSchema;
