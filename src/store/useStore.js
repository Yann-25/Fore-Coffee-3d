import { create } from 'zustand'

export const useStore = create((set) => ({
  floor: 'all', // '1' | '2' | 'all'
  setFloor: (floor) => set({ floor }),
  showZones: false, // tampilkan label SEMUA zona sekaligus
  toggleZones: () => set((s) => ({ showZones: !s.showZones })),
  showRoof: false,
  toggleRoof: () => set((s) => ({ showRoof: !s.showRoof })),
  time: 'dusk', // 'day' | 'dusk' | 'night'
  setTime: (time) => set({ time }),
  weather: 'snow', // 'clear' | 'snow'
  setWeather: (weather) => set({ weather }),
  xmasFx: true,
  toggleXmasFx: () => set((s) => ({ xmasFx: !s.xmasFx })),
  selected: null,
  setSelected: (selected) => set({ selected }),

  // navigasi zona
  zone: null, // id zona yang dipilih
  view: null, // tujuan kamera { pos, look, n }
  goZone: (id, floor, view) =>
    set((s) => ({ zone: id, floor, showRoof: false, view: { ...view, n: (s.view?.n || 0) + 1 } })),
  resetView: () =>
    set((s) => ({
      zone: null,
      floor: 'all',
      view: { pos: [0, 9, 17], look: [0, 2.5, 0], n: (s.view?.n || 0) + 1 },
    })),
}))