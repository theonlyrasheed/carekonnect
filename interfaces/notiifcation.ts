import { IUser } from "./user-account";

export interface INotification {
  id?: string;
  user?: IUser;
  title: string;
  body: string;
  type?: INotificationType;
  data?: INotificationData;
  isRead?: boolean;
  readAt?: string | null;
  createdAt: string;
}

interface INotificationData {
  action?: string;
  action_url?: string;
  actionId?: string;
  [key: string]: any;
}

export type INotificationType = "general" | "priority" | "promotion";
