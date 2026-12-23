import { site } from '@/data/site'

/** A tall crop and its smaller mate make a V, with the sun above. Standalone files are in public/brand. */
function LogoMark() {
  return (
    <svg viewBox="2 4 60 58" aria-hidden="true" className="h-[1.3em] w-auto shrink-0">
      <path d="M34 60C16 54 2 34 4 6c18 6 32 26 30 54Z" className="fill-field" />
      <path d="M34 60c-2-20 7-33 26-38 1 19-8 33-26 38Z" className="fill-lime" />
      <circle cx="43" cy="13" r="8" className="fill-marigold" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="display inline-flex items-center gap-[0.3em] leading-none">
      <LogoMark />
      {site.name}
    </span>
  )
}
