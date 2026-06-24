import { create } from "zustand";
import type { Post } from "@/data/dummyPosts";

interface ScanJob {
  id: string;
  status: "pending" | "running" | "done" | "failed";
  progress?: number;
}

interface Stats {
  reputationScore: number;
  professionalScore: number;
  recruiterScore: number;
  totalPosts: number;
  redCount: number;
  yellowCount: number;
  greenCount: number;
  role: string;
  lastScanned: string;
}

interface AppState {
  user: { username: string; role?: string } | null;
  token: string | null;
  posts: Post[];
  stats: Stats | null;
  scanJob: ScanJob | null;

  setUser: (user: AppState["user"]) => void;
  setToken: (token: string | null) => void;
  setPosts: (posts: Post[]) => void;
  setStats: (stats: Stats | null) => void;
  setScanJob: (job: ScanJob | null) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  token: typeof localStorage !== "undefined" ? localStorage.getItem("cs_token") : null,
  posts: [],
  stats: null,
  scanJob: null,

  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) {
      localStorage.setItem("cs_token", token);
    } else {
      localStorage.removeItem("cs_token");
    }
    set({ token });
  },
  setPosts: (posts) => set({ posts }),
  setStats: (stats) => set({ stats }),
  setScanJob: (scanJob) => set({ scanJob }),
  logout: () => {
    localStorage.removeItem("cs_token");
    set({ user: null, token: null, posts: [], stats: null, scanJob: null });
  },
}));
