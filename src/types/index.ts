// Varity data types — auto-generated

export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  clientId: string;
  amount: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}
