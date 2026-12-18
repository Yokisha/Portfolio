import * as Dialog from '@radix-ui/react-dialog'
import { FileText, Folder, Hash, Mail, Sparkle, SunMoon, type LucideIcon } from 'lucide-react'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { links, projects, type ProjectId } from '../data/content'
import { sections } from '../data/sections'
import { toggleTheme } from '../hooks/useTheme'
import { copyEmail } from '../lib/copyEmail'
import { goTo } from '../lib/goTo'
import { openProject } from '../lib/projectLink'

type Command = { name: string; kind: string; icon: LucideIcon; now?: () => void; after?: () => void }

const commands: Command[] = [
  ...sections.map(({ id, label }) => ({ name: label, kind: 'Section', icon: Hash, after: () => void goTo(`#${id}`) })),
  { name: 'Pokhara, for a minute', kind: 'For fun', icon: Sparkle, after: () => void goTo('#pokhara') },
  { name: 'A small break', kind: 'For fun', icon: Sparkle, after: () => void goTo('#break') },
  { name: 'Copy my email', kind: 'Action', icon: Mail, now: () => void copyEmail() },
  { name: 'Open the résumé', kind: 'Action', icon: FileText, now: () => void window.open(links.resume, '_blank', 'noreferrer') },
  { name: 'Switch light or dark theme', kind: 'Action', icon: SunMoon, after: () => toggleTheme() },
  ...(Object.keys(projects) as ProjectId[]).map((id) => ({
    name: projects[id].name,
    kind: 'Project',
    icon: Folder,
    after: () => openProject(id),
  })),
]

const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')

export function Palette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const id = useId()
  const list = useRef<HTMLUListElement>(null)
  const pending = useRef<(() => void) | undefined>(undefined)
  const [text, setText] = useState('')
  const [chosen, setChosen] = useState(0)
  const found = commands.filter(({ name, kind }) => plain(text).split(/\s+/).every((part) => plain(`${name} ${kind}`).includes(part)))

  function change(next: boolean) {
    setText('')
    setChosen(0)
    onOpenChange(next)
  }

  function run({ now, after }: Command) {
    now?.()
    pending.current = after
    change(false)
  }

  function choose(index: number) {
    setChosen(index)
    list.current?.children[index]?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }

  function press(event: KeyboardEvent) {
    if (!found.length) return
    const targets: Record<string, number> = {
      ArrowDown: (chosen + 1) % found.length,
      ArrowUp: (chosen - 1 + found.length) % found.length,
      Home: 0,
      End: found.length - 1,
    }
    if (event.key in targets) {
      event.preventDefault()
      choose(targets[event.key])
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(found[chosen])
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-black/55" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            const action = pending.current
            pending.current = undefined
            if (!action) return
            event.preventDefault()
            setTimeout(action)
          }}
          className="fixed inset-x-4 top-[12svh] z-50 mx-auto max-w-xl overflow-hidden rounded-lg border border-line bg-page shadow-2xl focus:outline-none"
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <input
            role="combobox"
            aria-label="Search commands"
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-activedescendant={found.length ? `${id}-${chosen}` : undefined}
            value={text}
            autoComplete="off"
            placeholder="Go to a section, project or action"
            onChange={(event) => {
              setText(event.target.value)
              setChosen(0)
            }}
            onKeyDown={press}
            className="block h-14 w-full border-b border-line bg-transparent px-5 text-base text-ink -outline-offset-2 placeholder:text-soft"
          />
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label="Commands" className="max-h-[50svh] overflow-y-auto overscroll-contain p-2">
            {found.map((command, index) => {
              const { name, kind, icon: Icon } = command
              return (
                <li
                  key={name}
                  id={`${id}-${index}`}
                  role="option"
                  aria-selected={index === chosen}
                  onPointerMove={() => setChosen(index)}
                  onClick={() => run(command)}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 aria-selected:bg-button aria-selected:text-on-button"
                >
                  <Icon aria-hidden size={17} className="shrink-0" />
                  <span className="grow">{name}</span>
                  <span className="text-[13px] opacity-85">{kind}</span>
                </li>
              )
            })}
          </ul>
          <p role="status" className={found.length ? 'sr-only' : 'px-5 pb-5 text-soft'}>
            {found.length ? `${found.length} results` : 'Nothing matches'}
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
