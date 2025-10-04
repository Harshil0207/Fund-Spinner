import SEOHead from "../../../../components/seo/SEOHead"

export default function HomeLoan() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead
                title="Home Loan Services in India | Best Rates, Easy Approvals – Fund Spinner"
                description="Apply for Home Loan with Fund Spinner. Get best interest rates, quick approvals, balance transfer, and top-up options. Trusted CA-backed DSA partner with leading banks across India."
                keywords={[
                    "Home Loan",
                    "Home Loan in India",
                    "Best Home Loan Rates",
                    "Home Loan Balance Transfer",
                    "Home Loan Top Up",
                    "DSA Home Loan Services",
                    "Apply for Home Loan Online",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    name: "Home Loan Services",
                    provider: { "@type": "Organization", name: "Fund Spinner" },
                    areaServed: "India",
                    description:
                        "Home loan services including new loans, balance transfers, and top-ups via CA-backed DSA partnerships.",
                    offers: { "@type": "Offer", availability: "https://schema.org/InStock" },
                }}
            />

            <div className="fade-in-up">
                <div className="text-sm uppercase tracking-wider text-[var(--muted)]">Home Loan Services | Fund Spinner</div>
                <h1 className="heading-font mt-2 text-4xl md:text-5xl">Home Loan Services Made Easy with Fund Spinner</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">
                    Your trusted partner for Home Loans, Balance Transfers, and Top-Ups. Owning a dream home is one of life’s
                    biggest milestones—and at Fund Spinner, we make this journey smooth, stress-free, and financially smart. As
                    official DSA partners with leading banks, we provide clients with the best loan deals, transparent guidance,
                    and expert CA-backed support at every step.
                </p>
                <div className="mt-6 flex gap-3">
                    <a href="/contact" className="btn-primary shine">Apply Now – Connect with Our Experts</a>
                    <a href="/loans/balance-transfer-topup" className="glass rounded-full px-5 py-3">Explore Balance Transfer</a>
                </div>
            </div>

            <section className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Why Choose Fund Spinner for Your Home Loan?</h2>
                    <ul className="mt-3 space-y-2 text-[var(--muted)]">
                        <li>✅ Tie-ups with multiple banks for the most competitive interest rates</li>
                        <li>✅ Faster approvals with doorstep service and easy documentation</li>
                        <li>✅ Chartered Accountant-backed financial advisory for smarter borrowing</li>
                        <li>✅ Transparency and trust at every step—no hidden surprises</li>
                    </ul>
                </div>
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Our Home Loan Offerings</h2>
                    <ul className="mt-3 space-y-2 text-[var(--muted)]">
                        <li>
                            <span className="font-semibold">New Home Loan:</span> Buy your dream home with a loan tailored to your income,
                            repayment capacity, and future goals.
                        </li>
                        <li>
                            <span className="font-semibold">Home Loan Balance Transfer:</span> Already have a loan? Switch to a lower interest rate and
                            reduce your EMIs significantly.
                        </li>
                        <li>
                            <span className="font-semibold">Home Loan Top-Up:</span> Need extra funds for renovation, education, or emergencies? Avail a
                            top-up on your existing loan easily.
                        </li>
                        <li>
                            <span className="font-semibold">Loan Against Property (optional):</span> Unlock your property’s value and get a secured loan for
                            personal or business needs at affordable interest rates.
                        </li>
                    </ul>
                </div>
            </section>

            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">The Fund Spinner Advantage</h2>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">
                    Unlike typical agents, Fund Spinner is powered by Chartered Accountants who bring financial expertise to your
                    loan journey. We don’t just process your application—we help you check eligibility smartly, choose the right
                    bank and product, negotiate better terms, and save more in the long run.
                </p>
                <p className="mt-3 text-sm text-[var(--muted)]">💡 “With Fund Spinner, your home loan isn’t just approved—it’s optimized.”</p>
            </section>

            <section className="mt-10 card p-6">
                <h2 className="heading-font text-2xl">Success Stories from Our Clients</h2>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>⭐ “I transferred my loan through Fund Spinner and saved ₹6,000 every month on EMIs!”</li>
                    <li>⭐ “Super quick approval and best rate—buying my first home was stress-free.”</li>
                </ul>
                <p className="mt-2 text-xs text-[var(--muted)]">(We’ll showcase detailed testimonials on the main loan/services page.)</p>
            </section>

            <section className="mt-10">
                <h2 className="heading-font text-2xl">Apply for a Home Loan Today</h2>
                <p className="mt-2 max-w-2xl text-[var(--muted)]">
                    Ready to step into your dream home? Fill out our simple form and let Fund Spinner’s experts get the best loan
                    option for you.
                </p>
                <a href="/contact" className="mt-4 inline-flex btn-primary shine">Apply Now – Connect with Our Experts</a>
            </section>

            <p className="mt-10 text-xs text-[var(--muted)]">
                Fund Spinner acts as a Direct Selling Agent (DSA) of leading banks. Loan sanction and disbursal are at the sole
                discretion of the bank, as per eligibility and credit norms.
            </p>
        </div>
    )
}


