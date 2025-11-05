export interface User {
  id: string;
  email: string;
  name: string;
  document_number: string;
  role: 'user' | 'admin';
  kyc_status: 'pending' | 'verified' | 'rejected';
  email_verified: boolean;
  created_at: string;
  updated_at: string;
}

export type UserRole = 'user' | 'admin';
export type KycStatus = 'pending' | 'verified' | 'rejected';

