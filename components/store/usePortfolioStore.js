import { create } from "zustand";

const usePortfolioStore = create((set) => ({
  navbar: null,
  hero: null,
  contact: null,
  setNavbar: (navbar) => set({ navbar }),
  setHero: (hero) => set({ hero }),
  setContact: (contact) => set({ contact }),
}));

export default usePortfolioStore;
