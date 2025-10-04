import { lazy, Suspense } from 'react'

// Lazy load form components
const Lead = lazy(() => import('../forms/Lead'))
const Contact = lazy(() => import('../forms/Contact'))

const FormLoading = () => (
    <div className="card p-6">
        <div className="animate-pulse">
            <div className="space-y-4">
                <div className="h-4 bg-[var(--muted)]/20 rounded w-1/4"></div>
                <div className="h-12 bg-[var(--muted)]/10 rounded"></div>
                <div className="h-12 bg-[var(--muted)]/10 rounded"></div>
                <div className="h-12 bg-[var(--muted)]/10 rounded"></div>
                <div className="h-12 bg-[var(--muted)]/10 rounded"></div>
                <div className="h-10 bg-[var(--primary)]/20 rounded w-24"></div>
            </div>
        </div>
    </div>
)

export const LazyLead = (props) => (
    <Suspense fallback={<FormLoading />}>
        <Lead {...props} />
    </Suspense>
)

export const LazyContact = (props) => (
    <Suspense fallback={<FormLoading />}>
        <Contact {...props} />
    </Suspense>
)
