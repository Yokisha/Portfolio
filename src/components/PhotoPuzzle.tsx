import { useState, type KeyboardEvent } from 'react'
import flowers from '../assets/flowers.webp'
import lake from '../assets/lake.webp'
import sun from '../assets/sun.webp'
import view from '../assets/view.webp'

const photos = [
  { name: 'Roses', src: flowers, focus: '42% 40%' },
  { name: 'Sunlight', src: sun, focus: '50% 30%' },
  { name: 'Lake', src: lake, focus: '50% 55%' },
  { name: 'Mountains', src: view, focus: '50% 70%' },
]

const SIDE = 3
const GAP = SIDE * SIDE - 1
const solved = Array.from({ length: SIDE * SIDE }, (_, i) => i)
const row = (place: number) => Math.floor(place / SIDE)
const column = (place: number) => place % SIDE
const done = (order: number[]) => order.every((piece, place) => piece === place)

function slide(order: number[], from: number) {
  const gap = order.indexOf(GAP)
  const step = row(from) === row(gap) ? Math.sign(from - gap) : column(from) === column(gap) ? SIDE * Math.sign(from - gap) : 0
  if (!step) return order
  const next = [...order]
  for (let place = gap; place !== from; place += step) next[place] = next[place + step]
  next[from] = GAP
  return next
}

function neighbours(place: number) {
  return solved.filter((other) => Math.abs(row(other) - row(place)) + Math.abs(column(other) - column(place)) === 1)
}

function mix() {
  let order = solved
  let last = -1
  for (let turn = 0; turn < 60 || done(order); turn++) {
    const gap = order.indexOf(GAP)
    const options = neighbours(gap).filter((place) => place !== last)
    last = gap
    order = slide(order, options[Math.floor(Math.random() * options.length)])
  }
  return order
}

export function PhotoPuzzle() {
  const [photo, setPhoto] = useState(photos[0])
  const [order, setOrder] = useState(solved)
  const [moves, setMoves] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [peek, setPeek] = useState(false)

  function play(from: number) {
    if (!playing) return
    const next = slide(order, from)
    if (next === order) return
    setOrder(next)
    setMoves(moves + 1)
    setPeek(false)
    if (done(next)) setPlaying(false)
  }

  function press(event: KeyboardEvent) {
    const gap = order.indexOf(GAP)
    const from: Record<string, number | false> = {
      ArrowUp: row(gap) < SIDE - 1 && gap + SIDE,
      ArrowDown: row(gap) > 0 && gap - SIDE,
      ArrowLeft: column(gap) < SIDE - 1 && gap + 1,
      ArrowRight: column(gap) > 0 && gap - 1,
    }
    if (!playing || !(event.key in from)) return
    event.preventDefault()
    const place = from[event.key]
    if (place !== false) play(place)
  }

  function start() {
    setOrder(mix())
    setMoves(0)
    setPeek(false)
    setPlaying(true)
  }

  function choose(next: (typeof photos)[number]) {
    setPhoto(next)
    setOrder(solved)
    setMoves(0)
    setPlaying(false)
    setPeek(false)
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-8 gap-y-8 md:grid-cols-12">
      <div className="order-last md:order-first md:col-span-5">
        <h2>A small break</h2>
        <p className="mt-5 max-w-[38ch]">Pick a photo of mine, mix it up, then slide the pieces back into place.</p>
        <div role="radiogroup" aria-label="Photo" className="mt-7 flex gap-3">
          {photos.map((option) => (
            <label key={option.name} className="cursor-pointer rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-fluid">
              <input type="radio" name="puzzle" className="peer sr-only" checked={photo === option} onChange={() => choose(option)} aria-label={option.name} />
              <img
                src={option.src}
                alt=""
                loading="lazy"
                style={{ objectPosition: option.focus }}
                className="size-14 rounded-sm object-cover opacity-70 outline-2 outline-offset-3 outline-transparent transition-[opacity,outline-color] duration-200 peer-checked:opacity-100 peer-checked:outline-fluid hover:opacity-100 sm:size-16"
              />
            </label>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="button" onClick={start} className="button">
            {playing ? 'Mix again' : 'Mix it up'}
          </button>
          {playing && (
            <button type="button" aria-pressed={peek} onClick={() => setPeek(!peek)} className="link min-h-11 font-medium">
              {peek ? 'Back to the puzzle' : 'Peek at the photo'}
            </button>
          )}
        </div>
        <p role="status" className="mt-4 min-h-7 font-medium tabular-nums">
          {playing ? `${moves} ${moves === 1 ? 'move' : 'moves'}` : moves > 0 && `All back together, in ${moves} moves.`}
        </p>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <div
          role="group"
          aria-label={`Sliding puzzle of the photo ${photo.name}. Use the arrow keys to slide pieces.`}
          onKeyDown={press}
          className="relative mx-auto aspect-square w-full max-w-[30rem] overflow-hidden rounded-sm bg-panel"
        >
          {solved.map((piece) => {
            const place = order.indexOf(piece)
            const empty = piece === GAP
            return (
              <button
                key={piece}
                type="button"
                tabIndex={playing && !empty ? 0 : -1}
                aria-hidden={empty || !playing || undefined}
                aria-label={`Piece ${piece + 1}, row ${row(place) + 1}, column ${column(place) + 1}`}
                onClick={() => play(place)}
                style={{ transform: `translate(${column(place) * 100}%, ${row(place) * 100}%)` }}
                className={`absolute top-0 left-0 size-1/3 overflow-hidden transition-[transform,opacity,padding] duration-300 ease-out -outline-offset-4 ${playing ? 'p-[2px]' : 'cursor-default'} ${playing && empty ? 'pointer-events-none opacity-0' : ''}`}
              >
                <span className="relative block size-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt=""
                    draggable={false}
                    style={{ objectPosition: photo.focus, left: `${column(piece) * -100}%`, top: `${row(piece) * -100}%` }}
                    className="absolute size-[300%] max-w-none object-cover"
                  />
                </span>
              </button>
            )
          })}
          <img
            src={photo.src}
            alt=""
            style={{ objectPosition: photo.focus }}
            className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-300 ${peek ? '' : 'opacity-0'}`}
          />
        </div>
      </div>
    </div>
  )
}
