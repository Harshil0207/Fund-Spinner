import SEOHead from "../../../../components/seo/SEOHead"

export default function CarLoan() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Car Loan in India – Fast Approval, Low Interest, Easy EMIs | Fund Spinner"
                description="Get new/used car loans with low interest rates, up to 90% funding, flexible tenures, and quick approvals. Compare multiple banks with CA-backed guidance."
                keywords={[
                    "Car Loan in India",
                    "Lowest Car Loan Interest Rates",
                    "Car Loan Balance Transfer",
                    "New Car Loan",
                    "Used Car Loan",
                    "Apply Car Loan Online",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Car Loan Services",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    serviceType: "Car Loan",
                    description:
                        "Car loans for new and used vehicles with best rates, up to 90% funding, and CA-backed advisory.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            {/* Hero Banner */}
            <section className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Car Loan | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Car Loan in India – Fast Approval, Low Interest, Easy EMIs</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">
                    Turn your dream car into reality with Fund Spinner’s hassle-free car loan services. Whether brand-new or pre-owned,
                    we secure the best deal, lowest EMI, and quick approval.
                </p>
                <div className="mt-6">
                    <a href="/contact" className="btn-primary shine">Apply for Car Loan Now</a>
                </div>
            </section>

            {/* Quick Value Punch */}
            <section className="mt-10 grid gap-6 md:grid-cols-3">
                {[
                    { t: "Instant Approval", s: "Submit online and get quick decisions" },
                    { t: "Lowest Rates", s: "We compare offers across banks" },
                    { t: "Multiple Banks", s: "Tie-ups with top banks & NBFCs" },
                ].map((b) => (
                    <div className="card p-6" key={b.t}>
                        <div className="font-semibold">{b.t}</div>
                        <p className="mt-1 text-sm text-[var(--muted)]">{b.s}</p>
                    </div>
                ))}
            </section>

            {/* About the Loan */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">About the Car Loan</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">
                    Buying a car is more than just a purchase—it’s an emotion. As Chartered Accountants & trusted DSA partners, we
                    connect you with the right bank and negotiate the lowest rates so you save big and drive sooner.
                </p>
            </section>

            {/* Features */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                {[
                    "Car Loan for New & Used Cars",
                    "Up to 90% Funding of On-Road Price",
                    "Tenure Options from 1 to 7 Years",
                    "Easy Car Loan Balance Transfer Facility",
                    "Doorstep Documentation Support",
                ].map((f) => (
                    <div key={f} className="card p-5">✅ {f}</div>
                ))}
            </section>

            {/* Why Choose */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Why Choose Fund Spinner for Your Car Loan?</h2>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>👨‍💼 CA Expertise: Professional advisory beyond just loan processing.</li>
                    <li>🏦 Multiple Bank Tie-ups: Get the best car loan interest rate from top banks & NBFCs.</li>
                    <li>🔒 100% Transparency: No hidden charges, only clear guidance.</li>
                    <li>⚡ Faster Processing: From paperwork to disbursal, we make it quick and smooth.</li>
                </ul>
            </section>

            {/* FAQ */}
            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Car Loan FAQs</h2>
                <div className="mt-3 space-y-3 text-[var(--muted)]">
                    <div>
                        <div className="font-semibold">What is the minimum interest rate for car loans in India?</div>
                        <p>Car loan interest rates usually start from 8% p.a. We help you compare and choose the lowest.</p>
                    </div>
                    <div>
                        <div className="font-semibold">Can I get a car loan for a used car?</div>
                        <p>Yes, we facilitate used car loans with competitive rates and flexible EMIs.</p>
                    </div>
                    <div>
                        <div className="font-semibold">How much car loan can I get?</div>
                        <p>Finance up to 90% of the on-road price depending on eligibility.</p>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="mt-10">
                <h2 className="heading-font text-2xl">Your Car Is Waiting. Get the Best Car Loan Today!</h2>
                <div className="mt-4 flex gap-3">
                    <a href="/contact" className="glass rounded-full px-5 py-3">Check Eligibility Instantly</a>
                    <a href="/contact" className="btn-primary shine">Apply Car Loan Online Now</a>
                </div>
            </section>
        </div>
    )
}


