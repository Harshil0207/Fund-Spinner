import { useState } from "react"

export default function Tabs({ items }) {
    const [active, setActive] = useState(items?.[0]?.key)
    const current = items.find(i => i.key === active)
    return (
        <div>
            <div className="flex flex-wrap gap-2">
                {items.map(i => (
                    <button
                        key={i.key}
                        onClick={() => setActive(i.key)}
                        className={`rounded-full px-4 py-2 ${active === i.key ? "btn-primary" : "glass"}`}
                    >{i.label}</button>
                ))}
            </div>
            <div className="mt-4 card p-4">
                {current?.content}
            </div>
        </div>
    )
}


