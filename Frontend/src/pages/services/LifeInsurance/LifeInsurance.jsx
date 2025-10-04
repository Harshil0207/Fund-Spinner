import SEOHead from "../../../components/seo/SEOHead"
import Lead from "../../../components/forms/Lead"

export default function LifeInsurance() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead title="Life Insurance | Fund Spinner" description="Term, ULIP, Guaranteed Savings, Retirement, Health & Savings plans (Aditya Birla Capital partner)." />
            <h1 className="heading-font text-4xl">Life Insurance Plans</h1>
            <p className="mt-3 max-w-3xl text-[var(--muted)]">Protect your family and secure long-term goals with the right plan mix—guided by our experts.</p>

            <section className="mt-8 grid gap-8 md:grid-cols-2">
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Plan Categories</h2>
                    <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
                        <li>Term Insurance</li>
                        <li>ULIP</li>
                        <li>Guaranteed Savings</li>
                        <li>Retirement Plans</li>
                        <li>Health Plans</li>
                        <li>Savings Plans</li>
                    </ul>
                </div>
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Request a Consultation</h2>
                    <Lead defaultService="Life Insurance" />
                </div>
            </section>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Explore Popular Plan Details</h2>
                <ul className="mt-3 grid gap-2 md:grid-cols-2 text-[var(--muted)]">
                    <li>
                        <a className="underline" href="https://lifeinsurance.adityabirlacapital.com/term-insurance/" target="_blank" rel="noreferrer">Term Life Insurance</a>
                    </li>
                    <li>
                        <a className="underline" href="https://lifeinsurance.adityabirlacapital.com/ulip-plan/" target="_blank" rel="noreferrer">ULIP</a>
                    </li>
                    <li>
                        <a className="underline" href="https://lifeinsurance.adityabirlacapital.com/savings-plans/" target="_blank" rel="noreferrer">Guaranteed Savings</a>
                    </li>
                    <li>
                        <a className="underline" href="https://lifeinsurance.adityabirlacapital.com/retirement-and-pension-plans/" target="_blank" rel="noreferrer">Retirement Plans</a>
                    </li>
                    <li>
                        <a className="underline" href="https://lifeinsurance.adityabirlacapital.com/critical-illness-insurance/" target="_blank" rel="noreferrer">Health</a>
                    </li>
                    <li>
                        <a className="underline" href="https://lifeinsurance.adityabirlacapital.com/endowment-plan/" target="_blank" rel="noreferrer">Savings – Par</a>
                    </li>
                </ul>
            </section>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Investment Tools & Calculators</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">Estimate returns and compare options before you invest.</p>
                <ul className="mt-3 grid gap-2 md:grid-cols-2 text-[var(--muted)]">
                    <li>
                        <a className="underline" href="https://groww.in/calculators" target="_blank" rel="noreferrer">All Calculators (Groww)</a>
                    </li>
                    <li>
                        <span>MF vs Fixed Deposit Calculator</span>
                    </li>
                    <li>
                        <span>MF vs PPF Calculator</span>
                    </li>
                    <li>
                        <span>Other comparisons</span>
                    </li>
                </ul>
            </section>
        </div>
    )
}


