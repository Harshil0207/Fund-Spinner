import SEOHead from "../../../../components/seo/SEOHead"

export default function PersonalLoan() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Personal Loan in India – Quick, Easy & Hassle-Free | Fund Spinner"
                description="Instant personal loan without collateral. Higher eligibility, competitive interest, flexible EMIs, and zero foreclosure charges. Apply online."
                keywords={["Personal Loan India", "Apply Personal Loan Online", "No Collateral Personal Loan", "Low Interest Personal Loan"]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Personal Loan",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    description:
                        "Personal loans for all needs with flexible tenure, competitive rates, and fast disbursal.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* Hero */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Personal Loan | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Personal Loans with Fund Spinner – Quick, Easy & Hassle-Free</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">
                    Funds for vacation, wedding, home renovation, or medical needs—without collateral. Fast processing, minimal paperwork, and full transparency.
                </p>
                <a href="/contact" className="mt-6 inline-flex btn-primary shine">Apply for Personal Loan</a>
            </section>

            {/* Features */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                {["Higher Loan Eligibility", "Competitive Interest Rates", "Flexible Tenure & EMI Options", "Zero Foreclosure Charges", "Multiple Bank Tie-ups"].map((f) => (
                    <div key={f} className="card p-5">✅ {f}</div>
                ))}
            </section>

            {/* About */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Why Fund Spinner?</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">Professional CA-backed guidance ensures you get the best offer, the right tenure, and the lowest total cost over time.</p>
            </section>

            {/* Bottom CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Get Instant Access to Funds</h2>
                <div className="mt-4 flex gap-3">
                    <a href="/contact" className="glass rounded-full px-5 py-3">Check Eligibility</a>
                    <a href="/contact" className="btn-primary shine">Apply Now</a>
                </div>
            </section>
        </div>
    )
}


