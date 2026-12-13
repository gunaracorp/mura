"use client";

import { create } from "zustand";

export type View =
  | { name: "home" }
  | { name: "about" }
  | { name: "members" }
  | { name: "member"; id: string }
  | { name: "news" }
  | { name: "article"; slug: string }
  | { name: "page"; slug: string }
  | { name: "contact" }
  | { name: "admin" }
  | { name: "events" }
  | { name: "verify" }
  | { name: "complaint" }
  | { name: "gallery" }
  | { name: "faq" }
  | { name: "certifications" }
  | { name: "certification"; code: string }
  | { name: "registry" };

interface NavState {
  view: View;
  go: (view: View) => void;
  back: () => void;
  history: View[];
  scrollY: number;
}

export const useNav = create<NavState>((set, get) => ({
  view: { name: "home" },
  history: [],
  scrollY: 0,
  go: (view) => {
    const current = get().view;
    set({ view, history: [...get().history, current] });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  },
  back: () => {
    const history = get().history;
    if (history.length > 0) {
      const prev = history[history.length - 1];
      set({ view: prev, history: history.slice(0, -1) });
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    } else {
      set({ view: { name: "home" }, history: [] });
    }
  },
}));
