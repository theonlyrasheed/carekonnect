import { IUser } from "@/interfaces/user-account";
import { formatCurrency } from "./currency";

interface HasLocation {
  location?: {
    lat?: number;
    long?: number;
  };
}

export function getDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) {
  const R = 6371; // Radius of the Earth in kilometers
  const toRad = (deg: number) => deg * (Math.PI / 180);

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return formatCurrency(
    parseFloat((Math.floor(R * c) / 1000).toFixed(2)),
    "",
    true
  );
}

export const calculateDistance = <T extends HasLocation>(
  user: IUser,
  item: T
): number => {

  const defaultUserLat = 12000;
  const defaultUserLong = -2000;
  const defaultItemLat = 15000;
  const defaultItemLong = -12000;

  return Number(
    getDistance(
      user?.location?.lat ?? defaultUserLat,
      user?.location?.long ?? defaultUserLong,
      item?.location?.lat ?? defaultItemLat,
      item?.location?.long ?? defaultItemLong
    ) ?? 0
  );
};