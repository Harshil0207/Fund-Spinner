import SEOHead from "../../../../components/seo/SEOHead"

export default function MortgageLoan() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Mortgage Loan Services in India | Loan Against Property – Fund Spinner"
                description="Unlock the value of your property with CA-guided mortgage solutions. Faster approvals, top-up, balance transfer, and tailored advisory. Apply now."
                keywords={[
                    "Mortgage Loan Services India",
                    "Loan Against Property Experts",
                    "Best Mortgage Loan DSA",
                    "Fund Spinner Chartered Accountants Mortgage Solutions",
                    "Mortgage Loan",
                    "Top-Up on Mortgage",
                    "Mortgage Balance Transfer",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Mortgage Loan Services",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    serviceType: "Loan Against Property, Balance Transfer, Top-Up",
                    description:
                        "CA-guided mortgage loan services: loan against property, top-up, balance transfer, and end-to-end support.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* Hero Section */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Mortgage Loan | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Turn Your Property Into Power – Get Instant Mortgage Loan Assistance</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">
                    Unlock the value of your property with Fund Spinner’s expert CA-guided mortgage solutions. Faster approvals,
                    smarter funding.
                </p>
                <div className="mt-6">
                    <a href="/contact" className="btn-primary shine">Check Eligibility Now</a>
                </div>
            </section>

            {/* Section 1 – The Problem */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Struggling with cash flow while owning valuable property?</h2>
                <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
                    <li>Banks confuse you with complex paperwork.</li>
                    <li>Hidden charges & delays drain your time.</li>
                    <li>Wrong choices = higher EMIs & stress.</li>
                </ul>
            </section>

            {/* Section 2 – The Fund Spinner Edge */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Why Choose Fund Spinner for Mortgage Loans?</h2>
                    <ul className="mt-3 space-y-2 text-[var(--muted)]">
                        <li>• <span className="font-semibold">CA Advantage:</span> Chartered Accountants guiding every step.</li>
                        <li>• <span className="font-semibold">Banking Leverage:</span> Direct tie-ups with 20+ banks/NBFCs for best deals.</li>
                        <li>• <span className="font-semibold">Tailored Strategy:</span> Advisory-driven, not just product pushing.</li>
                        <li>• <span className="font-semibold">End-to-End Support:</span> From paperwork to disbursal, handholding till the end.</li>
                    </ul>
                </div>
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Our Mortgage Loan Solutions</h2>
                    <ul className="mt-3 space-y-2 text-[var(--muted)]">
                        <li>✅ <span className="font-semibold">Loan Against Property</span> – Funds against residential or commercial property.</li>
                        <li>✅ <span className="font-semibold">Top-Up on Existing Loan</span> – Extra cash without extra stress.</li>
                        <li>✅ <span className="font-semibold">Balance Transfer</span> – Shift to lower EMI plans & save big.</li>
                        <li>✅ <span className="font-semibold">Customized Loan Advisory</span> – CA-guided solutions aligned to your goals.</li>
                    </ul>
                </div>
            </section>

            {/* Section 4 – Success Snapshot */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Real Clients. Real Stories.</h2>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>💬 “Fund Spinner helped me get a ₹50L loan against my office property in just 9 days. Saved me from shutting down my business!”</li>
                    <li>💬 “Switched my mortgage loan & saved ₹12,000/month on EMIs!”</li>
                </ul>
            </section>

            {/* Section 5 – CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Your Property Holds The Key To Your Dreams</h2>
                <p className="mt-2 max-w-2xl text-[var(--muted)]">
                    Don’t let cash crunch stop you. Let Fund Spinner unlock quick, reliable mortgage funding for you.
                </p>
                <a href="/contact" className="mt-4 inline-flex btn-primary shine">Apply for Mortgage Loan Now</a>
            </section>
        </div>
    )
}


