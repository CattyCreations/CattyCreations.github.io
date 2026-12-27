import { useEffect, useRef, useState } from 'react'
import FallingStars from './FallingStars'
import './studio.css'

const stickerGroups = [
  {
    name: 'Florals',
    stickers: [
      ['🌷', 'Tulip'], ['🌼', 'Daisy'], ['🌻', 'Sunflower'], ['🌹', 'Rose'],
      ['🌸', 'Cherry blossom'], ['🪻', 'Lavender'], ['🌺', 'Hibiscus'], ['💐', 'Bouquet'],
      ['🌿', 'Leaf'], ['🍃', 'Sprig'], ['🍄', 'Mushroom'], ['🪷', 'Lotus'],
    ],
  },
  {
    name: 'Cute',
    stickers: [
      ['🐈', 'Cat'], ['🐈‍⬛', 'Black cat'], ['🐻', 'Bear'], ['🐰', 'Bunny'],
      ['🦋', 'Butterfly'], ['🐝', 'Bumblebee'], ['🐞', 'Ladybug'], ['🐸', 'Frog'],
      ['🦊', 'Fox'], ['🐼', 'Panda'], ['🐣', 'Chick'], ['🐌', 'Snail'],
    ],
  },
  {
    name: 'Celestial',
    stickers: [
      ['🌙', 'Moon'], ['⭐', 'Star'], ['✨', 'Sparkles'], ['☀️', 'Sun'],
      ['🌈', 'Rainbow'], ['☁️', 'Cloud'], ['🪐', 'Saturn'], ['💫', 'Shooting star'],
      ['🌟', 'Glowing star'], ['🌌', 'Galaxy'], ['🔮', 'Crystal ball'], ['🧿', 'Evil eye'],
    ],
  },
  {
    name: 'Sweet things',
    stickers: [
      ['🍓', 'Strawberry'], ['🍒', 'Cherries'], ['🍋', 'Lemon'], ['🍑', 'Peach'],
      ['🍰', 'Cake'], ['🧁', 'Cupcake'], ['🍪', 'Cookie'], ['🍯', 'Honey'],
      ['☕', 'Coffee'], ['🫖', 'Teapot'], ['🍵', 'Tea'], ['🍩', 'Doughnut'],
    ],
  },
  {
    name: 'Little details',
    stickers: [
      ['💖', 'Heart'], ['🩷', 'Pink heart'], ['🎀', 'Bow'], ['🧸', 'Teddy'],
      ['📚', 'Books'], ['🕯️', 'Candle'], ['🪡', 'Needle and thread'], ['🧶', 'Yarn'],
      ['🪞', 'Mirror'], ['🪄', 'Magic wand'], ['💌', 'Love letter'], ['🎁', 'Gift'],
    ],
  },
  {
    name: 'Christmas',
    stickers: [
      ['⛄', 'Snowman', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><circle cx="64" cy="78" r="34" fill="#fff9ef" stroke="#a9c5cf" stroke-width="4"/><circle cx="64" cy="38" r="24" fill="#fff9ef" stroke="#a9c5cf" stroke-width="4"/><circle cx="56" cy="34" r="3" fill="#4a4847"/><circle cx="72" cy="34" r="3" fill="#4a4847"/><path d="m64 38 18 7-18 6z" fill="#df8a56"/><circle cx="64" cy="70" r="4" fill="#4a4847"/><circle cx="64" cy="86" r="4" fill="#4a4847"/><path d="M45 15h38v10H45z" fill="#4a4847"/><path d="M51 15V8h26v7" fill="#5b5a58"/><path d="m42 72-20-12m64 12 20-12" fill="none" stroke="#9a704f" stroke-width="6" stroke-linecap="round"/><path d="M44 94c12 8 28 8 40 0" fill="none" stroke="#c95a55" stroke-width="7" stroke-linecap="round"/></svg>`],
      ['🍃', 'Holly sprig', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M22 104Q56 67 104 25" fill="none" stroke="#527b4c" stroke-width="7" stroke-linecap="round"/><path d="M35 88Q18 89 15 72q13 1 17-11 13 8 23 0 3 19-20 27Zm28-25Q43 60 49 43q12 7 21-1 9 13 21 9-5 18-28 12Zm28-28Q77 29 86 13q10 9 21 3 7 15 19 14-8 17-35 5Z" fill="#4d8754"/><circle cx="67" cy="89" r="10" fill="#c94d50"/><circle cx="86" cy="79" r="10" fill="#d65b53"/><circle cx="76" cy="68" r="10" fill="#b83d47"/><path d="m71 98 9 8m-9-8-10 2" stroke="#527b4c" stroke-width="3" stroke-linecap="round"/></svg>`],
      ['❄️', 'Snowflake', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128" fill="none" stroke="#72a9c5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M64 14v100M21 39l86 50M21 89l86-50M64 14l-11 12m11-12 11 12M64 114l-11-12m11 12 11-12M21 39l16 1m-16-1 5 15m77 35-5-15m5 15-16-1M21 89l5-15m-5 15 16-1m61-49-16 1m16-1-5 15"/></svg>`],
      ['🍬', 'Candy cane', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M43 112V49a22 22 0 1 1 44 0v8" fill="none" stroke="#fff9f0" stroke-width="24" stroke-linecap="round"/><path d="M43 112V49a22 22 0 1 1 44 0v8" fill="none" stroke="#d95356" stroke-width="13" stroke-linecap="round" stroke-dasharray="15 18"/></svg>`],
      ['🔔', 'Jingle bell', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M47 29a17 17 0 0 1 34 0" fill="none" stroke="#d59d3c" stroke-width="8"/><path d="M64 24c-25 0-34 20-34 47 0 15-8 21-12 26h92c-4-5-12-11-12-26 0-27-9-47-34-47Z" fill="#e5b34d" stroke="#c28c2d" stroke-width="5" stroke-linejoin="round"/><path d="M49 101a15 15 0 0 0 30 0" fill="#c78e32"/><path d="M48 42c-8 10-9 22-9 34" fill="none" stroke="#f8dfa0" stroke-width="5" stroke-linecap="round"/></svg>`],
      ['🎁', 'Ribbon gift', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M20 53h88v62H20z" fill="#c95657"/><path d="M16 42h96v20H16z" fill="#e27670"/><path d="M56 42h16v73H56z" fill="#f3d37a"/><path d="M64 43C36 41 36 13 49 14c12 1 15 18 15 29Zm0 0c28-2 28-30 15-29-12 1-15 18-15 29Z" fill="none" stroke="#f3d37a" stroke-width="9" stroke-linecap="round"/></svg>`],
      ['🍪', 'Gingerbread friend', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M50 24a14 14 0 1 1 28 0c0 5-2 9-5 12l18 13a13 13 0 1 1-12 22l-5-4v24a13 13 0 1 1-26 0V67l-5 4a13 13 0 1 1-12-22l18-13c-3-3-5-7-5-12Z" fill="#bd8051" stroke="#9e613d" stroke-width="4"/><circle cx="54" cy="25" r="3" fill="#fff5df"/><circle cx="74" cy="25" r="3" fill="#fff5df"/><path d="M56 42q8 7 16 0M64 59v2m0 14v2m0 14v2" fill="none" stroke="#fff5df" stroke-width="5" stroke-linecap="round"/><path d="M53 105q11 8 22 0" fill="none" stroke="#fff5df" stroke-width="5" stroke-linecap="round"/></svg>`],
      ['🧦', 'Christmas stocking', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M44 21h49v60c0 19 20 20 18 34-2 15-34 16-52 8-17-8-26-22-15-40z" fill="#c95358"/><path d="M44 21h49v19H44z" fill="#fff4e8"/><path d="M54 82c-7 13-7 22-1 31" fill="none" stroke="#e9867b" stroke-width="7" stroke-linecap="round"/><path d="M70 18a10 10 0 1 1 20 0" fill="none" stroke="#9f694a" stroke-width="5"/></svg>`],
      ['🦌', 'Reindeer', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M44 48 32 22l-15-8m15 8-2 16M84 48l12-26 15-8m-15 8 2 16" fill="none" stroke="#956744" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 37c-24 0-37 18-34 44 2 22 15 35 34 35s32-13 34-35c3-26-10-44-34-44Z" fill="#bd8a60"/><ellipse cx="64" cy="91" rx="22" ry="15" fill="#f2d5b5"/><circle cx="52" cy="70" r="4" fill="#382a27"/><circle cx="76" cy="70" r="4" fill="#382a27"/><circle cx="64" cy="87" r="7" fill="#c85156"/></svg>`],
      ['🌟', 'Christmas star', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="m64 10 14 34 36 2-28 23 9 35-31-20-31 20 9-35-28-23 36-2z" fill="#f0c85e" stroke="#d7a840" stroke-width="4" stroke-linejoin="round"/><path d="m64 25 8 27 28 2-22 17 7 27-21-16-21 16 7-27-22-17 28-2z" fill="#ffe59a"/></svg>`],
      ['🕯️', 'Holiday candle', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M64 13c-2 14-14 18-10 30 5 12 20 8 20-3 8 11 5 20-1 25H55c-12-9-8-24 1-34 7-7 8-12 8-18Z" fill="#efa94c"/><rect x="39" y="59" width="50" height="55" rx="4" fill="#d96e70"/><path d="M39 72h50v8H39z" fill="#f4d18c"/><path d="M32 113h64" stroke="#9a644a" stroke-width="7" stroke-linecap="round"/><path d="M54 90h20" stroke="#f6c1a8" stroke-width="5" stroke-linecap="round"/></svg>`],
      ['❄️', 'Snow globe', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M64 13a43 43 0 0 0-43 43c0 18 10 31 22 40h42c12-9 22-22 22-40a43 43 0 0 0-43-43Z" fill="#d9eef2" stroke="#78a9b5" stroke-width="5"/><rect x="37" y="94" width="54" height="18" rx="4" fill="#a96350"/><path d="M48 82h32v12H48z" fill="#c57b5c"/><path d="M64 43 68 53l11 1-8 7 3 11-10-6-10 6 3-11-8-7 11-1z" fill="#e5b84f"/><circle cx="41" cy="50" r="3" fill="#fff"/><circle cx="86" cy="40" r="3" fill="#fff"/><circle cx="84" cy="72" r="3" fill="#fff"/><circle cx="47" cy="70" r="2" fill="#fff"/></svg>`],
      ['🌿', 'Mistletoe', `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><path d="M64 104V43m0 28C50 52 38 39 23 34m41 52c14-17 27-27 44-32" fill="none" stroke="#5d8050" stroke-width="5" stroke-linecap="round"/><ellipse cx="34" cy="38" rx="12" ry="22" transform="rotate(-48 34 38)" fill="#8dab72"/><ellipse cx="52" cy="55" rx="11" ry="20" transform="rotate(-42 52 55)" fill="#739765"/><ellipse cx="91" cy="60" rx="12" ry="22" transform="rotate(48 91 60)" fill="#8dab72"/><ellipse cx="75" cy="78" rx="11" ry="20" transform="rotate(42 75 78)" fill="#739765"/><circle cx="54" cy="90" r="9" fill="#f2e9da"/><circle cx="74" cy="92" r="9" fill="#fff4e7"/><path d="m55 19 9 8 9-8m-18 0 2-9m16 9-2-9" fill="none" stroke="#c95e59" stroke-width="4" stroke-linecap="round"/></svg>`],
    ],
  },
]

const toInches = (centimeters) => centimeters / 2.54
const presets = {
  '11 oz mug wrap': { width: toInches(21.6), height: toInches(8.9) },
  '16 oz tumbler wrap': { width: toInches(25), height: toInches(11) },
  'Mason jar tumbler': { width: 10, height: 4.5 },
  'Square sticker sheet': { width: 8, height: 8 },
}

const allStickers = stickerGroups.flatMap((group) =>
  group.stickers.map(([emoji, name]) => ({ emoji, name, category: group.name }))
)
const clamp = (value, min, max) => Math.min(Math.max(value, min), max)
const toCentimeters = (inches) => Number((inches * 2.54).toFixed(1))

const sanitizeSvg = (source) => {
  const document = new DOMParser().parseFromString(source, 'image/svg+xml')
  const root = document.documentElement
  const blockedElements = new Set(['script', 'foreignobject', 'iframe', 'object', 'embed', 'audio', 'video', 'link', 'animate', 'animatemotion', 'animatetransform', 'set'])

  if (document.doctype || !root || root.localName !== 'svg' || root.namespaceURI !== 'http://www.w3.org/2000/svg' || document.querySelector('parsererror')) {
    throw new Error('Choose a valid SVG file.')
  }

  if ([...document.childNodes].some((node) => node.nodeType === Node.PROCESSING_INSTRUCTION_NODE)) {
    throw new Error('This SVG contains unsupported instructions.')
  }

  const elements = [root, ...root.querySelectorAll('*')]
  for (const element of elements) {
    if (blockedElements.has(element.localName.toLowerCase())) {
      throw new Error('This SVG contains unsupported or unsafe content.')
    }

    for (const attribute of element.attributes) {
      const name = attribute.name.toLowerCase()
      const localName = attribute.localName.toLowerCase()
      const value = attribute.value.trim()
      if (name.startsWith('on') || name === 'xml:base') {
        throw new Error('This SVG contains unsupported or unsafe content.')
      }
      if ((localName === 'href' || localName === 'src') && !value.startsWith('#')) {
        const isEmbeddedPng = element.localName === 'image'
          && localName === 'href'
          && /^data:image\/png;base64,[a-z0-9+/]+={0,2}$/i.test(value)
        if (!isEmbeddedPng) throw new Error('SVG stickers cannot link to external files.')
      }
      if (/url\(([^)]*)\)/gi.test(value)) {
        const urls = value.matchAll(/url\(([^)]*)\)/gi)
        for (const match of urls) {
          const target = match[1].trim().replace(/^['"]|['"]$/g, '')
          if (!target.startsWith('#')) {
            throw new Error('SVG stickers cannot load external files.')
          }
        }
      }
      if (/@import|expression\s*\(/i.test(value)) {
        throw new Error('This SVG contains unsupported or unsafe content.')
      }
    }
  }

  for (const style of root.querySelectorAll('style')) {
    const css = style.textContent || ''
    if (/@import|url\((?!\s*['"]?#)/i.test(css) || /expression\s*\(/i.test(css)) {
      throw new Error('SVG stickers cannot load external files.')
    }
  }

  return new XMLSerializer().serializeToString(root)
}

const loadSvgImage = (source) => new Promise((resolve, reject) => {
  const image = new Image()
  image.onload = () => resolve(image)
  image.onerror = () => reject(new Error('Your SVG could not be opened as an image.'))
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`
})

const colorDistance = (pixels, first, second) => {
  const red = pixels[first] - pixels[second]
  const green = pixels[first + 1] - pixels[second + 1]
  const blue = pixels[first + 2] - pixels[second + 2]
  return Math.sqrt(red * red + green * green + blue * blue)
}

const pngToSvg = async (file) => {
  const buffer = await file.arrayBuffer()
  const signature = new Uint8Array(buffer, 0, Math.min(buffer.byteLength, 8))
  const validSignature = [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => signature[index] === byte)
  if (!validSignature) {
    throw new Error('This PNG does not look valid. Choose a working PNG image and try again.')
  }

  let bitmap
  try {
    bitmap = await createImageBitmap(new Blob([buffer], { type: 'image/png' }))
  } catch {
    throw new Error('This PNG could not be decoded. It may be damaged or use an unsupported format.')
  }

  const { width, height } = bitmap
  if (!width || !height || width > 12000 || height > 12000 || width * height > 8000000) {
    bitmap.close()
    throw new Error('This PNG has unsupported dimensions. Use an image under 8 megapixels.')
  }

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) {
    bitmap.close()
    throw new Error('Your browser could not process this PNG. Please try another browser.')
  }

  context.drawImage(bitmap, 0, 0)
  bitmap.close()

  const wrapPngAsSvg = () => {
    const pngData = canvas.toDataURL('image/png')
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><image width="${width}" height="${height}" href="${pngData}"/></svg>`
  }

  let backgroundRemoved = false
  try {
    const imageData = context.getImageData(0, 0, width, height)
    const { data } = imageData
    const corners = [0, (width - 1) * 4, (height - 1) * width * 4, (height * width - 1) * 4]
    const opaqueCorners = corners.filter((index) => data[index + 3] >= 250)
    if (opaqueCorners.length === 0) {
      return { svg: wrapPngAsSvg(), backgroundRemoved: false }
    }

    let bestColor
    let bestCount = 0
    for (const candidate of opaqueCorners) {
      const matchingCorners = opaqueCorners.filter((corner) => colorDistance(data, candidate, corner) <= 48)
      if (matchingCorners.length > bestCount) {
        bestCount = matchingCorners.length
        bestColor = candidate
      }
    }
    if (bestCount < 2) {
      throw new Error('Could not identify a consistent background. Use a PNG with a solid background or existing transparency.')
    }

    const background = [data[bestColor], data[bestColor + 1], data[bestColor + 2]]
    const visited = new Uint8Array(width * height)
    const queue = new Uint32Array(width * height)
    let head = 0
    let tail = 0
    const addPixel = (pixel) => {
      if (visited[pixel]) return
      const index = pixel * 4
      if (data[index + 3] === 0) return
      const red = data[index] - background[0]
      const green = data[index + 1] - background[1]
      const blue = data[index + 2] - background[2]
      if (Math.sqrt(red * red + green * green + blue * blue) > 76) return
      visited[pixel] = 1
      queue[tail++] = pixel
    }

    for (let x = 0; x < width; x += 1) {
      addPixel(x)
      addPixel((height - 1) * width + x)
    }
    for (let y = 1; y < height - 1; y += 1) {
      addPixel(y * width)
      addPixel(y * width + width - 1)
    }

    while (head < tail) {
      const pixel = queue[head++]
      const x = pixel % width
      const y = Math.floor(pixel / width)
      const index = pixel * 4
      const red = data[index] - background[0]
      const green = data[index + 1] - background[1]
      const blue = data[index + 2] - background[2]
      const distance = Math.sqrt(red * red + green * green + blue * blue)
      const edgeFade = Math.max(0, Math.min(1, (distance - 20) / 56))
      data[index + 3] = Math.round(data[index + 3] * edgeFade)
      backgroundRemoved ||= data[index + 3] === 0

      if (x > 0) addPixel(pixel - 1)
      if (x + 1 < width) addPixel(pixel + 1)
      if (y > 0) addPixel(pixel - width)
      if (y + 1 < height) addPixel(pixel + width)
    }

    context.putImageData(imageData, 0, 0)
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Could not identify')) throw error
    if (error instanceof DOMException && error.name === 'SecurityError') {
      throw new Error('This PNG could not be processed safely. Please try another image.')
    }
    throw error
  }

  return { svg: wrapPngAsSvg(), backgroundRemoved }
}

function Studio() {
  const [activeGroup, setActiveGroup] = useState('Florals')
  const [preset, setPreset] = useState('11 oz mug wrap')
  const [width, setWidth] = useState(presets['11 oz mug wrap'].width)
  const [height, setHeight] = useState(presets['11 oz mug wrap'].height)
  const [objects, setObjects] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [text, setText] = useState('')
  const [textColor, setTextColor] = useState('#8d5e4d')
  const [message, setMessage] = useState('')
  const [uploadError, setUploadError] = useState('')
  const canvasRef = useRef(null)
  const svgInputRef = useRef(null)
  const dragRef = useRef(null)
  const selected = objects.find((object) => object.id === selectedId)
  const aspectRatio = width / height
  const previewWidth = 1000
  const previewHeight = Math.round(previewWidth / aspectRatio)

  useEffect(() => {
    document.title = 'Design Studio | Catty Creations'
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    canvas.width = previewWidth
    canvas.height = previewHeight
    context.clearRect(0, 0, previewWidth, previewHeight)

    objects.forEach((object) => {
      const x = object.x * previewWidth
      const y = object.y * previewHeight
      const fontSize = object.size * previewWidth

      context.save()
      context.translate(x, y)
      context.rotate((object.rotation * Math.PI) / 180)
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      let boxWidth
      let boxHeight
      if (object.image) {
        const imageAspect = object.image.naturalWidth / object.image.naturalHeight
        const imageWidth = imageAspect >= 1 ? fontSize : fontSize * imageAspect
        const imageHeight = imageAspect >= 1 ? fontSize / imageAspect : fontSize
        context.drawImage(object.image, -imageWidth / 2, -imageHeight / 2, imageWidth, imageHeight)
        boxWidth = imageWidth + 22
        boxHeight = imageHeight + 22
      } else {
        context.font = `${fontSize}px ${object.type === 'text' ? 'Georgia, serif' : '"Apple Color Emoji", "Segoe UI Emoji", sans-serif'}`
        context.fillStyle = object.color || '#2a1f1a'
        if (object.type === 'text') {
          context.fillText(object.value, 0, 0, previewWidth * 0.8)
        } else {
          context.fillText(object.value, 0, 0)
        }

        const bounds = context.measureText(object.value)
        boxWidth = Math.max(bounds.width, fontSize) + 22
        boxHeight = fontSize + 22
      }

      if (object.id === selectedId) {
        context.strokeStyle = '#b96f52'
        context.lineWidth = 3
        context.setLineDash([9, 7])
        context.strokeRect(-boxWidth / 2, -boxHeight / 2, boxWidth, boxHeight)
      }
      context.restore()
    })
  }, [objects, selectedId, previewHeight])

  const addSticker = async (sticker) => {
    let image
    if (sticker.svg) {
      try {
        image = await loadSvgImage(sanitizeSvg(sticker.svg))
      } catch (error) {
        setUploadError(error instanceof Error ? error.message : 'The SVG sticker could not be opened.')
        return
      }
    }

    const id = crypto.randomUUID()
    const index = objects.length
    setObjects((current) => [...current, {
      id,
      type: 'sticker',
      value: sticker.emoji,
      name: sticker.name,
      image,
      x: clamp(0.5 + ((index % 5) - 2) * 0.08, 0.12, 0.88),
      y: clamp(0.5 + (Math.floor(index / 5) % 3 - 1) * 0.12, 0.12, 0.88),
      size: 0.12,
      rotation: 0,
    }])
    setSelectedId(id)
    setMessage('')
  }

  const handleSvgUpload = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const extension = file.name.split('.').pop().toLowerCase()
      if (!['svg', 'png'].includes(extension) || file.size > 5 * 1024 * 1024) {
        throw new Error('Choose an SVG or PNG file smaller than 5 MB.')
      }
      const pngResult = extension === 'png' ? await pngToSvg(file) : null
      const svg = pngResult ? pngResult.svg : await file.text()
      const image = await loadSvgImage(sanitizeSvg(svg))
      const id = crypto.randomUUID()
      const name = file.name.replace(/\.(svg|png)$/i, '') || 'Custom sticker'
      const index = objects.length
      setObjects((current) => [...current, {
        id,
        type: 'sticker',
        value: name,
        name,
        image,
        x: clamp(0.5 + ((index % 5) - 2) * 0.08, 0.12, 0.88),
        y: clamp(0.5 + (Math.floor(index / 5) % 3 - 1) * 0.12, 0.12, 0.88),
        size: 0.16,
        rotation: 0,
      }])
      setSelectedId(id)
      setUploadError('')
      setMessage(pngResult
        ? pngResult.backgroundRemoved
          ? 'PNG background removed and converted to an SVG sticker.'
          : 'PNG already had transparency; converted to an SVG sticker.'
        : '')
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'The SVG could not be uploaded.')
    }
  }

  const addText = (event) => {
    event.preventDefault()
    const value = text.trim()
    if (!value) return
    const id = crypto.randomUUID()
    setObjects((current) => [...current, {
      id,
      type: 'text',
      value,
      name: value,
      x: 0.5,
      y: 0.5,
      size: 0.07,
      rotation: 0,
      color: textColor,
    }])
    setSelectedId(id)
    setText('')
  }

  const updateSelected = (changes) => {
    setObjects((current) => current.map((object) =>
      object.id === selectedId ? { ...object, ...changes } : object
    ))
  }

  const handlePointerDown = (event) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    const hit = [...objects].reverse().find((object) => {
      const dx = (object.x - x) * aspectRatio
      const dy = object.y - y
      return Math.hypot(dx, dy) < Math.max(object.size / 2, 0.045)
    })

    setSelectedId(hit?.id || null)
    if (hit) {
      dragRef.current = { id: hit.id, pointerId: event.pointerId }
      event.currentTarget.setPointerCapture(event.pointerId)
    }
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return
    const rect = canvasRef.current.getBoundingClientRect()
    const x = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    const y = clamp((event.clientY - rect.top) / rect.height, 0, 1)
    setObjects((current) => current.map((object) =>
      object.id === dragRef.current.id ? { ...object, x, y } : object
    ))
  }

  const handleExport = () => {
    const output = document.createElement('canvas')
    output.width = Math.round(width * 300)
    output.height = Math.round(height * 300)
    const context = output.getContext('2d')
    if (!context) {
      setMessage('Your browser could not create the PNG. Please try another browser.')
      return
    }

    objects.forEach((object) => {
      context.save()
      context.translate(object.x * output.width, object.y * output.height)
      context.rotate((object.rotation * Math.PI) / 180)
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      const size = Math.max(1, Math.round(object.size * output.width))
      if (object.image) {
        const imageAspect = object.image.naturalWidth / object.image.naturalHeight
        const imageWidth = imageAspect >= 1 ? size : size * imageAspect
        const imageHeight = imageAspect >= 1 ? size / imageAspect : size
        context.drawImage(object.image, -imageWidth / 2, -imageHeight / 2, imageWidth, imageHeight)
      } else {
        context.font = `${size}px ${object.type === 'text' ? 'Georgia, serif' : '"Apple Color Emoji", "Segoe UI Emoji", sans-serif'}`
        context.fillStyle = object.color || '#2a1f1a'
        context.fillText(object.value, 0, 0, output.width * 0.8)
      }
      context.restore()
    })

    output.toBlob((blob) => {
      if (!blob) {
        setMessage('The PNG could not be exported. Please try again.')
        return
      }
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `catty-studio-${toCentimeters(width)}x${toCentimeters(height)}cm-300dpi.png`
      link.click()
      URL.revokeObjectURL(url)
      setMessage('Your transparent PNG is ready to print.')
    }, 'image/png')
  }

  const changePreset = (value) => {
    setPreset(value)
    if (value !== 'Custom size') {
      setWidth(presets[value].width)
      setHeight(presets[value].height)
    }
  }

  return (
    <>
      <FallingStars />
      <main className="studio-page">
      <header className="studio-topbar">
        <a className="studio-brand" href="/" aria-label="Catty Creations home">
          <span className="studio-brand-mark" aria-hidden="true">c</span>
          <span>Catty Creations <span className="studio-brand-divider">/</span> <strong>Studio</strong></span>
        </a>
        <a className="studio-back-link" href="/">Back to shop <span aria-hidden="true">↗</span></a>
      </header>

      <section className="studio-intro">
        <div>
          <p className="studio-eyebrow">YOUR LITTLE PRINT STUDIO</p>
          <h1>Make it yours<span>.</span></h1>
          <p className="studio-intro-copy">Mix, move and make a mug-wrap design that feels like you.</p>
        </div>
        <div className="studio-print-note">
          <span className="studio-print-icon" aria-hidden="true">✳</span>
          <span><strong>Print ready</strong><br />Transparent PNG · 300 DPI</span>
        </div>
      </section>

      <div className="studio-workspace">
        <aside className="studio-panel studio-sticker-panel">
          <div className="studio-panel-heading">
            <div><span className="studio-step">01</span><h2>Pick your stickers</h2></div>
            <span className="studio-count">{allStickers.length} designs</span>
          </div>
          <div className="studio-category-list" aria-label="Sticker categories">
            {stickerGroups.map((group) => (
              <button
                className={activeGroup === group.name ? 'studio-category active' : 'studio-category'}
                key={group.name}
                onClick={() => setActiveGroup(group.name)}
                type="button"
              >
                {group.name}
              </button>
            ))}
          </div>
          <div className="studio-sticker-grid">
            {stickerGroups.find((group) => group.name === activeGroup).stickers.map(([emoji, name, svg]) => (
              <button
                className="studio-sticker"
                key={name}
                onClick={() => addSticker({ emoji, name, svg })}
                type="button"
                aria-label={`Add ${name} sticker`}
                title={`Add ${name}`}
              >
                <span aria-hidden="true">{emoji}</span>
                <small>{name}</small>
              </button>
            ))}
          </div>
          <div className="studio-upload-control">
            <input
              ref={svgInputRef}
              className="studio-file-input"
              type="file"
              accept=".svg,image/svg+xml,.png,image/png"
              onChange={handleSvgUpload}
              aria-label="Upload a custom SVG or PNG sticker"
            />
            <button
              className="studio-upload-button"
              type="button"
              onClick={() => svgInputRef.current?.click()}
            >
              <span aria-hidden="true">＋</span> Upload SVG or PNG
            </button>
            <small>SVG or PNG · up to 5 MB</small>
            {uploadError && <p className="studio-upload-error" role="alert">{uploadError}</p>}
          </div>
          <p className="studio-hint">Tap a sticker to add it. Drag it around on your design.</p>
        </aside>

        <section className="studio-editor-column" aria-label="Design editor">
          <div className="studio-editor-toolbar">
            <div><span className="studio-step">02</span><h2>Your design</h2></div>
            <div className="studio-canvas-actions">
              <span className="studio-transparent-label"><i aria-hidden="true" /> Transparent</span>
              <button
                className="studio-clear-button"
                type="button"
                onClick={() => {
                  setObjects([])
                  setSelectedId(null)
                  setMessage('')
                }}
                disabled={objects.length === 0}
              >
                Clear
              </button>
            </div>
          </div>
          <div className="studio-canvas-frame">
            <canvas
              ref={canvasRef}
              className="studio-canvas"
              style={{ aspectRatio: `${aspectRatio}` }}
              aria-label="Design preview. Drag stickers to arrange them."
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={() => { dragRef.current = null }}
              onPointerCancel={() => { dragRef.current = null }}
            />
            {objects.length === 0 && (
              <div className="studio-empty-hint" aria-hidden="true">
                <span>✦</span><p>Your design goes here</p>
                <small>Start with a sticker or add your own words</small>
              </div>
            )}
          </div>
          <div className="studio-canvas-footer">
            <span>PNG has a transparent background</span>
            <span>{Math.round(width * 300)} × {Math.round(height * 300)} px</span>
          </div>
          {selected && (
            <div className="studio-selected-controls">
              <strong>{selected.name}</strong>
              <label>
                Size
                <input
                  type="range"
                  min="0.04"
                  max="0.3"
                  step="0.01"
                  value={selected.size}
                  onChange={(event) => updateSelected({ size: Number(event.target.value) })}
                  aria-label="Selected design element size"
                />
              </label>
              <label>
                Turn
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="1"
                  value={selected.rotation}
                  onChange={(event) => updateSelected({ rotation: Number(event.target.value) })}
                  aria-label="Selected design element rotation"
                />
              </label>
              <button
                className="studio-remove-button"
                type="button"
                onClick={() => {
                  setObjects((current) => current.filter((object) => object.id !== selectedId))
                  setSelectedId(null)
                }}
              >
                Remove
              </button>
            </div>
          )}
        </section>

        <aside className="studio-panel studio-options-panel">
          <div className="studio-panel-heading">
            <div><span className="studio-step">03</span><h2>Make it personal</h2></div>
          </div>
          <form className="studio-text-form" onSubmit={addText}>
            <label htmlFor="studio-text">Add your own text</label>
            <div className="studio-text-row">
              <input
                id="studio-text"
                type="text"
                maxLength="36"
                placeholder="A little note..."
                value={text}
                onChange={(event) => setText(event.target.value)}
              />
              <button type="submit" disabled={!text.trim()} aria-label="Add text to design">+</button>
            </div>
            <span className="studio-color-label">Text colour</span>
            <div className="studio-color-row">
              {[
                ['#8d5e4d', 'Terracotta'],
                ['#594c6d', 'Lavender'],
                ['#55765b', 'Sage'],
                ['#d27676', 'Rose'],
                ['#2a1f1a', 'Espresso'],
              ].map(([color, name]) => (
                <button
                  key={color}
                  className={textColor === color ? 'studio-color-swatch selected' : 'studio-color-swatch'}
                  type="button"
                  style={{ backgroundColor: color }}
                  onClick={() => setTextColor(color)}
                  aria-label={`${name} text colour`}
                  aria-pressed={textColor === color}
                />
              ))}
            </div>
          </form>

          <div className="studio-divider" />

          <div className="studio-size-controls">
            <label htmlFor="studio-preset">Artwork size</label>
            <select id="studio-preset" value={preset} onChange={(event) => changePreset(event.target.value)}>
              {Object.keys(presets).map((name) => <option key={name}>{name}</option>)}
              <option>Custom size</option>
            </select>
            <div className="studio-dimensions">
              <label>
                Width <span>cm</span>
                <input
                  type="number"
                  min="2.5"
                  max="35.6"
                  step="0.1"
                  value={toCentimeters(width)}
                  onChange={(event) => {
                    setPreset('Custom size')
                    setWidth(clamp((Number(event.target.value) || 2.54) / 2.54, 1, 14))
                  }}
                  aria-label="Artwork width in centimeters"
                />
              </label>
              <span className="studio-dimensions-times">×</span>
              <label>
                Height <span>cm</span>
                <input
                  type="number"
                  min="2.5"
                  max="35.6"
                  step="0.1"
                  value={toCentimeters(height)}
                  onChange={(event) => {
                    setPreset('Custom size')
                    setHeight(clamp((Number(event.target.value) || 2.54) / 2.54, 1, 14))
                  }}
                  aria-label="Artwork height in centimeters"
                />
              </label>
            </div>
            <p className="studio-size-note">
              Sized for print at 300 DPI · {toCentimeters(width)} × {toCentimeters(height)} cm.
              {' '}Choose a custom size for your blank.
            </p>
          </div>

          <div className="studio-export-card">
            <div>
              <span className="studio-export-sparkle" aria-hidden="true">✦</span>
              <strong>All set?</strong>
              <p>Your artwork, ready for its next adventure.</p>
            </div>
            <button type="button" className="studio-download-button" onClick={handleExport}>
              Download PNG <span aria-hidden="true">↓</span>
            </button>
            {message && <p className="studio-export-message" role="status">{message}</p>}
          </div>
        </aside>
      </div>

      <footer className="studio-footer">
        <span>Made with a little love at Catty Creations</span>
        <span>Only you can see your design. Nothing is uploaded.</span>
      </footer>
      </main>
    </>
  )
}

export default Studio
