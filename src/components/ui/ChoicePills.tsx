import { useId } from 'react'

export interface Choice<T extends string> {
  value: T
  label: string
}

interface ChoicePillsProps<T extends string> {
  /** Names the group for screen readers. */
  label: string
  choices: Choice<T>[]
  value: T
  onChange: (value: T) => void
  /** For pills on the dark green sections. */
  isOnDark?: boolean
}

/** Pick one of a few. Native radios, so arrow keys and forms work as usual. */
export function ChoicePills<T extends string>({ label, choices, value, onChange, isOnDark = false }: ChoicePillsProps<T>) {
  const name = useId()
  const look = isOnDark
    ? 'bg-field-2 text-paper hover:bg-soil has-checked:bg-marigold has-checked:text-ink has-focus-visible:outline-paper'
    : 'bg-paper-2 text-ink hover:bg-rule has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-ink'
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="sr-only">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {choices.map((c) => (
          <label
            key={c.value}
            className={`relative flex h-11 cursor-pointer items-center rounded-full px-5 font-semibold whitespace-nowrap transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-3 ${look}`}
          >
            <input type="radio" name={name} value={c.value} checked={c.value === value} onChange={() => onChange(c.value)} className="absolute inset-0 cursor-pointer opacity-0" />
            {c.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
