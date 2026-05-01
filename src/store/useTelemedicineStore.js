import { create } from "zustand"

export const useTelemedicineStore = create((set) => ({
  step: 1,
  professional: null,
  schedule: null,
  serviceType: null,
  paid: false,

  next: () => set((state) => ({ step: state.step + 1 })),
  back: () => set((state) => ({ step: state.step - 1 })),

  setProfessional: (value) => set({ professional: value }),
  setSchedule: (value) => set({ schedule: value }),
  setServiceType: (value) => set({ serviceType: value }),
  setPaid: () => set({ paid: true }),
}))