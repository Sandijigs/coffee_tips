import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  // Current tip jar being viewed/interacted with
  currentTipJar: string | null;
  setCurrentTipJar: (address: string | null) => void;

  // Theme
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;

  // Sidebar state
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;

  // Favorite tip jars
  favoriteTipJars: string[];
  addFavorite: (address: string) => void;
  removeFavorite: (address: string) => void;
  isFavorite: (address: string) => boolean;

  // Recent tips view settings
  recentTipsCount: number;
  setRecentTipsCount: (count: number) => void;

  // Modal state
  activeModal: string | null;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      // Tip jar
      currentTipJar: null,
      setCurrentTipJar: (address) => set({ currentTipJar: address }),

      // Theme
      theme: 'light',
      setTheme: (theme) => set({ theme }),

      // Sidebar
      isSidebarOpen: false,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      closeSidebar: () => set({ isSidebarOpen: false }),

      // Favorites
      favoriteTipJars: [],
      addFavorite: (address) =>
        set((state) => ({
          favoriteTipJars: [...state.favoriteTipJars, address],
        })),
      removeFavorite: (address) =>
        set((state) => ({
          favoriteTipJars: state.favoriteTipJars.filter((a) => a !== address),
        })),
      isFavorite: (address) => get().favoriteTipJars.includes(address),

      // Recent tips settings
      recentTipsCount: 10,
      setRecentTipsCount: (count) => set({ recentTipsCount: count }),

      // Modal
      activeModal: null,
      openModal: (modalId) => set({ activeModal: modalId }),
      closeModal: () => set({ activeModal: null }),
    }),
    {
      name: 'coffee-tips-ui',
      partialize: (state) => ({
        theme: state.theme,
        favoriteTipJars: state.favoriteTipJars,
        recentTipsCount: state.recentTipsCount,
      }),
    }
  )
);
