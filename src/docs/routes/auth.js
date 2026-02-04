const authRoutes = {
  "/login": {
    post: {
      tags: ["Autenticação"],
      summary: "Realiza o login do usuário",
      description: `
      #### Caso de Uso
      - Permitir que usuários ou sistemas externos se autentiquem no sistema, garantindo acesso às funcionalidades internas.

      ### Função de Negócio
      - Permitir que os usuários (ou sistemas externos) entrem no sistema e obtenham acesso às funcionalidades internas.

      ### Regras de Negócio Envolvidas
      - **Verificação de Credenciais:** Validar login/senha ou outro método de autenticação.
      - **Bloqueio de Usuários:** Impedir o acesso de usuários inativos ou sem autorização específica.
      - **Gestão de Tokens:** Gerar e armazenar tokens de acesso e refresh de forma segura, permitindo revogação futura.

      ### Resultado Esperado
      - Retorno dos tokens de acesso e refresh.
      - Dados básicos do usuário, como nome, status (ativo/inativo) e outras informações relevantes ao contexto de negócio.`,
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/LoginRequest"
            }
          }
        }
      },
      responses: {
        200: {
          description: "Login realizado com sucesso",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LoginResponse"
              }
            }
          }
        },
        400: {
          description: 'Requisição com sintaxe incorreta',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: 'Requisição com sintaxe incorreta',
                  data: []
                }
              }
            }
          }
        },
        401: {
          description: 'Requisição mal formatada',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 401,
                  message: ['Email ou senha inválidos.']
                }
              }
            }
          }
        },
        404: {
          description: 'Recurso não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 404,
                  message: 'Recurso não encontrado',
                  data: []
                }
              }
            }
          }
        },
        500: {
          description: 'Erro interno do servidor',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 500,
                  message: 'Erro interno do servidor',
                  data: []
                }
              }
            }
          }
        },
      }
    }
  },

  "/logout": {
    post: {
      tags: ["Autenticação"],
      summary: "Realiza o logout do usuário",
      description: `
      #### Caso de Uso
      - Permitir que usuários ou sistemas externos realizem a saida do sistema, revogando o acesso.

      ### Função de Negócio
      - Permitir que usuários ou sistemas externos realizem a saida do sistema, revogando os tokens de acesso.

      ### Resultado Esperado
      - Tokens eliminados.
      - retorno da mensagem de sucesso na operação`,
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/LogoutRequest"
            }
          }
        }
      },
      responses: {
        200: {
          description: "Logout realizado com sucesso",
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: false,
                  code: 200,
                  message: 'Requisição bem sucedida.',
                  data:{message:'Logout realizado com sucesso.'}
                }
              }
            }
          }
        },
        404: {
          description: 'Usuário não encontrado.',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 404,
                  message: ['Usuário não encontrado.']
                }
              }
            }
          }
        },
        400: {
          description: 'Requisição com sintaxe incorreta',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: 'Requisição com sintaxe incorreta',
                  data: []
                }
              }
            }
          }
        },
        404: {
          description: 'Recurso não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 404,
                  message: 'Recurso não encontrado',
                  data: []
                }
              }
            }
          }
        },
        500: {
          description: 'Erro interno do servidor',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 500,
                  message: 'Erro interno do servidor',
                  data: []
                }
              }
            }
          }
        },
      }
    }
  },

  "/refresh-token": {
    post: {
      tags: ["Autenticação"],
      summary: "Gera um novo accessToken",
      description: `
      #### Caso de Uso
      - Permitir que o sistema receba o token refresh e verifique se esta valido para retornar o novo token de acesso.

      ### Função de Negócio
      - Permitir que o sistema receba o token refresh e verifique se esta valido para retornar o novo token de acesso.

      ### Regras de Negócio Envolvidas
      - **Verificação refresh-token** verificar se o refresh token ainda esta valido e se estiver retornar o novo token de acesso.
      - **logout se o token:** Impedir o acesso de usuários inativos ou sem autorização específica.
      - **Gestão de Tokens:** Gerar e armazenar tokens de acesso e refresh de forma segura, permitindo revogação futura.

      ### Resultado Esperado
      - Retorno do token valido para uso do cliente.
      `,
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/RefreshTokenRequest"
            }
          }
        }
      },
      responses: {
        200: {
          description: "Requisição bem sucedida.",
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: false,
                  code: 200,
                  message: 'Requisição bem sucedida.',
                  data:{accessToken:'eyJhbGciOi...'}
                }
              }
            }
          }
        },
        400: {
          description: 'Requisição com sintaxe incorreta',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: 'Requisição com sintaxe incorreta',
                  data: []
                }
              }
            }
          }
        },
        401: {
          description: 'Requisição com sintaxe incorreta',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 401,
                  message: 'Refresh token inválido',
                  data: []
                }
              }
            }
          }
        },
        404: {
          description: 'Recurso não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 404,
                  message: 'Recurso não encontrado',
                  data: []
                }
              }
            }
          }
        },
        500: {
          description: 'Erro interno do servidor',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 500,
                  message: 'Erro interno do servidor',
                  data: []
                }
              }
            }
          }
        },
      }
    }
  },

  "/revoke-token": {
    post: {
      tags: ["Autenticação"],
      summary: "Revoga o token do usuário",
      description: `
      #### Caso de Uso
      - Permitir que o sistema receba o id do usuario e retire o acesso imediato do sistema.

      ### Função de Negócio
      - Permitir que o sistema receba o id do usuario e retire o acesso imediato do sistema eliminando o seu token valido.

      ### Regras de Negócio Envolvidas
      - **Verificação da existencia do usuario** verificar se o usuario existe e se existir eliminar seus tokens.

      ### Resultado Esperado
      - Usuario não possuirá mais acesso ao sistema.
      `,
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/RevokeTokenRequest"
            }
          }
        }
      },
      responses: {
        200: {
          description: "Token revogado com sucesso",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/RevokeTokenResponse"
              }
            }
          }
        },
        400: {
          description: 'Requisição com sintaxe incorreta',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: 'Requisição com sintaxe incorreta',
                  data: []
                }
              }
            }
          }
        },
        404: {
          description: 'Recurso não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 404,
                  message: 'Recurso não encontrado',
                  data: []
                }
              }
            }
          }
        },
        500: {
          description: 'Erro interno do servidor',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 500,
                  message: 'Erro interno do servidor',
                  data: []
                }
              }
            }
          }
        },
      }
    }
  },

  "/forgot-password": {
    post: {
      tags: ["Autenticação"],
      summary: "Solicita redefinição de senha",
      description:  `
      #### Caso de Uso
      - Permitir que o sistema receba os dados para recuperação de senha.

      ### Função de Negócio
      - Permitir que o sistema receba os dados para recuperação de senha e faça as verificações para realizar o cadastro da nova senha.

      ### Regras de Negócio Envolvidas
      - **Verificação dos dados enviados** verificar se os dados enviados, como codigo de acesso se é o mesmo enviado pela API e se 
      a nova senha corresponde com o criterios exigidos.

      ### Resultado Esperado
      - Atualização da nova senha do usuario, permitindo que ele autentique com a nova senha.
      `,
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/ForgotPasswordRequest"
            }
          }
        }
      },
      responses: {
        200: {
          description: "Logout realizado com sucesso",
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: false,
                  code: 200,
                  message: 'Requisição bem sucedida.',
                  data:{message:'Logout realizado com sucesso.'}
                }
              }
            }
          }
        },
        404: {
          description: 'Usuário não encontrado.',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 404,
                  message: ['Usuário não encontrado.']
                }
              }
            }
          }
        },
        400: {
          description: 'Requisição com sintaxe incorreta',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: 'Requisição com sintaxe incorreta',
                  data: []
                }
              }
            }
          }
        },
        404: {
          description: 'Recurso não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 404,
                  message: 'Recurso não encontrado',
                  data: []
                }
              }
            }
          }
        },
        500: {
          description: 'Erro interno do servidor',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 500,
                  message: 'Erro interno do servidor',
                  data: []
                }
              }
            }
          }
        },
      }
    }
  },

  "/reset-password": {
    post: {
      tags: ["Autenticação"],
      summary: "Redefine a senha do usuário",
      description: `
      #### Caso de Uso
      - Permitir que o sistema receba os dados para recuperação de senha.

      ### Função de Negócio
      - Permitir que o sistema receba os dados para recuperação de senha e faça as verificações para realizar o cadastro da nova senha.

      ### Regras de Negócio Envolvidas
      - **Verificação dos dados enviados** verificar se os dados enviados, como codigo de acesso se é o mesmo enviado pela API e se 
      a nova senha corresponde com o criterios exigidos.

      ### Resultado Esperado
      - Atualização da nova senha do usuario, permitindo que ele autentique com a nova senha.
      `,
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/ResetPasswordRequest"
            }
          }
        }
      },
      responses: {
        200: {
          description: "Senha atualizada com sucesso",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/ResetPasswordResponse"
              }
            }
          }
        },
        400: {
          description: 'Requisição com sintaxe incorreta',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 400,
                  message: 'Requisição com sintaxe incorreta',
                  data: []
                }
              }
            }
          }
        },
        404: {
          description: 'Recurso não encontrado',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 404,
                  message: 'Recurso não encontrado',
                  data: []
                }
              }
            }
          }
        },
        500: {
          description: 'Erro interno do servidor',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                example: {
                  error: true,
                  code: 500,
                  message: 'Erro interno do servidor',
                  data: []
                }
              }
            }
          }
        },
      }
    }
  }
}
export default authRoutes;