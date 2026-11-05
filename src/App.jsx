import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Scene from './components/scene/Scene'
import CameraRig from './components/scene/CameraRig'
import ZoneFocus from './components/scene/ZoneFocus'
import ZonePanel from './components/ui/ZonePanel'
import { useStore } from './store/useStore'

function Row({ label, children }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-neutral-500 mr-1">{label}</span>
      {children}
    </div>
  )
}

function TopBar() {
  const s = useStore()
  const btn = (on) =>
    'px-3 py-1 rounded text-sm border ' + (on ? 'bg-green-700 text-white border-green-700' : 'bg-white text-neutral-700')
  return (
    <div className="absolute top-0 left-0 right-0 z-10 flex flex-wrap items-center justify-between gap-2 px-5 py-2 bg-white/80 backdrop-blur">
      <div className="font-bold tracking-wide text-green-700">
        FORE COFFEE <span className="font-normal text-xs text-neutral-500">SIP FORE, SMILE MORE</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Row label="Lantai">
          {[['1', 'FLOOR 1'], ['2', 'FLOOR 2'], ['all', 'FULL BUILDING']].map(([k, l]) => (
            <button key={k} onClick={() => s.setFloor(k)} className={btn(s.floor === k)}>{l}</button>
          ))}
        </Row>
        <Row label="Waktu">
          {[['day', '☀ Siang'], ['dusk', '🌇 Sore'], ['night', '🌙 Malam']].map(([k, l]) => (
            <button key={k} onClick={() => s.setTime(k)} className={btn(s.time === k)}>{l}</button>
          ))}
        </Row>
        <button type="button" onClick={s.toggleChristmasTheme} aria-pressed={s.christmasTheme} className={btn(s.christmasTheme)}>
          Tema Natal
        </button>
        {s.christmasTheme && (
          <>
            <Row label="Cuaca">
              {[['clear', '☁ Cerah'], ['snow', '❄ Salju']].map(([k, l]) => (
                <button key={k} onClick={() => s.setWeather(k)} className={btn(s.weather === k)}>{l}</button>
              ))}
            </Row>
            <button onClick={s.toggleXmasFx} className={btn(s.xmasFx)}>🎄 Efek Natal</button>
          </>
        )}
        <button onClick={s.toggleRoof} className={btn(s.showRoof)}>Atap</button>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="relative w-full h-full">
      <TopBar />
      <ZonePanel />
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 9, 17], fov: 50 }}>
        <Scene />
        <ZoneFocus />
        <CameraRig />
        <OrbitControls makeDefault target={[0, 2.5, 0]} maxPolarAngle={Math.PI / 2.05} />
      </Canvas>
    </div>
  )
}
