import dusk from '../assets/mountains-dusk.webp'
import mountains from '../assets/mountains.webp'

export function Mountains({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={`mountains pointer-events-none absolute bottom-0 left-1/2 aspect-[2000/703] w-[max(100%,46rem)] -translate-x-1/2 ${className}`}
    >
      <img src={mountains} alt="" width={2000} height={703} loading="lazy" className="size-full max-w-none dark:hidden" />
      <img src={dusk} alt="" width={2000} height={703} loading="lazy" className="hidden size-full max-w-none dark:block" />
    </div>
  )
}
