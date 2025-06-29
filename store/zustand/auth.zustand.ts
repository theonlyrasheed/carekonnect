import { create } from "zustand";
import { IUser } from "@/interfaces/user-account";

type State = {
    currentUser: any | IUser
    tempLoginEmail: string
}

type Action = {
    updateCurrentUser: (user: IUser) => void
    logout: () => void;
    setTempLoginEmail: (tempLoginEmail: string) => void,
}

const useAuthStore = create<State & Action>(set => ({
    currentUser: null,
    updateCurrentUser: (user: IUser) => set({currentUser:user}),
    logout: () => set({currentUser: null}),
    setTempLoginEmail: (tempLoginEmail: string) => set({ tempLoginEmail }),
    tempLoginEmail: ""
}))

export default useAuthStore;