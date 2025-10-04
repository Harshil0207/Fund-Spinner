import SEOHead from "../../../../components/seo/SEOHead"

export default function ProjectFinance() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Project Finance – Structured Capital for Large-Scale Ventures | Fund Spinner"
                description="Tailored financial structuring, bank/NBFC networks, and expert advisory for long-term project finance."
                keywords={["Project Finance India", "Structured Capital", "Long-term Funding", "NBFC Project Funding"]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Project Finance",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    description:
                        "Structured capital solutions with detailed viability assessment and end-to-end advisory.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* Hero */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Project Finance | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Project Finance with Fund Spinner</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">Every landmark project starts with a bold idea. We make sure funding isn’t the hurdle between you and success.</p>
            </section>

            {/* Why Us */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Why businesses trust us for Project Finance</h2>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>🚀 Tailored financial structuring for large projects</li>
                    <li>💼 Access to top banks & NBFC networks across India</li>
                    <li>🔍 Expert guidance on compliance, documentation & viability reports</li>
                    <li>🤝 End-to-end partnership till funds are in place</li>
                </ul>
            </section>

            {/* CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Let’s build your big dream together</h2>
                <a href="/contact" className="mt-4 inline-flex btn-primary shine">Get Custom Project Finance Solutions</a>
            </section>
        </div>
    )
}


