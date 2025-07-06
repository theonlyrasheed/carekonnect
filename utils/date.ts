import { DateTime } from "luxon";
import type { ILabWorkingHours } from "@/interfaces/laboratory";

export const formatDate = (isoDate: string) => {
  return DateTime.fromISO(isoDate).toUTC().toFormat("dd MMMM yyyy");
};

export const formatTime = (isoDate: string) => {
  return DateTime.fromISO(isoDate).toUTC().toFormat("hh:mm a");
};

export function yearsAgo(timestamp: string) {
  const pastDate = new Date(timestamp);
  const currentDate = new Date();
  
  const pastYear = pastDate.getFullYear();
  const currentYear = currentDate.getFullYear();
  
  let yearsDiff = currentYear - pastYear;

  // Adjust if the current date is before the past date in the same year
  const pastMonth = pastDate.getMonth();
  const currentMonth = currentDate.getMonth();
  const pastDay = pastDate.getDate();
  const currentDay = currentDate.getDate();

  if (currentMonth < pastMonth || (currentMonth === pastMonth && currentDay < pastDay)) {
      yearsDiff -= 1;
  }

  return yearsDiff;
}

export function getNext7Days() {
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];
  const result = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    result.push({
      day: daysOfWeek[date.getDay()],
      date: date.getDate().toString().padStart(2, "0")
    });
  }

  return result;
}

// prompt engineering :)
export function generateTimeSlots({ start, end }: ILabWorkingHours) {
  const timeSlots = [];
  
  let [startHour, startMinute] = start.split(":").map(Number);
  let [endHour, endMinute] = end.split(":").map(Number);

  while (startHour < endHour || (startHour === endHour && startMinute < endMinute)) {
    const time = `${String(startHour).padStart(2, "0")}:${String(startMinute).padStart(2, "0")}`;
    timeSlots.push({ time: time });

    startHour++;
  }

  return timeSlots;
}

/**
 * 
 * @param str example "Wed 09, 09:00"
 * @returns Iso date "2025-04-09T09:00:00.000Z"
 */
export function dateAndTimeStringToISODate(str: string) {
  const now = new Date();
  const match = str.match(/(\d+),\s*(\d{2}:\d{2})/);
  if (!match) throw new Error("Invalid date format");
  const [_, dayStr, timeStr] = match;
  
  const year = now.getFullYear();
  const month = now.getMonth(); // getMonth is 0-indexed

  const date = new Date(year, month, parseInt(dayStr), ...timeStr.split(':').map(Number));

  return date.toISOString();
}

export function timeAgo(timestamp: string) {
  const now:any = new Date();
  const then:any = new Date(timestamp);
  const diffInSeconds = Math.floor((now - then) / 1000);

  const units = [
    { name: 'year',   seconds: 31536000 },
    { name: 'month',  seconds: 2592000 },
    { name: 'day',    seconds: 86400 },
    { name: 'hour',   seconds: 3600 },
    { name: 'minute', seconds: 60 },
    { name: 'second', seconds: 1 },
  ];

  for (const unit of units) {
    const interval = Math.floor(diffInSeconds / unit.seconds);
    if (interval >= 1) {
      return `${interval} ${unit.name}${interval !== 1 ? 's' : ''} ago`;
    }
  }

  return 'just now';
}

export const getAgeFromBirthDate = (birthDate: string) => {
  const birth = DateTime.fromISO(birthDate);
  const today = DateTime.now();
  
  return today.year - birth.year - (today.month < birth.month || (today.month === birth.month && today.day < birth.day) ? 1 : 0);
}