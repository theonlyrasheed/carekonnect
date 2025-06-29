import { create } from 'zustand'
import type { ILabAppointment } from '@/interfaces/laboratory'

type State = {
  labAppointmentDetails: ILabAppointment | null
}

type Action = {
  updateLabAppointmentDetails: (details: ILabAppointment) => void
}

export const useAppointmentStore = create<State & Action>((set) => ({
    labAppointmentDetails: null,
    updateLabAppointmentDetails: (details) => set({labAppointmentDetails:details}),
}))