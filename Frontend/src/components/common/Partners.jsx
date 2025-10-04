// Auto-load partner logos from assets/logos
// Add your logo files (png/svg/webp) to src/assets/logos/
export default function Partners() {
    const modules = import.meta.glob("../../assets/logos/*.{png,svg,webp,jpg,jpeg}", { eager: true })
    const logos = Object.values(modules).map((m) => m.default).slice(0, 12)

    if (!logos.length) return null

    return (
        <section className="mt-10">
            <div className="text-xs text-[var(--muted)]">Trusted by top lenders & partners</div>
            {/* <div className="mt-4 grid grid-cols-3 gap-4 md:grid-cols-6">
                {logos.map((src, i) => (
                    <div key={i} className="glass rounded-lg px-3 py-2 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
                        <img src={src} alt="Partner" className="h-8 w-auto object-contain grayscale hover:grayscale-0 transition" />
                    </div>
                ))}
            </div> */}
        </section>
    )
}


