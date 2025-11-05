// Ilustrações locais customizadas para o design system
export const illustrations = {
  // Auth
  authentication: '/illustrations/authentication.svg',
  signUp: '/illustrations/sign-up.svg',
  
  // Dashboard
  dashboard: '/illustrations/dashboard.svg',
  
  // Admin
  admin: '/illustrations/admin.svg',
  
  // General
  welcome: '/illustrations/welcome.svg',
} as const;

export type IllustrationKey = keyof typeof illustrations;

