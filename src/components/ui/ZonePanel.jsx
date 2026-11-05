import { useState } from 'react'
import { ALL_ZONES, viewFor } from '../../data/zoneInfo'
import { isZoneVisible, zoneForTheme } from '../../data/sceneConfig'
import { useStore } from '../../store/useStore'

function ZoneButton({ z }) {
  const active = useStore((s) => s.zone === z.id)
  const goZone = useStore((s) => s.goZone)
  return (
    <button
      onClick={() => goZone(z.id, String(z.floor), viewFor(z, z.floor))}
      className={
        'w-full flex items-center gap-2 text-left px-2 py-1 rounded text-xs border ' +
        (active ? 'bg-green-700 text-white border-green-700' : 'bg-white text-neutral-700 hover:bg-neutral-100')
      }
    >
      <span className="inline-block w-3 h-3 rounded-full border border-neutral-400 shrink-0" style={{ background: z.color }} />
      {z.label}
    </button>
  )
}

function Group({ title, floor }) {
  const christmasTheme = useStore((s) => s.christmasTheme)
  const zones = ALL_ZONES.filter((z) => z.floor === floor && isZoneVisible(z.id, christmasTheme))
  return (
    <div className="mb-3">
      <div className="text-[11px] font-bold tracking-wide text-neutral-500 mb-1">{title}</div>
      <div className="flex flex-col gap-1">
        {zones.map((z) => <ZoneButton key={z.id} z={zoneForTheme(z, christmasTheme)} />)}
      </div>
    </div>
  )
}

export default function ZonePanel() {
  const [open, setOpen] = useState(true)
  const resetView = useStore((s) => s.resetView)
  const showZones = useStore((s) => s.showZones)
  const toggleZones = useStore((s) => s.toggleZones)

  return (
    <div className="absolute left-3 top-24 z-10 w-56">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-3 py-2 rounded-t-xl bg-green-700 text-white text-sm font-semibold text-left"
      >
        {open ? '▾' : '▸'} ZONA TOKO
      </button>
      {open && (
        <div className="max-h-[60vh] overflow-y-auto bg-white/90 backdrop-blur rounded-b-xl p-3">
          <div className="flex gap-1 mb-3">
            <button onClick={resetView} className="flex-1 px-2 py-1 rounded text-xs border bg-white hover:bg-neutral-100">
              Reset kamera
            </button>
            <button
              onClick={toggleZones}
              className={'flex-1 px-2 py-1 rounded text-xs border ' + (showZones ? 'bg-green-700 text-white border-green-700' : 'bg-white')}
            >
              Semua label
            </button>
          </div>
          <Group title="LANTAI 1" floor={1} />
          <Group title="LANTAI 2" floor={2} />
        </div>
      )}
    </div>
  )
}
