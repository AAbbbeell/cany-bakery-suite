import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistState = {
  ids: string[];
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
};

export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (productId) =>
        set((s) => ({
          ids: s.ids.includes(productId) ? s.ids.filter((i) => i !== productId) : [...s.ids, productId],
        })),
      remove: (productId) => set((s) => ({ ids: s.ids.filter((i) => i !== productId) })),
    }),
    { name: "cany-wishlist" },
  ),
);
