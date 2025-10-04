import SEOHead from "../../../components/seo/SEOHead"

export default function MutualFunds() {
    return (
        <div className="container-px mx-auto py-10">
            <SEOHead
                title="Mutual Funds | Fund Spinner"
                description="Pooled investment managed by professionals. Invest via SIP or lumpsum across equity, debt, hybrid, ELSS."
                keywords={["Mutual Funds", "SIP", "Lumpsum", "ELSS", "Equity", "Debt", "Hybrid", "AMCs"]}
            />

            {/* Hero / Intro */}
            <section className="reveal">
                <h1 className="heading-font text-4xl md:text-5xl">Mutual Funds</h1>
                <p className="mt-3 max-w-3xl text-[var(--muted)]">Mutual funds pool money from many investors and invest in a diversified portfolio of equity, debt, or other assets under professional management. Open-ended schemes offer liquidity, SIPs enable disciplined investing, and ELSS provides tax benefits.</p>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    {[
                        { title: "Professional Management", desc: "Fund managers make data-driven decisions across cycles." },
                        { title: "Diversification", desc: "Risk spread across sectors, market-caps, and instruments." },
                        { title: "Liquidity", desc: "Buy/sell at NAV on business days for most open-ended funds." },
                        { title: "SIP Friendly", desc: "Start small, invest regularly, average cost over time." },
                        { title: "Regulated & Transparent", desc: "SEBI oversight, NAV disclosures, fact-sheets." },
                        { title: "Accessible", desc: "Low minimums, online onboarding, and paperless KYC." },
                    ].map((c) => (
                        <div key={c.title} className="card p-5 hover-lift">
                            <div className="text-lg font-semibold">{c.title}</div>
                            <p className="mt-1 text-sm text-[var(--muted)]">{c.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Know About Mutual Funds */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="card p-6">
                    <div className="heading-font text-2xl">Know About Mutual Fund</div>
                    <p className="mt-2 text-[var(--muted)]">Mutual funds invest across equity, debt, or hybrid assets to balance return and risk. Diversification helps reduce single-stock risk, while SIPs enable steady wealth creation. Choose categories aligned to your goals and risk appetite.</p>
                    <a href="/contact" className="mt-4 inline-flex btn-primary shine">Book a free consultation</a>
                </div>
                <div className="card p-6">
                    <div className="heading-font text-2xl">Investment Methods</div>
                    <ul className="mt-3 space-y-2 text-[var(--muted)]">
                        <li><span className="font-semibold">SIP (Systematic Investment Plan):</span> Invest fixed amounts monthly; reduces timing risk and builds discipline. Example: ₹10,000/month for 10 years.</li>
                        <li><span className="font-semibold">Lumpsum:</span> One-time investment; higher timing risk, suits long-term horizon and surplus capital. Example: ₹12,00,000 invested at once.</li>
                    </ul>
                    <a href="/mutual-funds" className="mt-4 inline-flex glass rounded-full px-5 py-3">Compare SIP vs Lumpsum</a>
                </div>
            </section>

            {/* Advantages */}
            <section className="mt-10 card p-6">
                <div className="heading-font text-2xl">Advantages of Mutual Funds</div>
                <ul className="mt-3 grid gap-2 md:grid-cols-2 text-[var(--muted)]">
                    <li>Professional management and asset allocation</li>
                    <li>Diversification reduces concentration risk</li>
                    <li>Liquidity in open-ended schemes (buy/sell at NAV)</li>
                    <li>Flexible SIP/Lumpsum options</li>
                    <li>Cost-effective access and regulatory transparency</li>
                </ul>
            </section>

            {/* How to Choose */}
            <section className="mt-10 card p-6">
                <div className="heading-font text-2xl">How to Choose the Best Mutual Funds?</div>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                    <li>Define goals (growth, income, tax-saving) and assess risk tolerance.</li>
                    <li>Review performance vs benchmark/category; consistency matters.</li>
                    <li>Check expense ratio; lower costs improve net returns.</li>
                    <li>Evaluate fund manager track record and portfolio composition.</li>
                    <li>Match investment horizon; consider ELSS tax implications (3-year lock-in).</li>
                </ul>
                <a href="/contact" className="mt-4 inline-flex btn-primary shine">Book a free consultation</a>
            </section>

            {/* Types of Mutual Funds (by Asset Class) */}
            <section className="mt-10 grid gap-6 md:grid-cols-3">
                <div className="card p-6">
                    <div className="heading-font text-2xl">Equity Mutual Funds</div>
                    <p className="mt-2 text-[var(--muted)]">Invest in company shares; suited for long-term growth and higher risk tolerance. Includes large/mid/small-cap and sector/thematic funds.</p>
                </div>
                <div className="card p-6">
                    <div className="heading-font text-2xl">Debt Mutual Funds</div>
                    <p className="mt-2 text-[var(--muted)]">Invest in bonds, G-Secs, and money-market instruments; aim for stability and income—suited to short-to-medium horizons.</p>
                </div>
                <div className="card p-6">
                    <div className="heading-font text-2xl">Hybrid Funds</div>
                    <p className="mt-2 text-[var(--muted)]">Blend equity and debt to balance risk and return. Aggressive, conservative, and balanced allocations available.</p>
                </div>
            </section>

            {/* AMCs */}
            <section className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="card p-6">
                    <div className="heading-font text-2xl">Asset Management Companies (AMCs)</div>
                    <p className="mt-2 text-[var(--muted)]">AMCs handle research, asset allocation, portfolio construction, and performance review with trustee oversight.</p>
                    <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
                        <li>Check reputation, fund manager credibility, track record, and fees</li>
                        <li>Governed by SEBI, AMFI; bank sponsors also by RBI</li>
                        <li>Comparable reliability to banks due to regulatory supervision</li>
                    </ul>
                </div>
                <div className="card p-6">
                    <div className="heading-font text-2xl">Investment Tools & Calculators</div>
                    <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
                        <li>SIP, Lumpsum, SWP, Step-up SIP</li>
                        <li>MF vs FD, MF vs PPF comparisons</li>
                        <li>EMI & goal-based calculators</li>
                    </ul>
                </div>
            </section>

            {/* CTA */}
            <section className="mt-10 card p-6">
                <div className="heading-font text-2xl">Start Your Mutual Fund Journey</div>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">Speak to our experts to align funds with your goals, risk profile, and tax needs. We’ll help you construct SIPs and portfolios that compound over time.</p>
                <a href="/contact" className="mt-4 inline-flex btn-primary shine">Book a free consultation</a>
            </section>
        </div>
    )
}

