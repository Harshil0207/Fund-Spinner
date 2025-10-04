import SEOHead from "../../../../components/seo/SEOHead"

export default function BusinessLoan() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Unsecured Business Loan in India – Fast Funds, No Collateral | Fund Spinner"
                description="Get unsecured business loans up to ₹1 Crore with flexible tenure, quick disbursal, and CA-backed advisory. Perfect for SMEs, startups, and professionals."
                keywords={[
                    "Unsecured Business Loan India",
                    "Business Loan without Collateral",
                    "Fast Business Loan",
                    "SME Loan",
                    "Startup Business Loan",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Unsecured Business Loan",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    serviceType: "Business Loan",
                    description:
                        "Unsecured business funding up to ₹1 Crore with flexible tenure and quick approvals.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* Hero */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Business Loan | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Unsecured Business Loan in India – Fuel Your Growth Without Collateral</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">Quick funds, flexible repayment, and zero security required. With Fund Spinner, scaling your business has never been easier.</p>
                <a href="/contact" className="mt-6 inline-flex btn-primary shine">Apply for Business Loan Now</a>
            </section>

            {/* Punchlines */}
            <section className="mt-10 grid gap-6 md:grid-cols-3">
                {["For Startups, SMEs & Established Businesses", "Loans up to ₹1 Crore", "Instant Approvals | Zero Collateral | Hassle-Free"].map((t) => (
                    <div key={t} className="card p-6">{t}</div>
                ))}
            </section>

            {/* About */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">About the Loan</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">
                    We help entrepreneurs, SMEs, and professionals get the right unsecured business loan in India without pledging assets. From working capital to expansion, we connect you to the best banks & NBFCs for fast approvals and competitive rates.
                </p>
            </section>

            {/* Features */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                {["₹5 Lakhs to ₹1 Crore", "Flexible tenure up to 5 years", "No collateral required", "Quick disbursal within days", "Attractive interest rates", "Eligibility & documentation assistance"].map((f) => (
                    <div key={f} className="card p-5">✅ {f}</div>
                ))}
            </section>

            {/* Why Choose */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Why Choose Fund Spinner?</h2>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>👨‍💼 Chartered Accountant expertise – accurate advice, zero errors</li>
                    <li>🏦 Direct tie-ups with top banks & NBFCs</li>
                    <li>🔒 100% transparency, no hidden charges</li>
                    <li>⚡ End-to-end support – from application to disbursal</li>
                </ul>
            </section>

            {/* Who Can Apply */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Who Can Apply?</h2>
                <ul className="mt-3 grid gap-2 md:grid-cols-2 text-[var(--muted)]">
                    <li>Small & Medium Enterprises (SMEs)</li>
                    <li>Startups seeking growth capital</li>
                    <li>Professionals – doctors, CA, consultants, freelancers</li>
                    <li>Traders, retailers & service providers</li>
                </ul>
            </section>

            {/* Mini FAQ */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Business Loan FAQs</h2>
                <div className="mt-3 space-y-3 text-[var(--muted)]">
                    <div>
                        <div className="font-semibold">What is the interest rate for unsecured business loans?</div>
                        <p>Rates vary by eligibility, typically starting from 12% p.a. onwards.</p>
                    </div>
                    <div>
                        <div className="font-semibold">Can I get an unsecured loan without ITR?</div>
                        <p>Yes, with strong banking and turnover records, funding can still be arranged.</p>
                    </div>
                    <div>
                        <div className="font-semibold">What is the maximum tenure?</div>
                        <p>Generally 1 to 5 years, depending on lender policy and profile.</p>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Your Business Deserves Funding Without Barriers.</h2>
                <a href="/contact" className="mt-4 inline-flex btn-primary shine">Check Your Business Loan Eligibility Today</a>
            </section>
        </div>
    )
}


