import { DateTime } from "luxon"

/**
 * Determines appointment status.
 *
 * @param {string | Date} date - ISO date string or Date object of the appointment start.
 * @param {number} minutes - Time window in minutes to check for upcoming or ongoing.
 * @returns {"Ongoing" | "Completed" | "Upcoming"}
 */
export function hasAppointmentStart(date: string | Date, minutes: number = 500) {
    const now = DateTime.now()
    const appointment =
      typeof date === 'string' ? DateTime.fromISO(date) : DateTime.fromJSDate(date)
  
    if (!appointment.isValid) return 'Completed' // Invalid date fallback
  
    const diff = appointment.diff(now, 'minutes').toObject().minutes || 0
  
    if (diff < -minutes) {
      return 'Completed'
    }
  
    if (diff <= minutes) {
      return 'Ongoing'
    }
  
    return 'Upcoming'
  }
  