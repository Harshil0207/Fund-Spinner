import SEOHead from "../../components/seo/SEOHead"

export default function PrivacyPolicy() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead title="Privacy Policy | Fund Spinner" description="We protect your data and comply with applicable regulations." />
            <h1 className="heading-font text-4xl">Privacy Policy</h1>
            <p className="mt-3 max-w-3xl text-[var(--muted)]">We collect minimal data to provide services and never sell your information. Contact us for any concerns.</p>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Information We Collect</h2>
                <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
                    <li>Contact details (name, email, phone) and service preferences</li>
                    <li>Basic analytics to improve our website and services</li>
                </ul>
            </section>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">How We Use Your Information</h2>
                <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
                    <li>Respond to enquiries and provide requested services</li>
                    <li>Improve our offerings and customer experience</li>
                    <li>Comply with legal and regulatory requirements</li>
                </ul>
            </section>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Data Sharing & Security</h2>
                <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
                    <li>No sale of data. Shared only with partners solely to deliver services you request.</li>
                    <li>Reasonable administrative and technical safeguards applied.</li>
                </ul>
            </section>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Your Rights</h2>
                <ul className="mt-3 list-disc pl-5 text-[var(--muted)]">
                    <li>Access, correction, and deletion requests</li>
                    <li>Withdraw consent where applicable</li>
                </ul>
            </section>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Contact</h2>
                <p className="mt-2 text-[var(--muted)]">For privacy queries, email hello@fundspinner.in</p>
            </section>
        </div>
    )
}


