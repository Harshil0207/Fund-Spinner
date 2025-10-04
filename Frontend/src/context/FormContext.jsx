import { createContext, useContext, useMemo, useState } from 'react'

const FormContext = createContext(null)

export function useFormContext() {
  const ctx = useContext(FormContext)
  if (!ctx) throw new Error('useFormContext must be used within FormProvider')
  return ctx
}

export function FormProvider({ children }) {
  const [lead, setLead] = useState({ name: '', email: '', phone: '', service: '' })
  const [submitting, setSubmitting] = useState(false)

  const value = useMemo(() => ({ lead, setLead, submitting, setSubmitting }), [lead, submitting])
  return <FormContext.Provider value={value}>{children}</FormContext.Provider>
}

export default FormContext