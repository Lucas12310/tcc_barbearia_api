import mongoose from "mongoose";

const UsuarioSchema = new mongoose.Schema(
  {
    nome: { 
        type: String, 
        required: true,
    },
    email: {
      type: String,
      lowercase: true,
      unique: true,
      required: true,
    },
    senha: {
      type: String,
      required: true
    },
    ativo: { 
        type: Boolean, 
        required: true, 
        default: true 
    },
    refreshToken: { 
        type: String, 
        required: false 
    },
    accessToken: { 
        type: String, 
        required: false 
    },
  },
  { versionKey: false }
);

const Usuario = mongoose.model("usuarios", UsuarioSchema);

export default Usuario;
