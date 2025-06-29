export interface ITabData {
  id: string;
  title: string;
  date: string;
  lab: string;
  status: string;
}

export enum TABS {
  PENDING = "Pending",
  DELIVERED = "Delivered",
  CANCELLED = "Cancelled",
}
