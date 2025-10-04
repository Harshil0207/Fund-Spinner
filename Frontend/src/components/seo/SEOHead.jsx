import { useEffect } from "react"

export default function SEOHead({ title, description, keywords, jsonLd }) {
    useEffect(() => {
        if (title) {
            document.title = title
        }

        const setMeta = (name, content) => {
            if (!content) return
            let tag = document.querySelector(`meta[name="${name}"]`)
            if (!tag) {
                tag = document.createElement("meta")
                tag.setAttribute("name", name)
                document.head.appendChild(tag)
            }
            tag.setAttribute("content", content)
        }

        setMeta("description", description)
        setMeta("keywords", Array.isArray(keywords) ? keywords.join(", ") : keywords)

        // JSON-LD schema injection
        const scriptId = "seo-jsonld"
        const existing = document.getElementById(scriptId)
        if (existing) existing.remove()
        if (jsonLd) {
            const script = document.createElement("script")
            script.type = "application/ld+json"
            script.id = scriptId
            script.text = typeof jsonLd === "string" ? jsonLd : JSON.stringify(jsonLd)
            document.head.appendChild(script)
        }
    }, [title, description, keywords, jsonLd])

    return null
}


