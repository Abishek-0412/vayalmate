import { ActionButton } from '@/components/ui/ActionButton'
import { SidePanel } from '@/components/ui/SidePanel'
import { EnquiryForm } from './EnquiryForm'
import { EnquiryLineRow } from './EnquiryLineRow'
import { useEnquiry } from './useEnquiry'

export default function EnquiryPanel() {
  const { lines, isOpen, setOpen } = useEnquiry()
  return (
    <SidePanel title="Your enquiry" isOpen={isOpen} onOpenChange={setOpen}>
        {lines.length ? (
          <>
            <ul className="border-t border-rule">
              {lines.map((line) => (
                <EnquiryLineRow key={line.slug} line={line} />
              ))}
            </ul>
            <EnquiryForm lines={lines} />
          </>
        ) : (
          <div className="grid justify-items-start gap-5 pb-4">
            <p className="text-lead text-ink-2">Nothing here yet. Add seed or a machine and it will wait for you.</p>
            <ActionButton label="Browse the shop" to="/shop" onClick={() => setOpen(false)} />
          </div>
        )}
    </SidePanel>
  )
}
