import SEOHead from "../../../../components/seo/SEOHead"

export default function BalanceTransferTopup() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Loan Balance Transfer & Top-Up – Save More, Get Extra Funds | Fund Spinner"
                description="Cut EMIs with lower interest and unlock top-up funds without new loans. Smooth process with CA-backed guidance."
                keywords={["Loan Balance Transfer", "Top-Up Loan", "Reduce EMI", "Best Balance Transfer DSA"]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Balance Transfer & Top-Up",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    description:
                        "Lower EMIs via balance transfer and get additional funds with a top-up facility.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* Hero */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Balance Transfer & Top-Up | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Balance Transfer & Top-Up Loans with Fund Spinner</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">High EMIs dragging your profits? Switch smartly—pay less, save more, and get extra funds when you need them.</p>
                <div className="mt-6 flex gap-3">
                    <a href="/contact" className="btn-primary shine">Check Transfer Savings</a>
                    <a href="/contact" className="glass rounded-full px-5 py-3">Apply for Top-Up</a>
                </div>
            </section>

            {/* Benefits */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                {["Reduced EMIs with lower interest rates", "Flexible repayment to ease cash flow", "Top-up facility for additional funds", "Smooth, transparent process with expert guidance"].map((f) => (
                    <div key={f} className="card p-5">✅ {f}</div>
                ))}
            </section>

            {/* CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Start Saving Instantly</h2>
                <a href="/contact" className="mt-4 inline-flex btn-primary shine">Check Eligibility for Balance Transfer</a>
            </section>
        </div>
    )
}


