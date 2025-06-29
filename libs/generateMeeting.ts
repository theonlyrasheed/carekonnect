import env from "@/env"

export const generateMeetingUrl = (appointment: Record<string, string>) =>{
    const url = env.MEETING_URL
    return `${url}/${appointment.appointmentRef}?&id=${appointment.id}`
}
