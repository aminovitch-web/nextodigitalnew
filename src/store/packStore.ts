import { create } from "zustand";

type PackStore = {
  selectedPack: string | null;
  setSelectedPack: (id: string) => void;
  clearPack: () => void;
};

export const usePackStore = create<PackStore>((set) => ({
  selectedPack: null,

  setSelectedPack: (id) =>
    set({
      selectedPack: id,
    }),

  clearPack: () =>
    set({
      selectedPack: null,
    }),
}));
