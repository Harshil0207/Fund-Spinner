import SEOHead from "../../../../components/seo/SEOHead"

export default function MachineryLoan() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Machinery Loan – Upgrade, Expand, Modernize | Fund Spinner"
                description="Finance your equipment needs with quick approvals, competitive rates, and CA-backed advisory. Boost productivity and scale confidently."
                keywords={["Machinery Loan", "Equipment Finance", "Industrial Loan", "NBFC Machinery Funding"]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Machinery Loan",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    description:
                        "Loans for purchasing or upgrading machinery with end-to-end support and structured solutions.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* Hero */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Machinery Loan | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Machinery Loans with Fund Spinner</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">Upgrade, expand, and modernize your business with easy machinery loans—no stress, just smooth funding.</p>
                <a href="/contact" className="mt-6 inline-flex btn-primary shine">Get Machinery Loan Quote</a>
            </section>

            {/* Benefits */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                {["Purchase new or upgraded machinery without straining cash flow", "Increase production efficiency and output", "Stay ahead with advanced technology", "Unlock new opportunities with better infrastructure"].map((f) => (
                    <div key={f} className="card p-5">✅ {f}</div>
                ))}
            </section>

            {/* Why Us */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Why Fund Spinner?</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">We design the right financing option, facilitate approvals, and ensure you focus on growth while we handle the funding.</p>
            </section>

            {/* CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Power Your Business with the Right Tools</h2>
                <div className="mt-4 flex gap-3">
                    <a href="/contact" className="glass rounded-full px-5 py-3">Check Eligibility</a>
                    <a href="/contact" className="btn-primary shine">Apply for Machinery Loan</a>
                </div>
            </section>
        </div>
    )
}


