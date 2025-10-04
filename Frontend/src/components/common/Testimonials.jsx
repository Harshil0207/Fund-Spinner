import { useEffect, useRef, useState } from "react"

const data = [
    { name: "Aarav P.", text: "Balance transfer with top-up cut my EMI by 18%. Smooth process!" },
    { name: "Neha S.", text: "Their SIP planning is clear and disciplined. Loving the results so far." },
    { name: "Rohan M.", text: "Got business loan disbursed quickly without collateral. Highly recommended." },
]

export default function Testimonials() {
    const [index, setIndex] = useState(0)
    const timer = useRef(null)
    useEffect(() => {
        timer.current = setInterval(() => setIndex(i => (i + 1) % data.length), 4000)
        return () => clearInterval(timer.current)
    }, [])

    return (
        <div className="card p-6 overflow-hidden relative">
            <div className="heading-font text-2xl">What Clients Say</div>
            <div className="mt-4 min-h-20">
                <div className="page-transition">
                    <p className="text-[var(--muted)]">“{data[index].text}”</p>
                    <div className="mt-2 text-sm">— {data[index].name}</div>
                </div>
            </div>
            <div className="mt-4 flex gap-2">
                {data.map((_, i) => (
                    <button key={i} onClick={() => setIndex(i)} className={`h-2 w-6 rounded-full ${i === index ? "bg-[var(--accent)]" : "bg-white/20"}`} />
                ))}
            </div>
        </div>
    )
}


