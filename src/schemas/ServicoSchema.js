import { z } from 'zod';

class ServicoSchema {
    static objectIdRegex = /^[a-fA-F0-9]{24}$/;
    static objectIdSchema = z.string().refine((value) => this.objectIdRegex.test(value), {
      message: 'ID inválido. O ID deve ter 24 caracteres hexadecimais.',
    });
    static ServicoSchema = z.object({
        id: ServicoSchema.objectIdSchema,
        nome: z.string({
        required_error: "O nome do serviço é obrigatório",
        invalid_type_error: "O nome deve ser uma string"
      }).min(1, "O nome do serviço não pode estar vazio").trim(),
        preco: z.number({
          required_error: "O preço do serviço é obrigatório",
          invalid_type_error: "O preço deve ser um número"
        }).nonnegative("O preço não pode ser negativo"),
        ativo: z.boolean({ message: 'O campo ativo deve ser verdadeiro ou falso' })
    });
    static ServicoCreateSchema = ServicoSchema.ServicoSchema.omit({ id: true , ativo:true });
    static ServicoUpdateSchema = ServicoSchema.ServicoSchema.omit({ id: true }).partial();
    static ServicoListSchema = ServicoSchema.ServicoSchema.partial();
}

export default ServicoSchema;
