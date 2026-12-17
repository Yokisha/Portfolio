import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { citation, links, repositories } from '../data/content'
import { ExternalLink } from './ExternalLink'

export function Publication() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copy() {
    try {
      await navigator.clipboard.writeText(citation)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    setTimeout(() => setStatus('idle'), 2500)
  }

  return (
    <div className="border-y border-line py-8">
      <p className="max-w-[80ch]">
        D. Pyakurel, <strong className="font-semibold">Y. Poudel</strong>, S. Prasai, S. Acharya, T. Shrestha and A. K.
        Rauniyar. Comparative Study On Optical Coherence Tomography (OCT) Retinal Disease Segmentation.{' '}
        <em>Journal of Hillside College of Engineering</em>, 1(1), 115–133, 2026.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-7">
        <ExternalLink href={links.paper}>Paper</ExternalLink>
        <ExternalLink href={repositories.retina}>Code</ExternalLink>
        <ExternalLink href={repositories.report}>Report</ExternalLink>
        <button type="button" onClick={copy} className="link inline-flex min-h-11 items-center gap-2 font-medium">
          {status === 'copied' ? <Check aria-hidden size={16} /> : <Copy aria-hidden size={16} />}
          <span aria-live="polite">
            {status === 'copied' ? 'Citation copied' : status === 'failed' ? 'Could not copy' : 'Copy BibTeX'}
          </span>
        </button>
      </div>
    </div>
  )
}
