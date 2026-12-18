import { links } from '../data/content'
import { toast } from './signals'

export const copyEmail = () =>
  navigator.clipboard.writeText(links.email).then(
    () => toast('Copied'),
    () => toast('Could not copy. Please select the address instead.'),
  )
