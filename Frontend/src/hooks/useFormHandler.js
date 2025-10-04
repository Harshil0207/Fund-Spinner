import { useCallback } from 'react'
import { useFormContext } from '../context/FormContext'

export default function useFormHandler(defaultService) {
    const { lead, setLead, submitting, setSubmitting } = useFormContext()

    const onChange = useCallback((field) => (e) => {
        setLead({ ...lead, [field]: e.target.value })
    }, [lead, setLead])

    const setService = useCallback((service) => {
        setLead({ ...lead, service })
    }, [lead, setLead])

    const submit = useCallback(async () => {
        setSubmitting(true)
        try {
            // TODO integrate API; for now just simulate
            await new Promise(r => setTimeout(r, 600))
            return { ok: true }
        } finally {
            setSubmitting(false)
        }
    }, [setSubmitting])

    if (defaultService && !lead.service) {
        setService(defaultService)
    }

    return { lead, onChange, submit, submitting, setService }
}

