import { INotification, INotificationType } from "@/interfaces/notiifcation";
import ApiService from "./api.service";
import { IPaginationMeta } from "@/interfaces/general";

interface INotificationResponse {
  data: INotification[];
  meta: IPaginationMeta;
}

export const fetchNotifications = async ({
  type = "priority",
  page = 1,
  limit = 15,
}: {
  type: INotificationType;
  page?: number;
  limit?: number;
}): Promise<INotificationResponse | null> => {
  try {
    return ApiService.get(
      `/notifications?type=${type}&page=${page}&limit=${limit}`
    );
  } catch (error) {
    throw error;
  }
};

export const fetchUnreadNotificationsCount = async (): Promise<{
  count: number;
} | null> => {
  try {
    return ApiService.get("/notifications/unread-count");
  } catch (error) {
    console.error("Error fetching unread notifications count:", error);
    throw error;
  }
};

export const markNotificationAsRead = async (
  notificationId: string
) => {
  try {
    const endpoint = `/notifications/${notificationId}/mark-as-read`;
    await ApiService.patch(endpoint, {});
  } catch (error) {
    console.error("Error marking notification as read:", error);
    return false;
  }
};


export const savePushToken = async ({
  token,
  type = "expo",
}: {
  token: string;
  type?: string;
}): Promise<void> => {
  const payload = {
    token,
    type,
  };
  try {
    await ApiService.post("/notifications/save-push-token", payload);
  } catch (error) {
    throw error;
  }
};
