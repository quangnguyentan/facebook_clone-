import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware"; // Thêm middleware persist

type SelectedStore = {
  selected: string | null;
  setSelected: (value: string | null) => void;
};

export const useSelectedStore = create<SelectedStore>()(
  persist(
    (set) => ({
      selected: null,
      setSelected: (value) => set({ selected: value }),
    }),
    {
      name: "selected-storage", // Tên key trong localStorage
      storage: createJSONStorage(() => localStorage), // Sử dụng localStorage
    }
  )
);
