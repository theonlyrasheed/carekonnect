
export interface IHmoPayload {
    provider: string,
    policyNumber: string,
    hmoNo: string,
    planName: string,
    phoneNumber: string
    dateOfBirth: string
}

export interface IHmoProvider {
    id: string;
    name: string;
    avatarUrl: string | null;
    email: string;
    phone: string;
    address: string;
    registrationNumber: string;
    status: "active" | "inactive"; // Adjust if there are other possible values
    organizationId: string | null;
    createdByUserId: string | null;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
    deletedAt: string | null;
    organization: any | null; // Replace `any` with a more specific type if known
    createdByUser: any | null; // Replace `any` with a more specific type if known
}
  