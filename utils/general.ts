import { DateTime, DateTimeFormatOptions } from "luxon";
import { Dimensions } from "react-native";

export const truncatedString = (str: string, length: number) => {
  if (str.length > length) {
    return str?.slice(0, length) + "...";
  }
  return str;
};

export const maxItemsToShowFromArray = (
  arr: any[],
  maxItems: number,
  startIndex = 0,
) => {
  return arr?.slice?.(startIndex, maxItems + startIndex) || [];
};

export const getInitials = (firstName: string, lastName: string) => {
  // Remove special characters and get only alphanumeric characters
  const cleanFirstName = firstName.replace(/[^a-zA-Z0-9]/g, "");
  const cleanLastName = lastName.replace(/[^a-zA-Z0-9]/g, "");

  const initials = [cleanFirstName, cleanLastName]
    ?.map((n) => n[0]?.toUpperCase() || "")
    .join("");
  return initials?.slice(0, 2);
};

export const generateAvatarBackgroundColor = (name: string) => {
  const colors = [
    "#FF5733",
    "#33C1FF",
    "#FFC300",
    "#8E44AD",
    "#28B463",
    "#F39C12",
    "#3498DB",
  ];
  const charSum = name
    ?.split("")
    .reduce((sum, char) => sum + char?.charCodeAt(0), 0);
  return colors[charSum % colors.length];
};

// Transform phone number to +234 format
export const transformPhoneNumber = (
  phone: string | undefined,
): string | undefined => {
  if (!phone) return undefined;

  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, "");

  // If the number starts with '0', replace '0' with '+234'
  if (digitsOnly.startsWith("0")) {
    return `+234${digitsOnly.slice(1)}`;
  }

  // If the number starts with '234', prepend '+'
  if (digitsOnly.startsWith("234")) {
    return `+${digitsOnly}`;
  }

  // If the number already starts with '+234', return as is
  if (digitsOnly.startsWith("+234")) {
    return digitsOnly;
  }

  // If none of the above, assume it's already in the correct format
  return `+234${digitsOnly}`;
};

export const formatDate = (date: string, format?: string): string => {
  const formattedDate = DateTime.fromISO(date)
    .toUTC()
    .toFormat(format || "LLL dd yyyy");
  return formattedDate;
};

export const formatDateTime = (
  date: string,
  format?: DateTimeFormatOptions,
): string => {
  return DateTime.fromISO(date)
    .toUTC()
    .toLocaleString(format || DateTime.DATETIME_MED);
};

export const convertArrayToStrings = (arr: string[]): string => {
  return arr.join(", ");
};

export const extractValuesByKey = <T extends Record<string, any>>(
  arr: T[],
  key: keyof T,
): string[] => {
  if (!arr) return [];
  return arr.map((item) => String(item[key]));
};

export const extractAndJoinValuesByKey = <T extends Record<string, any>>(
  arr: T[],
  key: keyof T,
  separator: string = ", ",
): string => {
  if (!arr) return "";
  const extractedValues = arr.map((item) => String(item[key]));
  return extractedValues.join(separator);
};

export const getSplitIndex = (
  str: string,
  index: number,
  separator: string = " ",
) => {
  return str.split?.(separator)?.[index];
};

export const getDateAsLuxon = (date: string | DateTime) => {
  const isLuxonDateTime = typeof date !== "string";
  return DateTime.fromISO(isLuxonDateTime ? (date as any)?.toJSON?.() : date, {
    zone: "utc",
  });
};

export const formatISODate = (date: string, format: string) => {
  return DateTime.fromISO(date).toFormat(format);
};

export const extractServerErrorMessage = (error: any): string => {
  let errorMessage = "";
  if (error?.data) {
    if (Array.isArray(error?.data)) {
      errorMessage = error?.data[0]?.message;
    } else if (typeof error?.data === "object" && error?.data?.message) {
      errorMessage = error?.data?.message;
    } else {
      errorMessage = error?.message;
    }
  }

  const err = errorMessage || error?.message;
  if (
    ["network", "timeout", "something"].some((c) =>
      err?.toLowerCase()?.includes(c),
    )
  ) {
    return errorMessage;
  }
  return err || "";
};

export const isTablet = () => {
  const { width, height } = Dimensions.get("window");
  const aspectRatio = height / width;
  // iPads typically havep aspect ratios between 1.3 and 1.4
  // Most phones have higher aspect ratios (taller and narrower)
  return (
    // Screen width is greater than 768 (iPad min width)
    width >= 768 ||
    // Or we have a more square-ish aspect ratio
    aspectRatio <= 1.6
  );
};

// changes {"amount": 1200, "name": "Test"} to [{label: "amount", value: 1200}, {label: "name", value: "Test"}]
export const objectToLabelValueArray = <T extends Record<string, any>>(
  obj: T,
): Array<{ label: string; value: any }> => {
  return Object.entries(obj).map(([key, value]) => {
    return { label: key, value };
  });
};

// changes text from camel casing to normal
export function camelToNormal(text: string) {
  if (!text) return "";
  const normalText = text.replace(/([a-z])([A-Z])/g, "$1 $2");
  return normalText.charAt(0).toUpperCase() + normalText.slice(1);
}
