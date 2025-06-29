export interface IEmergencyContact {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  relationship: string;
  meta: any | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
