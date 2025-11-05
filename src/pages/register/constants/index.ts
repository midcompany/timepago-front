// Constantes específicas da página de registro
export const REGISTER_FORM_FIELDS = {
  EMAIL: 'email',
  NAME: 'name',
  DOCUMENT: 'document_number',
  PASSWORD: 'password',
  CONFIRM_PASSWORD: 'confirmPassword',
} as const;

export const PASSWORD_RULES = {
  MIN_LENGTH: 6,
  MUST_MATCH: true,
} as const;

export const REGISTER_MESSAGES = {
  SUCCESS: 'Registro realizado com sucesso',
  ERROR: 'Erro ao fazer registro',
  PASSWORD_MISMATCH: 'As senhas não coincidem',
  PASSWORD_TOO_SHORT: 'A senha deve ter no mínimo 6 caracteres',
} as const;

