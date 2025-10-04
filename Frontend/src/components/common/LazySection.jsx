import { lazy, Suspense } from 'react'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'

const LazySection = ({
    children,
    fallback = null,
    threshold = 0.1,
    rootMargin = '100px',
    className = ''
}) => {
    const [ref, isIntersecting] = useIntersectionObserver({
        threshold,
        rootMargin
    })

    const defaultFallback = (
        <div className={`${className} animate-pulse`}>
            <div className="h-8 bg-[var(--muted)]/20 rounded mb-4"></div>
            <div className="h-32 bg-[var(--muted)]/10 rounded"></div>
        </div>
    )

    return (
        <div ref={ref} className={className}>
            {isIntersecting ? (
                <Suspense fallback={fallback || defaultFallback}>
                    {children}
                </Suspense>
            ) : (
                fallback || defaultFallback
            )}
        </div>
    )
}

export default LazySection
