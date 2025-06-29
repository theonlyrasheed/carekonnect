import { create } from 'zustand'

type State = {
  currentUserEmail: string | null
}

type Action = {
  updateCurrentUserEmail: (email: string) => void
}

export const useOnboardingStore = create<State & Action>((set) => ({
  currentUserEmail: null,
  updateCurrentUserEmail: (email) => set({currentUserEmail:email}),
}))