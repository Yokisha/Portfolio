import { motion } from 'motion/react'

const encoder = [
  { x: 187, height: 130, channels: 64 },
  { x: 237, height: 106, channels: 128 },
  { x: 287, height: 82, channels: 256 },
  { x: 337, height: 60, channels: 512 },
]
const decoder = [
  { x: 517, height: 60, channels: 512 },
  { x: 567, height: 82, channels: 256 },
  { x: 617, height: 106, channels: 128 },
  { x: 667, height: 130, channels: 64 },
]
const branches = [
  { y: 135, color: 'var(--fluid)', name: 'Fluid decoder', output: 'Intraretinal fluid', label: 85 },
  { y: 335, color: 'var(--tissue)', name: 'Edema decoder', output: 'Macular edema', label: 395 },
]

const PACE = 0.44

const draw = (delay: number, duration = 0.7) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, amount: 0.4 },
  transition: { pathLength: { delay: delay * PACE, duration: duration * PACE, ease: 'easeInOut' as const }, opacity: { delay: delay * PACE, duration: 0.01 } },
})
const appear = (delay: number) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.4 },
  transition: { delay: delay * PACE, duration: 0.4 * PACE },
})

function Block({ x, y, height, channels, color, delay }: { x: number; y: number; height: number; channels: number; color: string; delay: number }) {
  return (
    <motion.g {...appear(delay)}>
      <rect x={x - 19} y={y - height / 2} width={38} height={height} fill={color} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--page)">
        {channels}
      </text>
    </motion.g>
  )
}

export function YNetDiagram() {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Y-Net diagram">
      <svg viewBox="20 20 965 435" className="w-full min-w-[42rem] font-sans" role="img" aria-label="Y-Net: one shared encoder leads to two decoders, one for fluid and one for macular edema">
        {encoder.map((block, index) => {
          const target = decoder[3 - index]
          const rise = 38 + index * 11
          return (
            <g key={block.x} fill="none" stroke="var(--soft)" strokeWidth={1.2}>
              <motion.path {...draw(1.1 + index * 0.1)} d={`M${block.x} ${235 - block.height / 2}V${rise}H${target.x}V${135 - target.height / 2}`} />
              <motion.path {...draw(1.1 + index * 0.1)} d={`M${block.x} ${235 + block.height / 2}V${470 - rise}H${target.x}V${335 + target.height / 2}`} />
            </g>
          )
        })}
        <text x={30} y={229} fontSize={17} fontWeight={600} fill="var(--ink)">OCT scan</text>
        <motion.path {...draw(0.1)} d="M30 243H166" stroke="var(--ink)" strokeWidth={2} />
        {encoder.map((block, index) => (
          <Block key={block.x} {...block} y={235} color="var(--ink)" delay={0.3 + index * 0.1} />
        ))}
        <rect x={196} y={311} width={132} height={27} fill="var(--page)" />
        <text x={262} y={330} textAnchor="middle" fontSize={17} fontWeight={600} fill="var(--ink)">Shared encoder</text>
        <Block x={407} y={235} height={46} channels={1024} color="var(--ink)" delay={0.75} />
        <motion.path {...draw(0.6, 0.3)} d="M356 235H388" stroke="var(--ink)" strokeWidth={2} />
        {branches.map(({ y, color, name, output, label }) => (
          <g key={name}>
            <motion.path {...draw(0.9)} d={`M426 235C465 235 455 ${y} 498 ${y}`} fill="none" stroke={color} strokeWidth={2.5} />
            {decoder.map((block, index) => (
              <Block key={block.x} {...block} y={y} color={color} delay={1.3 + index * 0.1} />
            ))}
            <motion.path {...draw(1.8)} d={`M686 ${y}H780`} stroke={color} strokeWidth={2.5} />
            <text x={700} y={label} fontSize={15} fill="var(--soft)">{name}</text>
            <text x={792} y={y + 6} fontSize={18} fontWeight={600} fill={color}>{output}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
