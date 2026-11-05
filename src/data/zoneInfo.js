import { DIM, FLOOR1_ZONES, FLOOR2_ZONES } from './sceneConfig'

export const ALL_ZONES = [
  ...FLOOR1_ZONES.map((z) => ({ ...z, floor: 1 })),
  ...FLOOR2_ZONES.map((z) => ({ ...z, floor: 2 })),
]

export const baseY = (floor) => (Number(floor) === 2 ? DIM.FLOOR_H + 0.05 : 0.05)

// Deskripsi dari laporan observasi (halaman 10 dan 11)
export const INFO = {
  stairs: 'Tangga menuju Lantai 2, di pojok kiri atas agar area belakang tetap privat dan sirkulasi bersih.',
  toilet1: 'Toilet + wastafel di pojok kiri atas, satu area dengan tangga.',
  merch: 'Rak putih bertingkat dengan lemari tertutup di bawah dan papan pegboard untuk memajang merchandise.',
  donut: 'Dekor donat + es krim sebagai titik fokus visual yang menjadi keunikan brand.',
  cashier: 'Kasir + counter utama di sisi atas/kanan untuk transaksi cepat, dengan layar menu digital dan LED hangat.',
  pastry: 'Etalase kaca pastry dan donat, lengkap dengan label nama menu dan harga.',
  xmas1: 'Dekorasi natal di dekat pintu masuk sebagai sambutan visual bagi pengunjung.',
  door: 'Pintu masuk utama (kanan bawah) dengan dekorasi tematik natal di dekatnya.',
  seating1: 'Area duduk luas di sebelah kiri dengan meja dan kursi yang tertata rapi dan fleksibel untuk bersantai.',
  stairs2: 'Tangga: titik awal kedatangan pengunjung saat naik dari Lantai 1.',
  toilet2: 'Toilet Lantai 2, di sebelah tangga.',
  vshelf: 'Rak buku vertikal: pembatas visual sekaligus pengarah sirkulasi agar pengunjung langsung menuju bagian tengah ruangan.',
  treeseat: 'Area santai di sudut dengan rak buku bertema pohon yang memberi kesan hangat.',
  xmas2: 'Dekorasi natal di sudut kiri bawah Lantai 2.',
  table1: 'Meja panjang di tengah ruangan, ideal untuk area bersama atau Work From Cafe.',
  table2: 'Meja panjang kedua di tengah ruangan, berdampingan dengan meja panjang pertama.',
  quiet: 'Quiet Room di sisi paling kanan: zona privat yang sunyi, terisolasi dari keramaian, untuk fokus membaca atau bekerja.',
}

// Posisi kamera khusus (y relatif terhadap lantai). Zona lain dihitung otomatis.
const OVERRIDE = {
  quiet: { pos: [0.8, 2.8, 6.5], look: [5.4, 1.0, -0.5] },
  door: { pos: [3.45, 1.7, 10.5], look: [3.45, 1.1, 3.5] },
  seating1: { pos: [-2, 5.5, 9.0], look: [-2, 0.4, 1.8] },
  vshelf: { pos: [-0.5, 3.3, 5.2], look: [-3.9, 1.0, -0.3] },
  treeseat: { pos: [-1.2, 2.4, 6.8], look: [-5.0, 1.2, 3.2] },
  xmas2: { pos: [-1.8, 2.0, 8], look: [-2.05, 1.0, 3.3] },
}

export function viewFor(z, floor) {
  const base = baseY(floor)
  const o = OVERRIDE[z.id]
  if (o) return { pos: [o.pos[0], base + o.pos[1], o.pos[2]], look: [o.look[0], base + o.look[1], o.look[2]] }
  const cx = (z.x0 + z.x1) / 2 - DIM.W / 2
  const cz = (z.z0 + z.z1) / 2 - DIM.D / 2
  const size = Math.max(z.x1 - z.x0, z.z1 - z.z0)
  // zona dekat pintu: lihat dari dalam toko
  if (cz > 0.5) return { pos: [cx - 4.5, base + 2.2, cz - 3.6], look: [cx, base + 1.0, cz] }
  const dist = Math.max(3.2, size * 1.3 + 2)
  return {
    pos: [cx * 0.7, base + Math.min(1.8 + size * 0.3, 4.2), Math.min(cz + dist, 3.3)],
    look: [cx, base + 0.9, cz],
  }
}