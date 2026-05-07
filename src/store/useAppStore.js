import { create } from 'zustand';

export const useAppStore = create((set) => ({
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  isCommandPaletteOpen: false,
  setCommandPaletteOpen: (isOpen) => set({ isCommandPaletteOpen: isOpen }),
  
  activeCategory: 'all',
  setActiveCategory: (category) => set({ activeCategory: category }),
  
  cursorState: 'default', // 'default' | 'hover'
  setCursorState: (state) => set({ cursorState: state }),
}));
