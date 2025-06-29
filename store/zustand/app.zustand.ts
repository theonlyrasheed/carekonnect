import { create } from "zustand";
import { IUser } from "@/interfaces/user-account";

type State = {
  app: any;
  search?: string;
  scroll: any;
  [key: string]: any;
};

type Action = {
  updateApp: (app: any) => void;
  updateScroll: (
    scroll: Partial<{ x: number; y: number; ref: any }> | null,
  ) => void;
};

const useAppStore = create<State & Action>((set, get) => ({
  app: null,
  search: "",
  updateApp: (app: any) =>
    set({
      app,
    }),

  updateSearch: (search: string) =>
    set({
      search,
    }),

  updateScroll: (scroll: any) =>
    set({
      scroll: { ...get().scroll, ...scroll },
    }),
  scroll: null,
}));

export default useAppStore;
