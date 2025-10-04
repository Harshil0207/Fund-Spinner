import SEOHead from "../../components/seo/SEOHead"

const sections = [
    {
        title: "Mutual Funds",
        items: [
            { q: "Is my money safe in mutual funds?", a: "Mutual funds are regulated by SEBI/AMFI with strong disclosures and oversight." },
            { q: "SIP or Lumpsum?", a: "SIP helps average cost over time; lumpsum suits when you have surplus." },
        ]
    },
    {
        title: "Loans",
        items: [
            { q: "Can I transfer my loan?", a: "Yes, balance transfer can reduce EMIs; top-up can provide extra funds." },
            { q: "What is the benefit of OD/CC?", a: "You pay interest only on the utilized amount, not the entire limit." },
        ]
    },
    {
        title: "Insurance",
        items: [
            { q: "Do I really need term insurance?", a: "Term cover protects your family’s income at the lowest premium." },
        ]
    },
    {
        title: "Advisory",
        items: [
            { q: "Do CAs handle my returns?", a: "Yes, our CA team manages ITR, TDS, GST filings and advisory." },
        ]
    },
]

export default function FAQs() {
    return (
        <div className="container-px mx-auto py-12">
            <SEOHead title="FAQs | Fund Spinner" description="Answers to common questions on loans, mutual funds, and advisory." />
            <h1 className="heading-font text-4xl">FAQs</h1>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
                {sections.map((s) => (
                    <div key={s.title} className="card p-6">
                        <div className="heading-font text-2xl">{s.title}</div>
                        <div className="mt-3 space-y-3">
                            {s.items.map((f) => (
                                <div key={f.q}>
                                    <div className="font-semibold">{f.q}</div>
                                    <p className="mt-1 text-sm text-[var(--muted)]">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}


