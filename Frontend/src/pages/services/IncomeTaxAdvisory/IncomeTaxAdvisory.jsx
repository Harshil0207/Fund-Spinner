import SEOHead from "../../../components/seo/SEOHead"
import Lead from "../../../components/forms/Lead"

export default function IncomeTaxAdvisory() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead title="Income Tax Advisory | Fund Spinner" description="PAN, ITR filing, audits, and TDS compliance services." />
            {/* Hero Section */}
            <h1 className="heading-font text-4xl">Income Tax Advisory Services by Chartered Accountants</h1>
            <p className="mt-3 max-w-3xl text-[var(--muted)]">From PAN to ITR, Audits to TDS—Fund Spinner’s Chartered Accountants deliver accurate, transparent, and stress-free tax solutions.</p>
            <a href="/contact" className="mt-4 inline-flex btn-primary shine">Talk to Our Tax Experts</a>

            {/* Section 1: Why Choose */}
            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Why Choose Fund Spinner?</h2>
                <p className="mt-2 text-[var(--muted)]">At Fund Spinner, taxation is handled by qualified Chartered Accountants with years of expertise. We ensure 100% compliance, timely filings, and personalized tax strategies tailored to individuals and businesses alike.</p>
                <ul className="mt-3 grid gap-2 md:grid-cols-2 text-[var(--muted)]">
                    <li>✅ Backed by Chartered Accountants</li>
                    <li>✅ Accurate & Compliant</li>
                    <li>✅ Transparent Process</li>
                    <li>✅ Pan-India Support</li>
                </ul>
            </section>

            {/* Section 2: Core Services */}
            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Our Core Services</h2>
                <div className="mt-3 grid gap-3 md:grid-cols-4 text-[var(--muted)]">
                    <div className="glass rounded-lg p-4">
                        <div className="font-semibold">PAN Card Application</div>
                        <p className="text-sm mt-1">Hassle-free PAN application and corrections with expert guidance.</p>
                    </div>
                    <div className="glass rounded-lg p-4">
                        <div className="font-semibold">Income Tax Return (ITR)</div>
                        <p className="text-sm mt-1">Timely and accurate filing to maximize refunds and ensure compliance.</p>
                    </div>
                    <div className="glass rounded-lg p-4">
                        <div className="font-semibold">Tax Auditing</div>
                        <p className="text-sm mt-1">Detailed audit support for businesses as per statutory requirements.</p>
                    </div>
                    <div className="glass rounded-lg p-4">
                        <div className="font-semibold">TDS Return Filing</div>
                        <p className="text-sm mt-1">Flawless filing that avoids penalties and errors.</p>
                    </div>
                </div>
            </section>

            {/* Section 3: Authority Statement */}
            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Professional Expertise You Can Trust</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">As Chartered Accountants, we don’t just file taxes—we analyze, plan, and optimize. Our in-depth knowledge of the latest tax laws ensures your compliance is always ahead of deadlines.</p>
                <div className="mt-3 glass rounded-lg p-4 text-sm text-[var(--muted)]">“At Fund Spinner, taxation is not paperwork—it’s precision, strategy, and peace of mind.”</div>
            </section>

            {/* Section 4: Lead Form CTA */}
            <section className="mt-8 grid gap-8 md:grid-cols-2">
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Take the First Step Towards Stress-Free Taxation</h2>
                    <p className="mt-2 text-[var(--muted)]">Fill out the enquiry form and our expert team will connect with you to guide your tax process.</p>
                </div>
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Talk to a Tax Expert</h2>
                    <Lead defaultService="Income Tax Advisory" serviceOptions={["PAN", "ITR", "Tax Audit", "TDS Return Filing"]} />
                    <a href="/contact" className="mt-4 inline-flex btn-primary shine">Connect with a CA Now</a>
                </div>
            </section>
        </div>
    )
}


