import * as Tabs from '@radix-ui/react-tabs'
import { motion } from 'motion/react'
import { useId } from 'react'

type Option<T extends string> = { value: T; label: string }

export function Switch<T extends string>({ options, value, label }: { options: Option<T>[]; value: T; label: string }) {
  const id = useId()
  return (
    <Tabs.List aria-label={label} className="flex flex-wrap gap-x-6 border-b border-line">
      {options.map((option) => (
        <Tabs.Trigger
          key={option.value}
          value={option.value}
          className="relative min-h-11 py-2 text-[15px] font-medium text-soft transition-colors hover:text-ink data-[state=active]:text-ink"
        >
          {option.label}
          {value === option.value && (
            <motion.span layoutId={id} className="absolute inset-x-0 -bottom-px h-[3px] bg-fluid" transition={{ duration: 0.3 }} />
          )}
        </Tabs.Trigger>
      ))}
    </Tabs.List>
  )
}
