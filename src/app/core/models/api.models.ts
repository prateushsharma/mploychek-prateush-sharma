export interface User {
  _id: string;
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'General User' | 'Admin';
  department: string;
  isActive: boolean;
  lastLogin: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  userId: string;
  password: string;
  role: 'General User' | 'Admin';
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

export interface RecordItem {
  _id: string;
  userId: string;
  title: string;
  category: string;
  status: 'pending' | 'verified' | 'rejected';
  details: string;
  verifiedAt: string | null;
  createdAt: string;
}

export interface RecordsResponse {
  records: RecordItem[];
  count: number;
  appliedDelay: number;
}

export interface UsersResponse {
  users: User[];
  count: number;
}
