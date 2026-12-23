import { useState } from 'react'
import { TextInput } from '@astryxdesign/core/TextInput'
import { ActionButton } from '@/components/ui/ActionButton'
import { site } from '@/data/site'
import { formatRupees } from '@/lib/format'
import { enquiryTotal, writeEnquiry } from './enquiry'
import type { DetailedLine, EnquiryContact } from './enquiry'

const FIELDS = [
  { key: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
  { key: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { key: 'town', label: 'Town or village', type: 'text', autoComplete: 'address-level2' },
] as const

/** There is no server in this demo, so the enquiry leaves as an email draft or as copied text. */
export function EnquiryForm({ lines }: { lines: DetailedLine[] }) {
  const [contact, setContact] = useState<EnquiryContact>({ name: '', phone: '', town: '' })
  const [isChecked, setChecked] = useState(false)
  const [copyNote, setCopyNote] = useState('')

  const isComplete = FIELDS.every((f) => contact[f.key].trim())

  const openEmail = () => {
    const subject = encodeURIComponent(`Enquiry from ${contact.name}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(writeEnquiry(lines, contact))}`
  }
  const copy = () =>
    navigator.clipboard.writeText(writeEnquiry(lines, contact)).then(
      () => setCopyNote('Enquiry copied. Paste it into any message.'),
      () => setCopyNote('Your browser blocked copying. Use the email draft.'),
    )

  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault()
        setChecked(true)
        if (isComplete) openEmail()
      }}
    >
      <p className="flex items-baseline justify-between gap-4 text-title font-bold">
        <span>Estimate</span>
        <span className="tabular-nums">{formatRupees(enquiryTotal(lines))}</span>
      </p>
      {FIELDS.map((f) => (
        <TextInput
          key={f.key}
          label={f.label}
          type={f.type}
          autoComplete={f.autoComplete}
          size="lg"
          isRequired
          value={contact[f.key]}
          onChange={(value) => setContact((c) => ({ ...c, [f.key]: value }))}
          status={isChecked && !contact[f.key].trim() ? { type: 'error', message: `Add your ${f.label.toLowerCase().replace('your ', '')}` } : undefined}
        />
      ))}
      <div className="flex flex-wrap gap-3 pt-2">
        <ActionButton label="Open as email" type="submit" />
        <ActionButton label="Copy enquiry" look="outline" onClick={copy} />
      </div>
      <p role="status" className="min-h-6 text-ink-2">{copyNote}</p>
    </form>
  )
}
