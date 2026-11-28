import { create } from "zustand";

type PlannerDialog = { mode: "create" } | { mode: "edit"; id: string };

interface Notice {
  id: string;
  text: string;
  kind: "success" | "error";
}

interface PlannerUiState {
  dialog: PlannerDialog | null;
  openCreate: () => void;
  openEdit: (id: string) => void;
  closeDialog: () => void;
  notice: Notice | null;
  notify: (text: string, kind?: Notice["kind"]) => void;
  dismissNotice: (id: string) => void;
}

export const usePlannerUi = create<PlannerUiState>()((set) => ({
  dialog: null,
  openCreate: () => set({ dialog: { mode: "create" } }),
  openEdit: (id) => set({ dialog: { mode: "edit", id } }),
  closeDialog: () => set({ dialog: null }),
  notice: null,
  notify: (text, kind = "success") =>
    set({ notice: { id: crypto.randomUUID(), text, kind } }),
  dismissNotice: (id) =>
    set((state) => ({ notice: state.notice?.id === id ? null : state.notice })),
}));
