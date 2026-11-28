import { create } from "zustand";

interface Notice {
  id: string;
  text: string;
  kind: "success" | "error";
}

interface PlannerUiState {
  notice: Notice | null;
  notify: (text: string, kind?: Notice["kind"]) => void;
  dismissNotice: (id: string) => void;
}

export const usePlannerUi = create<PlannerUiState>()((set) => ({
  notice: null,
  notify: (text, kind = "success") =>
    set({ notice: { id: crypto.randomUUID(), text, kind } }),
  dismissNotice: (id) =>
    set((state) => ({ notice: state.notice?.id === id ? null : state.notice })),
}));
