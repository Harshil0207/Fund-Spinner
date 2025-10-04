import SEOHead from "../../../../components/seo/SEOHead"

export default function ShopLoan() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Shop Purchase Loan in India | Easy Approvals & Best Rates – Fund Spinner"
                description="Turn your dream shop into reality with tailor-made funding. Fast approvals, 20+ bank tie-ups, CA guidance, flexible tenures, balance transfer & top-up. Apply now."
                keywords={[
                    "Shop Purchase Loan",
                    "Shop Loan India",
                    "Commercial Property Loan",
                    "Best Shop Loan DSA",
                    "Fund Spinner Shop Loan",
                    "Balance Transfer Shop Loan",
                    "Top-up Shop Loan",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Shop Purchase Loan",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    serviceType: "Commercial Shop Loan",
                    description:
                        "Shop purchase financing with CA guidance, 20+ bank tie-ups, fast approvals, and flexible tenures.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* 1. Hero Banner */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Shop Purchase Loan | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Apna Dukan, Apna Future – Shop Loan Made Easy with Fund Spinner</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">Turn your dream shop into reality with tailor-made funding solutions.</p>
                <div className="mt-6">
                    <a href="/contact" className="btn-primary shine">Apply for Shop Loan Now</a>
                </div>
            </section>

            {/* 2. Quick Value Punch */}
            <section className="mt-10 grid gap-6 md:grid-cols-3">
                {[
                    { t: "Fast Approvals", s: "Minimum paperwork, maximum speed" },
                    { t: "Bank Tie-ups", s: "Access to 20+ banks & NBFCs" },
                    { t: "Expert CA Guidance", s: "Finance decisions backed by CAs" },
                ].map((b) => (
                    <div className="card p-6" key={b.t}>
                        <div className="font-semibold">{b.t}</div>
                        <p className="mt-1 text-sm text-[var(--muted)]">{b.s}</p>
                    </div>
                ))}
            </section>

            {/* 3. About the Loan */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">What is a Shop Purchase Loan?</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">
                    A Shop Purchase Loan helps you buy your own commercial space without burning your savings. Whether you’re a
                    retailer, wholesaler, or service provider – Fund Spinner ensures your shop is financed at the best rates with
                    hassle-free approval.
                </p>
            </section>

            {/* 4. Features & Benefits */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                {[
                    "No capping on Loan Amount (depending on profile)",
                    "Flexible repayment tenures",
                    "Attractive interest rates via multiple banks",
                    "Balance transfer & top-up facility available",
                    "CA-backed financial planning to save tax & EMI burden",
                ].map((f) => (
                    <div key={f} className="card p-5">✅ {f}</div>
                ))}
            </section>

            {/* 5. Why Choose Fund Spinner */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Why Entrepreneurs Choose Fund Spinner for Shop Loans?</h2>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>📊 CA Expertise: Strategic financial advisory beyond loan processing.</li>
                    <li>🏦 Banking Network: 20+ banks & NBFCs → best rates assured.</li>
                    <li>⏱ End-to-End Support: From eligibility to disbursal, we do the heavy lifting.</li>
                    <li>🤝 Transparent Process: No hidden charges, no false promises.</li>
                </ul>
            </section>

            {/* 6. Success Snapshot */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Real Clients. Real Stories.</h2>
                <p className="mt-3 text-[var(--muted)]">
                    🗣 “Thanks to Fund Spinner, I became the proud owner of my shop in just 18 days – and saved ₹8,000/month on EMIs through balance transfer!”
                </p>
            </section>

            {/* 7. Eligibility & Documents */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="card p-6">
                    <h3 className="font-semibold">Eligibility</h3>
                    <ul className="mt-2 list-disc pl-5 text-[var(--muted)]">
                        <li>Age: 21 – 60 years</li>
                        <li>Stable business income or salary proof</li>
                        <li>Good repayment history</li>
                    </ul>
                </div>
                <div className="card p-6">
                    <h3 className="font-semibold">Documents Needed</h3>
                    <ul className="mt-2 list-disc pl-5 text-[var(--muted)]">
                        <li>KYC & PAN</li>
                        <li>ITR & Financials</li>
                        <li>Shop/property documents</li>
                    </ul>
                </div>
            </section>

            {/* 8. Strong CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Your Shop. Your Identity. Let’s Fund It Today.</h2>
                <div className="mt-4 flex gap-3">
                    <a href="/contact" className="glass rounded-full px-5 py-3">Check Eligibility Now</a>
                    <a href="/contact" className="btn-primary shine">Apply for Shop Loan</a>
                </div>
            </section>

            {/* 9. Lead Form (Simple) */}
            <section className="mt-10 card p-6">
                <h3 className="heading-font text-xl">Quick Enquiry</h3>
                <form className="mt-4 grid gap-3 md:grid-cols-3">
                    <input className="glass rounded-lg px-4 py-3" placeholder="Name" />
                    <input className="glass rounded-lg px-4 py-3" placeholder="Mobile" />
                    <input className="glass rounded-lg px-4 py-3" placeholder="Loan Requirement" />
                </form>
                <a href="/contact" className="mt-4 inline-flex btn-primary shine">Submit Enquiry</a>
            </section>
        </div>
    )
}


