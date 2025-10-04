import Lead from './Lead'

export default function Contact() {
  return (
    <div className="card p-6">
      <div className="heading-font text-xl">Contact Us</div>
      <p className="mt-2 text-[var(--muted)]">Fill in your details and our team will reach out shortly.</p>
      <div className="mt-4">
        <Lead />
      </div>
    </div>
  )
}