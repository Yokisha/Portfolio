import * as Tabs from '@radix-ui/react-tabs'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import scan from '../assets/case.webp'
import truth from '../assets/mask-truth.webp'
import unet from '../assets/mask-unet.webp'
import unetpp from '../assets/mask-unetpp.webp'
import ynet from '../assets/mask-ynet.webp'
import { Switch } from './Switch'

type View = 'truth' | 'unet' | 'unetpp' | 'ynet'

const views: { value: View; label: string; mask: string; note: string }[] = [
  { value: 'truth', label: 'By hand', mask: truth, note: 'The annotation drawn by hand, used as the reference.' },
  { value: 'unet', label: 'U-Net', mask: unet, note: 'U-Net misses most of the upper fluid pocket.' },
  { value: 'unetpp', label: 'U-Net++', mask: unetpp, note: 'U-Net++ finds the upper pocket and adds a false strip at the left edge of the swelling.' },
  { value: 'ynet', label: 'Y-Net', mask: ynet, note: 'Y-Net finds the upper pocket and marks extra edema at the far left.' },
]

export function CaseViewer() {
  const [view, setView] = useState<View>('truth')
  return (
    <Tabs.Root value={view} onValueChange={(next) => setView(next as View)}>
      <Switch options={views} value={view} label="Segmentation shown on the scan" />
      {views.map(({ value, label, mask, note }) => (
        <Tabs.Content key={value} value={value} className="mt-5">
          <div className="relative aspect-[43/27] overflow-hidden bg-black">
            <img src={scan} alt="" className="absolute inset-x-0 top-0 -mt-[16%] w-full" />
            <AnimatePresence>
              <motion.img
                src={mask}
                alt={`${label}: fluid and edema regions on the scan`}
                className="absolute inset-x-0 top-0 -mt-[16%] w-full"
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
            </AnimatePresence>
          </div>
          <p className="mt-3 min-h-12 text-sm text-soft">{note} One example case.</p>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  )
}
