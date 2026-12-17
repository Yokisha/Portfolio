import dusk from '../assets/mountains-dusk.webp'
import mountains from '../assets/mountains.webp'

const backdrops = [
  { src: mountains, show: 'dark:hidden' },
  { src: dusk, show: 'hidden dark:block' },
]

export function Mountains({ className }: { className: string }) {
  return backdrops.map(({ src, show }) => (
    <img
      key={src}
      src={src}
      alt=""
      width={2000}
      height={703}
      loading="lazy"
      className={`pointer-events-none absolute bottom-0 left-1/2 h-auto w-[max(100%,46rem)] max-w-none -translate-x-1/2 ${className} ${show}`}
    />
  ))
}
