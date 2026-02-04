import { z } from 'zod';

class UsuarioSchema {
  static objectIdRegex = /^[a-fA-F0-9]{24}$/;

  static objectIdSchema = z.string().refine((value) => this.objectIdRegex.test(value), {
    message: 'ID inválido. O ID deve ter 24 caracteres hexadecimais.',
  });

  static UsuarioSchema = z.object({
    id: UsuarioSchema.objectIdSchema,
    nome: z.string({ message: 'Nome deve ser uma string' })
      .min(1, 'Nome é obrigatório')
      .max(50, 'Nome deve ter no máximo 50 caracteres'),
    email: z.string({ message: 'Email deve ser uma string' })
      .min(1, 'Email é obrigatório')
      .email('Formato de e-mail inválido')
      .max(100, 'Email deve ter no máximo 100 caracteres'),
    senha: z.string({ message: 'Senha deve ser uma string' })
      .min(6, 'Senha deve ter no mínimo 6 caracteres')
      .max(100, 'Senha deve ter no máximo 100 caracteres'),
    ativo: z.boolean({ message: 'O campo ativo deve ser verdadeiro ou falso' })
  });

  static UsuarioCreateSchema = UsuarioSchema.UsuarioSchema.omit({ id: true, ativo: true });
  static UsuarioUpdateSchema = UsuarioSchema.UsuarioSchema.omit({ id: true }).partial();
  static UsuarioListSchema = UsuarioSchema.UsuarioSchema.partial();
}

export default UsuarioSchema;
