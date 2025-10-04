import SEOHead from "../../../../components/seo/SEOHead"

export default function OverdraftCashCredit() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Overdraft & Cash Credit Finance – Flexible Working Capital | Fund Spinner"
                description="Smart OD & CC finance for SMEs, traders, and professionals. Instant access to funds, pay interest only on usage, and renew annually."
                keywords={[
                    "Overdraft Finance India",
                    "Cash Credit Facility",
                    "Working Capital OD CC",
                    "OD CC Loan for Business",
                    "Fund Spinner OD CC",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Overdraft & Cash Credit",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    serviceType: "OD & CC Working Capital",
                    description:
                        "Working capital facilities with interest on utilization, renewable terms, and CA-backed structuring.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* Hero Section */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Overdraft & Cash Credit | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Overdraft & Cash Credit Finance – Power Your Business with Unlimited Flexibility</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">
                    Smart working capital solutions designed for SMEs, traders, and growing businesses. Access funds whenever you
                    need – pay interest only on what you use.
                </p>
                <div className="mt-6 flex gap-3">
                    <a href="/contact" className="btn-primary shine">Check Your Eligibility Now</a>
                    <a href="/contact" className="glass rounded-full px-5 py-3">Talk to Our Experts</a>
                </div>
            </section>

            {/* Highlight Banner */}
            <section className="mt-10 grid gap-6 md:grid-cols-4">
                {[
                    "Instant access to funds",
                    "Flexible repayment – interest only on utilized amount",
                    "Partnered with top banks & NBFCs",
                    "Guided by Chartered Accountants",
                ].map((f) => (
                    <div key={f} className="card p-5">✅ {f}</div>
                ))}
            </section>

            {/* About Section */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">About OD & CC Finance</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">
                    Every business faces cash flow ups and downs. OD & CC finance in India are the smartest way to keep operations
                    smooth. We structure the right limits so liquidity stays healthy without blocking assets.
                </p>
            </section>

            {/* Loan Features */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                {[
                    "No fixed credit limit* (profile-based)",
                    "Pay interest only on amount utilized",
                    "Renewable annually with easy terms",
                    "Backed by stock/debtors (for CC); OD can be secured/unsecured",
                    "Uninterrupted working capital flow",
                ].map((f) => (
                    <div key={f} className="card p-5">✅ {f}</div>
                ))}
            </section>

            {/* Why Choose */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Why Choose Fund Spinner?</h2>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>👨‍💼 CA Expertise: Chartered Accountants guiding your structuring</li>
                    <li>🏦 Direct Banking Network: Strong tie-ups with leading banks & NBFCs</li>
                    <li>🔒 100% Transparency: No hidden charges</li>
                    <li>📊 Tailor-Made Solutions: Structured OD & CC facilities as per business needs</li>
                </ul>
            </section>

            {/* Audience */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Who Benefits from OD & CC Finance?</h2>
                <ul className="mt-3 grid gap-2 md:grid-cols-2 text-[var(--muted)]">
                    <li>Retailers & wholesalers</li>
                    <li>Manufacturers & exporters</li>
                    <li>Traders & distributors</li>
                    <li>Professionals (Doctors, CAs, Consultants)</li>
                </ul>
            </section>

            {/* FAQ */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">OD & CC – Mini FAQ</h2>
                <div className="mt-3 space-y-3 text-[var(--muted)]">
                    <div>
                        <div className="font-semibold">How much loan limit can I get?</div>
                        <p>Depends on turnover, banking history & financials. Can go from ₹10 Lakhs to ₹100 Crores+.</p>
                    </div>
                    <div>
                        <div className="font-semibold">Can I use OD/CC for any business purpose?</div>
                        <p>Yes—working capital, supplier payments, inventory purchase, or seasonal needs.</p>
                    </div>
                    <div>
                        <div className="font-semibold">Do I need collateral?</div>
                        <p>CC typically backed by stock/debtors. OD can be secured or unsecured based on profile and schemes.</p>
                    </div>
                    <div>
                        <div className="font-semibold">Biggest advantage over term loans?</div>
                        <p>You pay interest only on the amount used; not the entire sanction.</p>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Liquidity is the backbone of every business.</h2>
                <div className="mt-4 flex gap-3">
                    <a href="/contact" className="btn-primary shine">Apply for OD/CC Loan Today</a>
                    <a href="/contact" className="glass rounded-full px-5 py-3">Get Free Consultation with CA Experts</a>
                </div>
            </section>
        </div>
    )
}


