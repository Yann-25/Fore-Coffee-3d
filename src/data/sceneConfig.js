export const REGULAR_MERCH_SHIFT = 1.05

export function isZoneVisible(id, christmasTheme) {
  return christmasTheme || (id !== 'xmas1' && id !== 'xmas2' && id !== 'donut')
}

export function zoneForTheme(zone, christmasTheme) {
  if (christmasTheme || zone.id !== 'merch') return zone
  return { ...zone, x0: zone.x0 + REGULAR_MERCH_SHIFT, x1: zone.x1 + REGULAR_MERCH_SHIFT }
}

// ADJUSTABLE ASSUMPTIONS (the PDF gives no dimensions)
export const DIM = {
  W: 12,        // building width in meters (x axis, left to right)
  D: 8,         // building depth in meters (z axis, back wall to door wall)
  FLOOR_H: 3.5, // height between floors in meters
}

// Zones converted from the page 10 and 11 plans.
// x0..x1 = left to right (0 = left wall), z0..z1 = back to front (0 = back wall, D = door wall)
// Front (door) wall is at z = D, the bottom of the plan.
export const FLOOR1_ZONES = [
  { id: 'stairs',   label: 'Stairs to Floor 2',    color: '#f97316', x0: 0,    x1: 1.6,  z0: 0,   z1: 2.3 },
  { id: 'toilet1',  label: 'Toilet + Washbasin',   color: '#fde047', x0: 1.86, x1: 3.28, z0: 0,   z1: 1.57 },
  { id: 'merch',    label: 'Merchandise',          color: '#c26be8', x0: 3.3,  x1: 4.5,  z0: 0,   z1: 1.2 },
  { id: 'donut',    label: 'Donut + Ice Cream Decor', color: '#f472b6', x0: 4.6, x1: 6.3, z0: 0,   z1: 1.2 },
  { id: 'cashier',  label: 'Cashier + Counter',    color: '#ffffff', x0: 6.55, x1: 11.2, z0: 0,   z1: 1.2 },
  { id: 'pastry',   label: 'Pastry Display',       color: '#b08d6a', x0: 11.1, x1: 12,   z0: 1.5, z1: 4.2 },
  { id: 'xmas1',    label: 'Christmas Decor',      color: '#ef2020', x0: 10.6, x1: 11.6, z0: 5.4, z1: 6.6 },
  { id: 'door',     label: 'Main Entrance',        color: '#7ed957', x0: 8.6,  x1: 10.3, z0: 6.8, z1: 8 },
  { id: 'seating1', label: 'Seating Area',         color: '#bcd6ec', x0: 0,    x1: 8.1,  z0: 3.4, z1: 8, flat: true },
]

export const FLOOR2_ZONES = [
  { id: 'stairs2',  label: 'Stairs',               color: '#f97316', x0: 0,    x1: 1.6,  z0: 0,   z1: 2.3 },
  { id: 'toilet2',  label: 'Toilet',               color: '#fde047', x0: 1.6,  x1: 2.5,  z0: 0,   z1: 1.43 },
  { id: 'vshelf',   label: 'Vertical Bookshelf',   color: '#857b72', x0: 1.6,  x1: 2.5,  z0: 1.43, z1: 5.9 },
  { id: 'treeseat', label: 'Seating + Tree Bookshelf', color: '#857b72', x0: 0.05, x1: 3.6, z0: 6.6, z1: 8 },
  { id: 'xmas2',    label: 'Christmas Decor',      color: '#ef2020', x0: 3.6,  x1: 4.3,  z0: 6.6, z1: 8 },
  { id: 'table1',   label: 'Long Table 1',         color: '#b08d6a', x0: 4.5,  x1: 9.7,  z0: 2.6, z1: 3.7 },
  { id: 'table2',   label: 'Long Table 2',         color: '#b08d6a', x0: 4.5,  x1: 9.7,  z0: 3.8, z1: 4.9 },
  { id: 'quiet',    label: 'Quiet Room',           color: '#7ed957', x0: 10.75, x1: 12,  z0: 0,   z1: 8 },
]
