import { memo, useEffect, useRef } from 'react'
import { SPRITES } from './bouquetSprites'

// The scene is drawn in the pixel space of the original bouquet photo, so every
// cut-out settles back exactly where the camera saw it.
const FRAME = { left: 226, right: 1036, top: 58, bottom: 944 }
const MIDDLE = 631
// How much of the free space the bouquet fills: 1 reaches the screen edges.
const BOUQUET_SIZE = 0.7
const TIE = { x: 641, y: 658 }

// from: where a piece floats first, in % of the screen from the centre.
// near: how close it floats to the viewer (1 = its size in the bouquet).
const BLOOMS = [
  { name: 'roseTop', from: [38, -35], spin: 38, near: 0.92 },
  { name: 'rosePinkL', from: [-25, -36], spin: -34, near: 0.95 },
  { name: 'rosePinkR', from: [24, -20], spin: 40, near: 1.1 },
  { name: 'roseLeft', from: [-43, -30], spin: -46, near: 0.9 },
  { name: 'roseMid', from: [9, -30], spin: 26, near: 1.12 },
  { name: 'roseRedL', from: [-17, -11], spin: -30, near: 1.05 },
  { name: 'rosePinkF', from: [-40, 1], spin: 34, near: 1.2 },
  { name: 'roseCream', from: [15, 0], spin: -28, near: 1.1 },
  { name: 'roseRight', from: [42, 9], spin: 44, near: 1.15 },
  { name: 'roseFront', from: [-5, 1], spin: -38, near: 1.2 },
  { name: 'lilyPink', from: [-7, -39], spin: -40, near: 0.95, to: [590, 190], size: 0.72, turn: -8, flip: true },
  { name: 'lilyWhite', from: [33, -7], spin: -36, near: 1.15, to: [868, 318], size: 0.72, turn: 14 },
  { name: 'lilyPink', from: [-28, 13], spin: 42, near: 1.2, to: [488, 474], size: 0.78, turn: -14 },
].map((bloom, index, all) => {
  const { at } = SPRITES[bloom.name]
  const to = bloom.to ?? [at[0] + at[2] / 2, at[1] + at[3] / 2]
  return {
    turn: 0,
    size: 1,
    leafy: !bloom.name.startsWith('lily'),
    ...bloom,
    to,
    stemTurn: Math.atan2(to[0] - TIE.x, TIE.y - to[1]),
    stemReach: Math.hypot(to[0] - TIE.x, TIE.y - to[1]) + 118,
    phase: index * 2.1,
    start: 13 + (((index * 5) % all.length) / all.length) * 16,
  }
})

const GREENS = [
  { name: 'sprig', from: [-35, -14], spin: 60, to: [318, 318], turn: 10, size: 0.62 },
  { name: 'sprig', from: [35, -29], spin: -70, to: [945, 330], turn: -4, size: 0.62, flip: true },
  { name: 'sprig', from: [-18, -24], spin: -50, to: [470, 175], turn: 52, size: 0.6 },
  { name: 'sprig', from: [18, -40], spin: 75, to: [800, 160], turn: -58, size: 0.6, flip: true },
  { name: 'leafA', from: [-44, 17], spin: 70, to: [440, 470], turn: 8, size: 0.62 },
  { name: 'leafB', from: [44, -14], spin: -60, to: [820, 470], turn: 6, size: 0.62 },
  { name: 'leafB', from: [27, 17], spin: 80, to: [700, 520], turn: 40, size: 0.6 },
  { name: 'leafA', from: [3, -5], spin: -75, to: [560, 520], turn: -30, size: 0.6 },
].map((green, index) => ({ ...green, near: 1.1, phase: 1 + index * 1.7, start: 12 + ((index * 3) % 8) * 1.8 }))

const PIECE_TIME = 27
const RADIANS = Math.PI / 180
const clamp = value => Math.min(1, Math.max(0, value))
const mix = (from, to, amount) => from + (to - from) * amount
const span = (progress, from, to) => clamp((progress - from) / (to - from))
const easeInOut = value => value * value * value * (value * (value * 6 - 15) + 10)
const easeOut = value => 1 - (1 - value) ** 3
const settle = value => 1 + 2.1 * (value - 1) ** 3 + 1.1 * (value - 1) ** 2

function createCanvas(width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.ceil(width))
  canvas.height = Math.max(1, Math.ceil(height))
  return canvas
}

// A sheet of paper that rolls over from its outer edge and is laid down.
// `angle` is the direction it travels in.
function createFlap(sheet, name, angle, resolution) {
  const { sheet: [sx, sy, sw, sh], at: [x, y, w, h] } = SPRITES[name]
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const corners = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]
  const along = corners.map(([cx, cy]) => cx * cos + cy * sin)
  const across = corners.map(([cx, cy]) => -cx * sin + cy * cos)
  const box = [Math.min(...along), Math.min(...across)]
  const size = [Math.max(...along) - box[0], Math.max(...across) - box[1]]

  const front = createCanvas(size[0] * resolution, size[1] * resolution)
  const context = front.getContext('2d')
  context.scale(resolution, resolution)
  context.translate(-box[0], -box[1])
  context.rotate(-angle)
  context.drawImage(sheet, sx, sy, sw, sh, x, y, w, h)

  // Trim the travel to where there is paper, so the roll starts at its edge.
  // A thumbnail is enough to find it, and far quicker to read back.
  const shrink = 6
  const probe = createCanvas(front.width / shrink, front.height / shrink)
  const reader = probe.getContext('2d', { willReadFrequently: true })
  reader.drawImage(front, 0, 0, probe.width, probe.height)
  const { data } = reader.getImageData(0, 0, probe.width, probe.height)
  let first = probe.width
  let last = 0
  for (let pixel = 0; pixel < probe.width * probe.height; pixel += 1) {
    if (data[pixel * 4 + 3] > 40) {
      first = Math.min(first, pixel % probe.width)
      last = Math.max(last, pixel % probe.width)
    }
  }
  first = Math.max(0, first - 1) * shrink
  last = Math.min(front.width, (last + 2) * shrink)

  const back = createCanvas(front.width, front.height)
  const reverse = back.getContext('2d')
  reverse.drawImage(front, 0, 0)
  reverse.globalCompositeOperation = 'source-atop'
  reverse.fillStyle = 'rgba(122, 176, 150, 0.42)'
  reverse.fillRect(0, 0, back.width, back.height)

  return {
    front, back, angle, box, resolution, first, last,
    stage: createCanvas(front.width * 2, front.height),
  }
}

function createUnderlay(sheet) {
  const underlay = createCanvas(FRAME.right - FRAME.left, FRAME.bottom - FRAME.top)
  const context = underlay.getContext('2d')
  ;['paper-left', 'paper-right'].forEach((name) => {
    const { sheet: source, at: [x, y, width, height] } = SPRITES[name]
    context.drawImage(sheet, ...source, x - FRAME.left, y - FRAME.top, width, height)
  })
  context.globalCompositeOperation = 'source-atop'
  context.fillStyle = 'rgba(0, 24, 18, 0.34)'
  context.fillRect(0, 0, underlay.width, underlay.height)
  return underlay
}

function drawFlap(context, flap, amount) {
  const { front, back, stage, first, last, resolution } = flap
  const pen = stage.getContext('2d')
  const height = front.height
  const shift = stage.width - front.width
  const radius = 40 * resolution * Math.min(1, 0.25 + (1 - amount) * 2.4)
  const line = mix(first, last, amount)

  pen.setTransform(1, 0, 0, 1, 0, 0)
  pen.globalCompositeOperation = 'source-over'
  pen.clearRect(0, 0, stage.width, height)
  if (line > 1) pen.drawImage(front, 0, 0, line, height, shift, 0, line, height)

  // Just past the bend a little of the paper's other side shows; the rest is
  // still wound up inside the roll.
  const flat = line + Math.PI * radius
  const lip = Math.min(last - flat, 34 * resolution)
  if (lip > 0) {
    pen.save()
    pen.translate(shift + line, 0)
    pen.scale(-1, 1)
    pen.drawImage(back, flat, 0, lip, height, 0, 0, lip, height)
    pen.restore()
  }
  // The bend itself, one column of pixels at a time: the near side of the
  // paper going up, then its reverse coming back over the top.
  ;[front, back].forEach((side) => {
    for (let column = 0; column < radius; column += 1) {
      const rise = Math.asin(Math.min(1, (column + 0.5) / radius))
      const turn = side === front ? rise : Math.PI - rise
      const at = line + turn * radius
      if (at >= last) continue
      const take = Math.max(1, Math.min(6, 1 / Math.max(0.1, Math.cos(rise))))
      const x = shift + Math.round(line) + column
      pen.globalCompositeOperation = 'source-over'
      pen.drawImage(side, at, 0, take, height, x, 0, 1, height)
      const light = side === front ? -0.5 * Math.sin(turn) : 0.24 * Math.sin(rise * 2) - 0.3 * Math.sin(turn) ** 6
      pen.globalCompositeOperation = 'source-atop'
      pen.fillStyle = light < 0 ? `rgba(0, 18, 14, ${-light})` : `rgba(232, 255, 244, ${light})`
      pen.fillRect(x, 0, 1, height)
    }
  })
  // Keep the roll within the sheet it is unrolling from.
  pen.globalCompositeOperation = 'destination-in'
  pen.drawImage(front, shift, 0)

  context.save()
  context.rotate(flap.angle)
  context.shadowColor = `rgba(20, 26, 18, ${0.42 * Math.sin(Math.PI * clamp(amount * 0.86 + 0.1))})`
  context.shadowBlur = 26
  context.shadowOffsetY = 9
  context.drawImage(stage, flap.box[0] - shift / resolution, flap.box[1], stage.width / resolution, height / resolution)
  context.restore()
}

const RIBBON = [[1240, 360], [1040, 520], [900, 742], [770, 668], [641, 658], [520, 662], [400, 760], [250, 640], [60, 720]]

function ribbonPoint(t) {
  const position = clamp(t) * (RIBBON.length - 1)
  const index = Math.min(RIBBON.length - 2, Math.floor(position))
  const f = position - index
  const [a, b, c, d] = [-1, 0, 1, 2].map(offset => RIBBON[Math.min(RIBBON.length - 1, Math.max(0, index + offset))])
  return [0, 1].map(axis => 0.5 * (2 * b[axis] + (c[axis] - a[axis]) * f
    + (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * f * f
    + (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * f ** 3))
}

function drawRibbon(context, sheet, amount) {
  const begin = amount < 0.55 ? mix(0, 0.14, amount / 0.55) : mix(0.14, 0.45, easeInOut((amount - 0.55) / 0.45))
  const end = amount < 0.55 ? mix(0, 0.88, easeInOut(amount / 0.55)) : mix(0.88, 0.55, easeInOut((amount - 0.55) / 0.45))
  const [sx, sy, sw, sh] = SPRITES.satin.sheet
  const step = 0.0045
  let [x, y] = ribbonPoint(begin)

  for (let t = begin; t < end; t += step) {
    const [nextX, nextY] = ribbonPoint(t + step)
    const loose = clamp(Math.abs(t - 0.5) * 5 - 0.5)
    const twist = Math.cos(t * 21 + amount * 5)
    const width = 40 * mix(1, 0.32 + 0.68 * Math.abs(twist), loose)
    const length = Math.hypot(nextX - x, nextY - y)
    context.save()
    context.translate(x, y)
    context.rotate(Math.atan2(nextY - y, nextX - x))
    const column = ((t * 1500) % (sw - 8) + sw) % (sw - 8)
    context.drawImage(sheet, sx + column, sy, 6, sh, -0.7, -width / 2, length + 1.6, width)
    const shade = loose * (twist < 0 ? 0.34 : 0.12) * (1 - Math.abs(twist) * 0.5)
    context.fillStyle = `rgba(58, 34, 4, ${shade})`
    context.fillRect(-0.7, -width / 2, length + 1.6, width)
    context.restore()
    x = nextX
    y = nextY
  }
}

function createPainter(canvas, sheet, logo) {
  const context = canvas.getContext('2d')
  const flaps = [
    createFlap(sheet, 'paper-left', -0.36, 1),
    createFlap(sheet, 'paper-right', Math.PI + 0.36, 1),
  ]
  const underlay = createUnderlay(sheet)
  let view

  const sprite = (name, x, y, width, height) => {
    const [sx, sy, sw, sh] = SPRITES[name].sheet
    context.drawImage(sheet, sx, sy, sw, sh, x, y, width, height)
  }
  const inPlace = (name, opacity = 1) => {
    context.globalAlpha = opacity
    sprite(name, ...SPRITES[name].at)
    context.globalAlpha = 1
  }

  const pose = (piece, progress) => {
    const travel = easeInOut(span(progress, piece.start, piece.start + PIECE_TIME))
    const away = 1 - travel
    const time = progress * 0.11 + piece.phase
    const arc = Math.sin(travel * Math.PI) * view.height * 0.0016
    const fromX = MIDDLE + (piece.from[0] / 100) * view.width
    const fromY = view.top + ((piece.from[1] + 50) / 100) * view.height
    return {
      travel,
      away,
      x: mix(fromX, piece.to[0], travel) + Math.sin(time) * 16 * away - piece.from[1] * arc,
      y: mix(fromY, piece.to[1], travel) + Math.cos(time * 1.2) * 20 * away + piece.from[0] * arc * 0.6,
      turn: (piece.turn + (piece.spin + Math.sin(time * 0.9) * 13) * away) * RADIANS,
      size: mix(piece.near * view.floatSize, 1, travel),
      lean: 1 - 0.2 * away * (0.5 + 0.5 * Math.sin(time * 1.3)),
    }
  }

  const place = (piece, at, shadow) => {
    const [, , width, height] = SPRITES[piece.name].at
    context.save()
    context.translate(at.x, at.y)
    context.rotate(at.turn)
    context.scale(at.size * piece.size * at.lean * (piece.flip ? -1 : 1), at.size * piece.size)
    if (shadow > 0) {
      context.shadowColor = `rgba(28, 10, 6, ${shadow})`
      context.shadowBlur = 16 * view.scale
      context.shadowOffsetX = 3 * view.scale
      context.shadowOffsetY = 8 * view.scale
    }
    sprite(piece.name, -width / 2, -height / 2, width, height)
    context.restore()
  }

  const placeStem = (bloom, at) => {
    const reach = mix(205, bloom.stemReach, at.travel)
    context.save()
    context.translate(at.x, at.y)
    context.rotate(at.turn * at.away + mix(0.06, bloom.stemTurn, at.travel))
    context.scale(at.size * at.lean, at.size)
    sprite('stalk', -4, 24, 8, reach - 24)
    if (bloom.leafy) {
      const [, , width, height] = SPRITES.stem.at
      const scale = 0.4
      const middle = 408 - SPRITES.stem.at[0]
      sprite('stem', -middle * scale, 48, width * scale, height * scale)
    }
    context.restore()
  }

  const fromKnot = (name, amount, startX, startY, turn) => {
    if (amount <= 0) return
    const grown = settle(amount)
    context.save()
    context.translate(TIE.x, TIE.y)
    context.rotate(turn * (1 - grown))
    context.scale(mix(startX, 1, grown), mix(startY, 1, grown))
    context.translate(-TIE.x, -TIE.y)
    inPlace(name, clamp(amount * 6))
    context.restore()
  }

  const resize = () => {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    const copy = parseFloat(getComputedStyle(canvas).getPropertyValue('--loading-copy-height')) || 0
    const zoom = BOUQUET_SIZE * Math.min(width / (FRAME.right - FRAME.left), (height - copy - 8) / (FRAME.bottom - FRAME.top))
    const lift = Math.max(0, (height - copy - (FRAME.bottom - FRAME.top) * zoom) * 0.25)
    view = {
      scale: zoom * ratio,
      width: width / zoom,
      height: height / zoom,
      left: MIDDLE - width / 2 / zoom,
      top: FRAME.bottom - (height - copy - lift) / zoom,
      floatSize: Math.min(1.12, Math.max(0.86, width / zoom / 1500)),
    }
    canvas.parentElement.style.setProperty('--table-line', `${height - copy - lift - 62 * zoom}px`)
  }

  const draw = (progress) => {
    context.setTransform(1, 0, 0, 1, 0, 0)
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.setTransform(view.scale, 0, 0, view.scale, -view.left * view.scale, -view.top * view.scale)
    context.imageSmoothingQuality = 'high'
    context.globalAlpha = 1

    const paper = easeOut(span(progress, 52, 61))
    const rise = (1 - paper) * 90
    if (paper > 0) {
      context.save()
      context.translate(620, 920)
      context.scale(1, 0.1)
      const shadow = context.createRadialGradient(0, 0, 60, 0, 0, 330)
      shadow.addColorStop(0, `rgba(48, 30, 18, ${0.42 * paper})`)
      shadow.addColorStop(1, 'rgba(48, 30, 18, 0)')
      context.fillStyle = shadow
      context.fillRect(-340, -340, 680, 680)
      context.restore()
      context.save()
      context.translate(0, rise)
      inPlace('paper-back', paper)
      // The sheet the stems are laid on, before its sides are folded over.
      context.globalAlpha = paper
      context.drawImage(underlay, FRAME.left, FRAME.top)
      context.globalAlpha = 1
      context.restore()
    }

    const greens = GREENS.map(green => [green, pose(green, progress)])
    const blooms = BLOOMS.map(bloom => [bloom, pose(bloom, progress)])
    greens.forEach(([green, at]) => place(green, at, 0))
    blooms.forEach(([bloom, at]) => placeStem(bloom, at))

    const filled = easeInOut(span(progress, 34, 54))
    if (filled > 0) {
      const grown = mix(0.72, 1, filled)
      context.save()
      context.translate(TIE.x, 560)
      context.scale(grown, grown)
      context.translate(-TIE.x, -560)
      inPlace('greenery', clamp(filled * 1.6))
      context.restore()
    }
    blooms.forEach(([bloom, at]) => {
      place(bloom, at, bloom.name.startsWith('lily') ? 0.5 * at.travel : 0.4 * Math.sin(at.travel * Math.PI))
    })

    if (paper > 0) {
      const folds = [span(progress, 58, 72), span(progress, 63, 77)]
      flaps.forEach((flap, index) => {
        context.save()
        context.globalAlpha = clamp(paper * 1.5)
        context.translate(0, rise)
        drawFlap(context, flap, easeInOut(folds[index]))
        context.restore()
      })
      inPlace('leaves-front', span(progress, 64, 68))
    }

    const strand = span(progress, 74, 86)
    if (strand > 0 && strand < 1) drawRibbon(context, sheet, strand)
    if (progress > 80) {
      context.save()
      context.shadowColor = 'rgba(0, 20, 14, 0.45)'
      context.shadowBlur = 12 * view.scale
      context.shadowOffsetY = 6 * view.scale
      fromKnot('bow-tailB', span(progress, 86, 95), 0.3, 0.3, 0.3)
      fromKnot('bow-tailL', span(progress, 85, 95), 0.4, 0.12, -0.25)
      fromKnot('bow-tailR', span(progress, 86, 96), 0.4, 0.12, 0.25)
      const tag = span(progress, 91, 97)
      if (logo && tag > 0) {
        context.save()
        context.translate(TIE.x, TIE.y + 10)
        context.rotate((1 - settle(tag)) * 0.7)
        context.globalAlpha = clamp(tag * 3)
        context.fillStyle = '#d5aa55'
        context.fillRect(-1, 0, 2, 66)
        context.beginPath()
        context.arc(0, 98, 37, 0, Math.PI * 2)
        context.fill()
        context.shadowColor = 'transparent'
        context.beginPath()
        context.arc(0, 98, 34.5, 0, Math.PI * 2)
        context.clip()
        context.drawImage(logo, -38, 60, 76, 76)
        context.restore()
      }
      fromKnot('bow-loopL', span(progress, 81, 91), 0.12, 0.45, 0.35)
      fromKnot('bow-loopR', span(progress, 82, 92), 0.12, 0.45, -0.35)
      fromKnot('bow-knot', span(progress, 81, 86), 0.5, 0.5, 0)
      context.restore()
    }
  }

  return { draw, resize }
}

function BouquetScene({ progress, reduceMotion, sheet, logo }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!sheet) return undefined
    const painter = createPainter(canvasRef.current, sheet, logo)
    const draw = () => painter.draw(reduceMotion ? 100 : progress.get())
    const refresh = () => {
      painter.resize()
      draw()
    }
    refresh()
    window.addEventListener('resize', refresh)
    const stop = reduceMotion ? undefined : progress.on('change', draw)
    return () => {
      window.removeEventListener('resize', refresh)
      stop?.()
    }
  }, [progress, reduceMotion, sheet, logo])

  return (
    <div className="bloom-scene" aria-hidden="true">
      <div className="bloom-wall" />
      <div className="bloom-table" />
      <canvas ref={canvasRef} className={`bloom-canvas${sheet ? ' is-ready' : ''}`} />
    </div>
  )
}

export default memo(BouquetScene)
