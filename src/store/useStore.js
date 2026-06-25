import { create } from "zustand";

const useStore = create((set) => ({
  user: {},

  categories: [],

  notes: "",

  setUser: (user) =>
    set({
      user,
    }),

  setCategories: (categories) =>
    set({
      categories,
    }),

  setNotes: (notes) =>
    set({
      notes,
    }),
}));

export default useStore;