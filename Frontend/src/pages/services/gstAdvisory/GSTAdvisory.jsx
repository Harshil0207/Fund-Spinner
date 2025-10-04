import SEOHead from "../../../components/seo/SEOHead"
import Lead from "../../../components/forms/Lead"

export default function GSTAdvisory() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead title="GST Advisory | Fund Spinner" description="Registration, return filing, and compliance support." />
            <h1 className="heading-font text-4xl">GST Advisory Services by Chartered Accountants</h1>
            <p className="mt-3 max-w-3xl text-[var(--muted)]">Simplifying GST compliance with expert CA-driven advisory—fast registration, accurate return filing, and stress-free compliance for your business.</p>

            <section className="mt-8 grid gap-8 md:grid-cols-2">
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Why Choose Fund Spinner?</h2>
                    <p className="mt-2 text-[var(--muted)]">At Fund Spinner, we make GST compliance simple, transparent, and reliable. Being Chartered Accountants by profession, we ensure your business stays compliant while you stay focused on growth.</p>
                    <ul className="mt-3 grid gap-2 md:grid-cols-2 text-[var(--muted)]">
                        <li>✅ Chartered Accountant expertise</li>
                        <li>✅ Hassle-free GST Registration</li>
                        <li>✅ Accurate GST Return Filing</li>
                        <li>✅ Transparent process & timely support</li>
                    </ul>
                </div>
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Our Core GST Services</h2>
                    <div className="mt-3 grid gap-3 md:grid-cols-2 text-[var(--muted)]">
                        <div className="glass rounded-lg p-4">
                            <div className="font-semibold">GST Registration</div>
                            <p className="text-sm mt-1">End-to-end support with error-free documentation—get your GSTIN hassle-free.</p>
                        </div>
                        <div className="glass rounded-lg p-4">
                            <div className="font-semibold">GST Return Filing</div>
                            <p className="text-sm mt-1">Timely and accurate filing to avoid penalties and ensure smooth operations.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Professional Expertise You Can Trust</h2>
                <p className="mt-2 max-w-3xl text-[var(--muted)]">Our CA team goes beyond compliance. We provide practical GST insights, reminders, and support so your business stays GST-ready.</p>
                <div className="mt-3 glass rounded-lg p-4 text-sm text-[var(--muted)]">“With Fund Spinner, GST isn’t a burden—it’s a streamlined, stress-free process.”</div>
            </section>

            <section className="mt-8 grid gap-8 md:grid-cols-2">
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Simplify Your GST Compliance Today</h2>
                    <p className="mt-2 text-[var(--muted)]">Fill out the enquiry form and our GST experts will connect with you for registration or return filing assistance.</p>
                </div>
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Get Expert Help</h2>
                    <Lead defaultService="GST Advisory" serviceOptions={["GST Registration", "GST Return Filing"]} />
                    <a href="/contact" className="mt-4 inline-flex btn-primary shine">Connect with a CA Now</a>
                </div>
            </section>
        </div>
    )
}


