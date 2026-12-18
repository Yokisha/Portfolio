import { ArrowRight, Search } from 'lucide-react'
import { useDeferredValue, useId, useMemo, useState } from 'react'
import { search, tokens } from '../lib/search'

const examples = ['Where do you work?', 'What did you annotate?', 'Which project needs no neural network?']

export function AskPortfolio() {
  const id = useId()
  const [question, setQuestion] = useState('')
  const asked = useDeferredValue(question.trim())
  const match = useMemo(() => (asked.length > 1 ? search(asked) : null), [asked])

  return (
    <div className="rounded-3xl border border-line bg-panel p-6 sm:p-8">
      <label htmlFor={id} className="title block">
        Ask my portfolio
      </label>
      <p className="mt-2 max-w-[62ch] text-[15px] text-soft">
        My Page Finder idea, on my own site: it quotes the exact sentence or says it is not here. No AI, and nothing leaves your browser.
      </p>
      <form role="search" onSubmit={(event) => event.preventDefault()} className="relative mt-5">
        <Search aria-hidden size={19} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-soft" />
        <input
          id={id}
          type="search"
          value={question}
          autoComplete="off"
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Try a question or a word"
          className="block min-h-12 w-full rounded-full border border-soft bg-page pr-4 pl-11 text-base text-ink transition-colors placeholder:text-soft hover:border-fluid"
        />
      </form>
      <div className="mt-4 min-h-24">
        {asked.length < 2 && (
          <div className="flex flex-wrap gap-x-6">
            {examples.map((example) => (
              <button key={example} type="button" onClick={() => setQuestion(example)} className="link min-h-11 text-[15px] font-medium">
                {example}
              </button>
            ))}
          </div>
        )}
        <div role="status">
          {asked.length > 1 && !match && <p className="py-2">Not found on this site.</p>}
          {match && (
            <figure className="border-l-2 border-fluid pl-4">
              <blockquote className="text-lg">
                {match.sentence.split(/(\s+)/).map((word, index) =>
                  tokens(word).some((token) => match.terms.has(token)) ? (
                    <mark key={index} className="bg-fluid/15 text-ink">
                      {word}
                    </mark>
                  ) : (
                    word
                  ),
                )}
              </blockquote>
              <figcaption>
                <a href={match.href} className="link inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium">
                  {match.place}
                  <ArrowRight aria-hidden size={16} />
                </a>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </div>
  )
}
