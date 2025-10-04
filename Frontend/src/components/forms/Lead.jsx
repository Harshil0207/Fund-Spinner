import useFormHandler from '../../hooks/useFormHandler'

export default function Lead({ defaultService, serviceOptions }) {
  const { lead, onChange, submitting, submit, setService } = useFormHandler(defaultService)
  const options = (serviceOptions && serviceOptions.length ? serviceOptions : [
    'GST Advisory', 'Income Tax Advisory', 'Life Insurance', 'Home Loan'
  ])
  return (
    <form className="grid gap-3 max-w-xl" onSubmit={(e) => { e.preventDefault(); submit() }}>
      <input className="glass rounded-lg px-4 py-3" placeholder="Name" value={lead.name} onChange={onChange('name')} />
      <input className="glass rounded-lg px-4 py-3" placeholder="Email" value={lead.email} onChange={onChange('email')} />
      <input className="glass rounded-lg px-4 py-3" placeholder="Phone" value={lead.phone} onChange={onChange('phone')} />
      <select className="glass rounded-lg px-4 py-3" value={lead.service} onChange={(e) => setService(e.target.value)}>
        <option value="">Select Service</option>
        {options.map(opt => (
          <option key={opt} className='text-black' value={opt}>{opt}</option>
        ))}
      </select>
      <button disabled={submitting} className="btn-primary shine w-fit">{submitting ? 'Submitting...' : 'Submit'}</button>
    </form>
  )
}