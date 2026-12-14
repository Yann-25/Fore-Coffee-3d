import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { CanvasTexture, SRGBColorSpace } from 'three'
import { B } from '../scene/parts'
// Selected items and listed prices from https://fore.coffee/menu/
const MENUS = [
  {
    x: -0.9,
    title: 'Fore Signature',
    accent: '#e5bb71',
    pages: [
      [['Iced Butterscotch Sea Salt Latte', '33.000', '#ae672d', '#f6deb3'], ['Iced Aren Latte', '29.000', '#764026', '#e0a96b'], ['Iced Pandan Latte', '29.000', '#78854d', '#d7bd7f']],
      [['Iced Buttercream Latte', '33.000', '#a65c32', '#f2d6ab'], ['Iced Kopi Dari Tani', '25.000', '#542c20', '#c28d55'], ['Hot Pandan Latte', '29.000', '#577445', '#e5d5a7']],
    ],
  },
  {
    x: 0.475,
    title: 'Non Coffee',
    accent: '#bfe497',
    pages: [
      [['Iced Matcha Butter Salt Cream', '31.000', '#4b7b3f', '#f6e5bd'], ['Iced Dark Chocolate', '34.000', '#422621', '#98654d'], ['Iced Matcha Green Tea', '34.000', '#568345', '#c8dba0']],
      [['Iced Almond Choco', '39.000', '#66412e', '#c79a72'], ['Hot Matcha Green Tea', '34.000', '#668a45', '#e5edbd'], ['Hot Dark Chocolate', '34.000', '#502c22', '#b17755']],
    ],
  },
  {
    x: 1.85,
    title: 'Fore Deli',
    accent: '#facaa0',
    pages: [
      [['Almond Croissant', '36.000'], ['Butter Croissant', '24.000'], ['Triple Cheese Danish', '36.000']],
      [['Beef & Omelette Toast', '36.000'], ['Mushroom Truffle Sandwich', '42.000'], ['Choco Melt Muffin', '36.000']],
    ],
  },
]
const PAGE_SECONDS = 7
const TRANSITION_SECONDS = 0.65
const SCREEN_Y = 1.75
const SCREEN_Z = -3.97
const SCREEN_FRAME = [1.1, 0.62, 0.04]
const SCREEN_FACE = [1.04, 0.56]
const SCREEN_FACE_Z = 0.026
const SECOND_SCREEN = {
  ...MENUS[1],
  pages: [...MENUS[1].pages, ...MENUS[2].pages],
}
const CHRISTMAS_SECOND_SCREEN = { ...SECOND_SCREEN, pages: [...SECOND_SCREEN.pages, null] }
function drawDrink(ctx, x, y, body, top, hot) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = '#0c3429'
  ctx.beginPath()
  ctx.ellipse(0, 65, 61, 10, 0, 0, Math.PI * 2)
  ctx.fill()
  const drink = ctx.createLinearGradient(0, -55, 0, 64)
  drink.addColorStop(0, top)
  drink.addColorStop(0.38, top)
  drink.addColorStop(0.75, body)
  drink.addColorStop(1, body)
  ctx.beginPath()
  ctx.moveTo(-48, -50)
  ctx.lineTo(48, -50)
  ctx.lineTo(36, 55)
  ctx.quadraticCurveTo(0, 68, -36, 55)
  ctx.closePath()
  ctx.fillStyle = drink
  ctx.fill()
  ctx.strokeStyle = '#fff8e999'
  ctx.lineWidth = 3
  ctx.stroke()
  ctx.fillStyle = hot ? '#faf1db' : top
  ctx.beginPath()
  ctx.ellipse(0, -50, 49, 12, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  if (!hot) {
    ctx.fillStyle = '#fff8e966'
    ctx.fillRect(-34, -33, 27, 13)
    ctx.fillRect(8, -39, 26, 13)
  }
  ctx.fillStyle = '#faf1db'
  ctx.fillRect(-34, 3, 68, 28)
  ctx.fillStyle = '#103b2e'
  ctx.textAlign = 'center'
  ctx.font = 'bold 20px sans-serif'
  ctx.fillText('FORE', 0, 24)
  ctx.restore()
}
function drawDrinkCard(ctx, [name, price, body, top], index, accent) {
  const x = 32 + 260 * index
  ctx.fillStyle = '#245344'
  ctx.fillRect(x, 153, 248, 250)
  drawDrink(ctx, x + 124, 224, body, top, name.startsWith('Hot '))
  const words = name.split(' ')
  const split = Math.ceil(words.length / 2)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff8e9'
  ctx.font = 'bold 25px sans-serif'
  ctx.fillText(words.slice(0, split).join(' '), x + 124, 322, 224)
  ctx.fillText(words.slice(split).join(' '), x + 124, 350, 224)
  ctx.fillStyle = accent
  ctx.font = 'bold 24px sans-serif'
  ctx.fillText('Rp ' + price, x + 124, 385)
  ctx.textAlign = 'left'
}
function drawPromo(ctx, width, height) {
  ctx.save()
  ctx.scale(width / 832, height / 448)
  ctx.fillStyle = '#b31326'
  ctx.fillRect(0, 0, 832, 448)
  ctx.fillStyle = '#f2ca74'
  ctx.fillRect(0, 0, 832, 8)
  ctx.textAlign = 'center'
  ctx.font = 'bold 23px sans-serif'
  ctx.fillText('FORE COFFEE  •  MENU NATAL', 416, 47)
  ctx.fillStyle = '#fff1c9'
  ctx.font = 'bold 53px Georgia, serif'
  ctx.fillText('Merry Christmas', 416, 108)
  ctx.font = 'bold 27px sans-serif'
  ctx.fillText('Peppermint Mocha', 222, 327)
  ctx.fillText('Candy Cane Choco Donut', 610, 327)
  ctx.fillStyle = '#f2ca74'
  ctx.fillText('Rp 34.000', 222, 364)
  ctx.fillText('Rp 18.000', 610, 364)
  ctx.fillStyle = '#f9dc8f'
  ctx.fillRect(178, 381, 476, 54)
  ctx.fillStyle = '#83101c'
  ctx.font = 'bold 23px sans-serif'
  ctx.fillText('Bundle Rp 59.000', 416, 405)
  ctx.font = 'bold 17px sans-serif'
  ctx.fillText('Bonus Fore blind box', 416, 426)
  ctx.save()
  ctx.translate(222, 233)
  ctx.scale(1.17, 1.17)
  drawDrink(ctx, 0, 0, '#aa162b', '#f4d9bd', true)
  ctx.fillStyle = '#f9eadd'
  ctx.beginPath()
  ctx.moveTo(-46, -49)
  ctx.bezierCurveTo(-43, -65, -29, -64, -23, -74)
  ctx.bezierCurveTo(-11, -73, -14, -91, 3, -93)
  ctx.bezierCurveTo(17, -87, 16, -75, 28, -72)
  ctx.bezierCurveTo(36, -66, 41, -60, 46, -49)
  ctx.fill()
  ctx.strokeStyle = '#653222'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(-38, -54)
  ctx.bezierCurveTo(-13, -76, 13, -53, 35, -62)
  ctx.moveTo(-20, -73)
  ctx.quadraticCurveTo(1, -68, 13, -82)
  ctx.stroke()
  ctx.restore()
  ctx.save()
  ctx.translate(610, 218)
  ctx.fillStyle = '#f6dbaa'
  ctx.beginPath()
  ctx.ellipse(0, 44, 104, 27, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#ce8447'
  ctx.lineWidth = 35
  ctx.beginPath()
  ctx.ellipse(0, 16, 73, 37, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.strokeStyle = '#512623'
  ctx.lineWidth = 29
  ctx.beginPath()
  ctx.ellipse(0, 2, 72, 36, 0, 0, Math.PI * 2)
  ctx.stroke()
  for (let i = 0; i < 24; i++) {
    const angle = i * Math.PI / 12
    ctx.fillStyle = i % 2 ? '#fff0d6' : '#ed6268'
    ctx.fillRect(72 * Math.cos(angle), 36 * Math.sin(angle), 7, 4)
  }
  ctx.restore()
  ctx.restore()
}
function drawPage(ctx, menu, page, left) {
  ctx.save()
  ctx.translate(left, 0)
  if (!menu.pages[page]) {
    drawPromo(ctx, 832, 448)
    ctx.restore()
    return
  }
  const isDeli = menu.x === MENUS[1].x && page >= MENUS[1].pages.length
  const title = isDeli ? MENUS[2].title : menu.title
  const accent = isDeli ? MENUS[2].accent : menu.accent
  ctx.fillStyle = '#103b2e'
  ctx.fillRect(0, 0, 832, 448)
  ctx.fillStyle = accent
  ctx.fillRect(0, 0, 832, 9)
  ctx.font = 'bold 24px sans-serif'
  ctx.fillText('FORE COFFEE', 42, 60)
  ctx.fillStyle = '#fff8e9'
  ctx.font = 'bold 62px Georgia, serif'
  ctx.fillText(title, 40, 130)
  menu.pages[page].forEach((item, index) => {
    const [name, price, body] = item
    if (body) {
      drawDrinkCard(ctx, item, index, accent)
      return
    }
    const y = 225 + index * 76
    ctx.fillStyle = index === 0 ? '#245344' : '#184638'
    ctx.fillRect(32, y - 44, 768, 61)
    ctx.fillStyle = '#fff8e9'
    ctx.font = 'bold 34px sans-serif'
    ctx.fillText(name, 49, y, 542)
    ctx.fillStyle = accent
    ctx.font = 'bold 30px sans-serif'
    ctx.textAlign = 'right'
    ctx.fillText('Rp ' + price, 779, y)
    ctx.textAlign = 'left'
  })
  ctx.restore()
}
function MenuScreen({ menu, delay }) {
  const material = useRef(null)
  const display = useRef(null)
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 832
    canvas.height = 448
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    const screenMaterial = material.current
    drawPage(ctx, menu, 0, 0)
    screenMaterial.map = texture
    screenMaterial.needsUpdate = true
    display.current = { ctx, texture, elapsed: -delay, lastDraw: 0, page: 0 }
    return () => {
      display.current = null
      screenMaterial.map = null
      texture.dispose()
    }
  }, [menu, delay])
  useFrame((_, delta) => {
    const screen = display.current
    if (!screen) return
    screen.elapsed += delta
    const elapsed = Math.max(0, screen.elapsed)
    const page = Math.floor(elapsed / PAGE_SECONDS) % menu.pages.length
    const timeOnPage = elapsed % PAGE_SECONDS
    const transition = Math.max(0, (timeOnPage - PAGE_SECONDS + TRANSITION_SECONDS) / TRANSITION_SECONDS)
    const drawInterval = transition > 0 ? 1 / 30 : 0.2
    if (page === screen.page && elapsed - screen.lastDraw < drawInterval) return
    const offset = Math.round(832 * transition * transition * (3 - 2 * transition))
    drawPage(screen.ctx, menu, page, -offset)
    if (offset > 0) drawPage(screen.ctx, menu, (page + 1) % menu.pages.length, 832 - offset)
    screen.ctx.fillStyle = menu.accent
    screen.ctx.fillRect(32, 420, 768 * timeOnPage / PAGE_SECONDS, 4)
    screen.texture.needsUpdate = true
    screen.lastDraw = elapsed
    screen.page = page
  })
  return (
    <group position={[menu.x, SCREEN_Y, SCREEN_Z]}>
      <B s={SCREEN_FRAME} c="#111111" />
      <mesh position={[0, 0, SCREEN_FACE_Z]}>
        <planeGeometry args={SCREEN_FACE} />
        <meshBasicMaterial ref={material} toneMapped={false} />
      </mesh>
    </group>
  )
}
export default function DigitalMenu({ christmasTheme }) {
  const menus = christmasTheme ? [MENUS[0], CHRISTMAS_SECOND_SCREEN] : MENUS
  return menus.map((menu, index) => <MenuScreen key={menu.title} menu={menu} delay={index * 1.2} />)
}
function makePortraitPromo(source) {
  const canvas = document.createElement('canvas')
  canvas.width = 600
  canvas.height = 800
  const ctx = canvas.getContext('2d')
  if (!ctx) return source
  ctx.fillStyle = '#b31326'
  ctx.fillRect(0, 0, 600, 800)
  ctx.strokeStyle = '#f2ca74'
  ctx.lineWidth = 6
  ctx.strokeRect(14, 14, 572, 772)
  ctx.drawImage(source, 155, 19, 522, 100, 39, 34, 522, 100)
  ctx.drawImage(source, 134, 119, 176, 193, 45, 162, 208, 228)
  ctx.drawImage(source, 492, 151, 236, 140, 28, 427, 224, 133)
  ctx.fillStyle = '#fff1c9'
  ctx.font = 'bold 32px sans-serif'
  ctx.fillText('Peppermint Mocha', 261, 246, 294)
  ctx.fillText('Candy Cane', 261, 472)
  ctx.fillText('Choco Donut', 261, 512)
  ctx.fillStyle = '#f2ca74'
  ctx.fillText('Rp 34.000', 261, 292)
  ctx.fillText('Rp 18.000', 261, 558)
  ctx.drawImage(source, 178, 381, 476, 54, 62, 638, 476, 94)
  return canvas
}
export function ChristmasPromoBanners() {
  const outside = useRef(null)
  const inside = useRef(null)
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 832
    canvas.height = 448
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    drawPromo(ctx, canvas.width, canvas.height)
    const materials = [outside.current, inside.current]
    const textures = [makePortraitPromo(canvas), canvas].map((art) => {
      const texture = new CanvasTexture(art)
      texture.colorSpace = SRGBColorSpace
      return texture
    })
    materials.forEach((material, index) => {
      material.map = textures[index]
      material.needsUpdate = true
    })
    return () => {
      for (const material of materials) material.map = null
      for (const texture of textures) texture.dispose()
    }
  }, [])
  return (
    <>
      <group position={[0.5, 0.05, 5.94]}>
        <B p={[0, 0.055, 0]} s={[1.02, 0.11, 0.32]} c="#161719" />
        <B p={[0, 0.81, 0]} s={[0.96, 1.6, 0.14]} c="#191a1d" rg={0.42} />
        <B p={[0, 0.91, 0.071]} s={[0.88, 1.26, 0.018]} c="#35373a" rg={0.35} />
        <mesh position={[0, 0.91, 0.082]}>
          <planeGeometry args={[0.84, 1.12]} />
          <meshBasicMaterial ref={outside} toneMapped={false} />
        </mesh>
        <B p={[0, 0.19, 0.073]} s={[0.88, 0.13, 0.018]} c="#232528" />
      </group>
      <group position={[4.725, SCREEN_Y, SCREEN_Z]}>
        <B s={SCREEN_FRAME} c="#78101b" />
        <mesh position={[0, 0, SCREEN_FACE_Z]}>
          <planeGeometry args={SCREEN_FACE} />
          <meshBasicMaterial ref={inside} toneMapped={false} />
        </mesh>
      </group>
    </>
  )
}
function drawCampaignPoster(ctx) {
  ctx.fillStyle = '#f5f0e5'
  ctx.fillRect(0, 0, 600, 800)
  ctx.fillStyle = '#427a39'
  ctx.font = 'bold 27px sans-serif'
  ctx.fillText('? fore', 37, 55)
  ctx.font = 'bold 12px sans-serif'
  ctx.fillText('COFFEE', 57, 74)
  ctx.fillStyle = '#427a39'
  ctx.font = '900 79px sans-serif'
  ctx.fillText('SIP', 37, 167)
  ctx.fillText('FORE,', 37, 246)
  ctx.fillText('SMILE', 37, 325)
  ctx.fillText('MORE', 37, 404)
  ctx.lineWidth = 4
  ctx.strokeStyle = '#2e572c'
  ctx.strokeText('SIP', 37, 167)
  ctx.strokeText('FORE,', 37, 246)
  ctx.strokeText('SMILE', 37, 325)
  ctx.strokeText('MORE', 37, 404)
  // Iced campaign cup on the upper-right
  ctx.save()
  ctx.translate(469, 186)
  ctx.rotate(-0.055)
  ctx.fillStyle = '#d8ded2'
  ctx.beginPath()
  ctx.moveTo(-75, -87)
  ctx.lineTo(72, -87)
  ctx.lineTo(53, 104)
  ctx.quadraticCurveTo(0, 124, -53, 104)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#f6f4ed'
  ctx.fillRect(-88, -109, 176, 32)
  ctx.fillStyle = '#567a56'
  ctx.textAlign = 'center'
  ctx.font = 'bold 24px sans-serif'
  ctx.fillText('Sip fore,', 0, -15)
  ctx.fillStyle = '#fffdf5'
  ctx.fillText('smile more', 0, 14)
  ctx.fillStyle = '#c99863'
  ctx.font = 'bold 15px sans-serif'
  ctx.fillText('Share your moment', 0, 57)
  ctx.restore()
  // Small smile badges around the headline
  for (const [x, y, radius] of [[301, 155, 23], [345, 135, 19], [190, 353, 26]]) {
    ctx.fillStyle = '#ffd033'
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#202020'
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.fillStyle = '#202020'
    ctx.beginPath()
    ctx.arc(x - 7, y - 4, 2.5, 0, Math.PI * 2)
    ctx.arc(x + 7, y - 4, 2.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(x, y + 1, 8, 0.15, Math.PI - 0.15)
    ctx.stroke()
  }
  // Second cup anchors the lower-left corner
  ctx.save()
  ctx.translate(107, 564)
  ctx.rotate(0.08)
  ctx.fillStyle = '#b58b63'
  ctx.beginPath()
  ctx.moveTo(-71, -73)
  ctx.lineTo(71, -73)
  ctx.lineTo(52, 81)
  ctx.quadraticCurveTo(0, 98, -52, 81)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#f6f4ed'
  ctx.fillRect(-82, -91, 164, 25)
  ctx.fillStyle = '#dce4d8'
  ctx.fillRect(-51, -23, 102, 58)
  ctx.fillStyle = '#427a39'
  ctx.textAlign = 'center'
  ctx.font = 'bold 18px sans-serif'
  ctx.fillText('fore', 0, 2)
  ctx.font = '12px sans-serif'
  ctx.fillText('Specially made for you', 0, 21)
  ctx.restore()
  // Campaign instructions, in the same green block as the reference
  ctx.fillStyle = '#427a39'
  ctx.beginPath()
  ctx.roundRect(196, 436, 370, 221, 21)
  ctx.fill()
  ctx.fillStyle = '#fff8ea'
  ctx.textAlign = 'left'
  ctx.font = 'bold 17px sans-serif'
  ctx.fillText('Syarat & Cara Ikut Program UGC Fore Coffee:', 215, 466)
  ctx.font = 'bold 15px sans-serif'
  ctx.fillText('1. Buat konten foto/video (30 detik) momen', 215, 495)
  ctx.fillText('   kamu bersama Fore, sendiri atau ramai-ramai.', 215, 516)
  ctx.fillText('2. Unggah ke TikTok/Instagram akun publik.', 215, 543)
  ctx.fillText('3. Pakai #SipForeSmileMore dan tag akun Fore.', 215, 570)
  ctx.fillText('4. Konten terbaik mendapat hadiah UGC.', 215, 597)
  ctx.font = '13px sans-serif'
  ctx.fillText('Periode campaign 1?31 Oktober', 215, 628)
  // Campaign date badge
  ctx.fillStyle = '#e6a14b'
  ctx.beginPath()
  ctx.arc(529, 403, 39, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#fff1c9'
  ctx.textAlign = 'center'
  ctx.font = 'bold 17px sans-serif'
  ctx.fillText('1?31', 529, 400)
  ctx.fillText('OCT', 529, 419)
  ctx.fillStyle = '#c99863'
  ctx.font = 'bold 16px sans-serif'
  ctx.fillText('#FOREMOMENTSTHATMATTER', 337, 707)
  ctx.fillStyle = '#427a39'
  ctx.font = 'bold 15px sans-serif'
  ctx.fillText('GOOD COFFEE ? BETTER DAYS', 337, 740)
}
export function CampaignPosterBoard() {
  const material = useRef(null)
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 600
    canvas.height = 800
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    drawCampaignPoster(ctx)
    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    const posterMaterial = material.current
    posterMaterial.map = texture
    posterMaterial.needsUpdate = true
    return () => {
      posterMaterial.map = null
      texture.dispose()
    }
  }, [])
  return (
    <group position={[0.5, 0.05, 5.94]}>
      <B p={[0, 0.055, 0]} s={[1.02, 0.11, 0.32]} c="#161719" />
      <B p={[0, 0.81, 0]} s={[0.96, 1.6, 0.14]} c="#191a1d" rg={0.42} />
      <B p={[0, 0.91, 0.071]} s={[0.88, 1.26, 0.018]} c="#35373a" rg={0.35} />
      <mesh position={[0, 0.91, 0.082]}>
        <planeGeometry args={[0.84, 1.12]} />
        <meshBasicMaterial ref={material} toneMapped={false} />
      </mesh>
      <B p={[0, 0.19, 0.073]} s={[0.88, 0.13, 0.018]} c="#232528" />
    </group>
  )
}
export function CampaignWindowDisplay() {
  const cupMaterial = useRef(null)
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 640
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = '#427a39'
    ctx.beginPath()
    ctx.ellipse(256, 567, 132, 24, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#d9dfd0'
    ctx.beginPath()
    ctx.moveTo(139, 142)
    ctx.lineTo(373, 142)
    ctx.lineTo(339, 529)
    ctx.quadraticCurveTo(256, 565, 173, 529)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#f6f3e9'
    ctx.fillRect(127, 116, 258, 42)
    ctx.fillStyle = '#427a39'
    ctx.fillRect(153, 96, 206, 25)
    ctx.fillStyle = '#6d503b'
    ctx.fillRect(180, 204, 155, 3)
    ctx.fillStyle = '#427a39'
    ctx.textAlign = 'center'
    ctx.font = 'bold 37px sans-serif'
    ctx.fillText('fore', 256, 264)
    ctx.font = 'bold 34px sans-serif'
    ctx.fillText('Sip fore,', 256, 329)
    ctx.fillStyle = '#fffdf5'
    ctx.fillText('smile more', 256, 371)
    ctx.fillStyle = '#c99863'
    ctx.font = 'bold 21px sans-serif'
    ctx.fillText('Share your moment', 256, 420)
    ctx.fillStyle = '#ffce00'
    ctx.beginPath()
    ctx.arc(83, 219, 42, 0, Math.PI * 2)
    ctx.arc(426, 319, 31, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#252525'
    ctx.lineWidth = 5
    for (const [x, y, radius] of [[83, 219, 42], [426, 319, 31]]) {
      ctx.beginPath()
      ctx.arc(x, y - 5, 3.5, 0, Math.PI * 2)
      ctx.arc(x + 13, y - 5, 3.5, 0, Math.PI * 2)
      ctx.fillStyle = '#252525'
      ctx.fill()
      ctx.beginPath()
      ctx.arc(x + 6, y, radius * 0.42, 0.2, Math.PI - 0.2)
      ctx.stroke()
    }
    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    const material = cupMaterial.current
    material.map = texture
    material.needsUpdate = true
    return () => {
      material.map = null
      texture.dispose()
    }
  }, [])
  return (
    <group position={[0, 0, 4.012]}>
      <Text position={[-3.75, 2.36, 0]} fontSize={0.11} color="#427a39" anchorX="center" anchorY="middle" letterSpacing={0.02}>
        SHARE YOUR MOMENT
      </Text>
      <mesh position={[-3.75, 1.57, 0]}>
        <planeGeometry args={[0.68, 0.85]} />
        <meshBasicMaterial ref={cupMaterial} transparent toneMapped={false} />
      </mesh>
      <Text position={[-3.75, 1.0, 0]} fontSize={0.067} color="#51473a" anchorX="center" anchorY="middle">
        #ForeMomentsThatMatter
      </Text>
    </group>
  )
}

export function CampaignPhotoSpot() {
  return (
    <group position={[1.83, 0, 3.5]}>
      <B p={[0, 1.2, 0]} s={[1.08, 2.4, 0.12]} c="#427a39" rg={0.55} />
      <B p={[0, 1.22, 0.07]} s={[0.96, 2.22, 0.04]} c="#f5f0e5" />
      <B p={[0, 1.18, 0.1]} s={[0.82, 1.42, 0.025]} c="#d9dfd0" rg={0.18} m={0.55} />
      <B p={[0, 2.24, 0.13]} s={[0.88, 0.035, 0.035]} c="#ffce00" e="#ffce00" ei={0.7} />
      <B p={[-0.43, 1.2, 0.13]} s={[0.035, 2.12, 0.035]} c="#ffce00" e="#ffce00" ei={0.7} />
      <B p={[0.43, 1.2, 0.13]} s={[0.035, 2.12, 0.035]} c="#ffce00" e="#ffce00" ei={0.7} />
      <Text position={[0, 2.03, 0.16]} fontSize={0.105} color="#427a39" anchorX="center" anchorY="middle">
        YOUR LITTLE MOMENT
      </Text>
      <mesh position={[0, 1.48, 0.16]}>
        <circleGeometry args={[0.31, 40]} />
        <meshBasicMaterial color="#ffce00" />
      </mesh>
      <Text position={[0, 1.49, 0.17]} fontSize={0.3} color="#202020" anchorX="center" anchorY="middle">
        ☺
      </Text>
      <Text position={[0, 0.93, 0.17]} fontSize={0.125} color="#427a39" anchorX="center" anchorY="middle">
        SIP FORE,
      </Text>
      <Text position={[0, 0.75, 0.17]} fontSize={0.125} color="#427a39" anchorX="center" anchorY="middle">
        SMILE MORE
      </Text>
      <Text position={[0, 0.48, 0.17]} fontSize={0.075} color="#51473a" anchorX="center" anchorY="middle">
        TAKE A SELFIE • SHARE YOUR SMILE
      </Text>
      <B p={[-0.24, 0.25, 0.09]} s={[0.035, 0.5, 0.035]} c="#202020" />
      <B p={[0.24, 0.25, 0.09]} s={[0.035, 0.5, 0.035]} c="#202020" />
      <B p={[0, 0.02, 0.09]} s={[0.51, 0.035, 0.035]} c="#202020" />
    </group>
  )
}

