import { useEffect, useRef, useState } from 'react'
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
        throw new Error('SVG stickers cannot link to external files.')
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

  const addSticker = (sticker) => {
    const id = crypto.randomUUID()
    const index = objects.length
    setObjects((current) => [...current, {
      id,
      type: 'sticker',
      value: sticker.emoji,
      name: sticker.name,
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
      if (!file.name.toLowerCase().endsWith('.svg') || file.size > 5 * 1024 * 1024) {
        throw new Error('Choose an SVG file smaller than 5 MB.')
      }
      const image = await loadSvgImage(sanitizeSvg(await file.text()))
      const id = crypto.randomUUID()
      const name = file.name.replace(/\.svg$/i, '') || 'Custom SVG'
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
      setMessage('')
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
            {stickerGroups.find((group) => group.name === activeGroup).stickers.map(([emoji, name]) => (
              <button
                className="studio-sticker"
                key={name}
                onClick={() => addSticker({ emoji, name })}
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
              accept=".svg,image/svg+xml"
              onChange={handleSvgUpload}
              aria-label="Upload a custom SVG sticker"
            />
            <button
              className="studio-upload-button"
              type="button"
              onClick={() => svgInputRef.current?.click()}
            >
              <span aria-hidden="true">＋</span> Upload custom SVG
            </button>
            <small>SVG file · up to 5 MB</small>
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
  )
}

export default Studio
