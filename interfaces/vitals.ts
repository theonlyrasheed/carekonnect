export interface IVital {
    id: string;
    heartRate: number;
    bloodPressure: string;
    temperature: string;
    oxygenSaturation: string;
    respiratoryRate: string;
    weight: string;
    weightUnit: string;
    height: string;
    heightUnit: string;
    notes: string;
    meta: Record<string, any>;
    createdAt: string;
    updatedAt: string;
  }
  