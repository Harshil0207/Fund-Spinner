import SEOHead from "../../components/seo/SEOHead"

export default function Contact() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead title="Contact | Fund Spinner" description="Get in touch for loans, mutual funds, insurance, and advisory." />
            <h1 className="heading-font text-4xl">Contact Us</h1>
            <p className="mt-3 max-w-2xl text-[var(--muted)]">We typically respond within 24 hours. Reach us via the form, phone, or email.</p>

            <section className="mt-8 grid gap-8 md:grid-cols-2">
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Contact Information</h2>
                    <ul className="mt-3 space-y-2 text-[var(--muted)]">
                        <li><span className="font-semibold">Phone:</span> +91-XXXXXXXXXX</li>
                        <li><span className="font-semibold">Email:</span> hello@fundspinner.in</li>
                        <li><span className="font-semibold">Hours:</span> Mon–Sat, 10:00 AM – 7:00 PM</li>
                        <li><span className="font-semibold">Address:</span> Your Business Address, City, State</li>
                    </ul>
                </div>
                <div className="card p-6">
                    <h2 className="heading-font text-2xl">Send us a Message</h2>
                    <form className="mt-4 grid gap-3">
                        <input className="glass rounded-lg px-4 py-3" placeholder="Your Name" />
                        <input className="glass rounded-lg px-4 py-3" placeholder="Email or Phone" />
                        <textarea className="glass rounded-lg px-4 py-3" rows="4" placeholder="How can we help?" />
                        <button className="btn-primary shine w-fit">Send Message</button>
                    </form>
                </div>
            </section>

            <section className="mt-8 card p-6">
                <h2 className="heading-font text-2xl">Find Us</h2>
                <div className="mt-3 text-[var(--muted)]">We’re available Pan-India. Virtual consultations available.</div>
            </section>
        </div>
    )
}


