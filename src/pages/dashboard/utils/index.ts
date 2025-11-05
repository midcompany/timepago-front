// Utils específicos do dashboard
export function formatBalance(balance: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(balance);
}

export function getRoleLabel(role: string): string {
  const roleLabels: Record<string, string> = {
    admin: 'Administrador',
    user: 'Usuário',
  };
  return roleLabels[role] || role;
}

