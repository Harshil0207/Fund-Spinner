import { Link } from "react-router-dom"

export default function Footer() {
    return (
        <footer className="mt-10 relative bg-[var(--surface)]">
            {/* Top separation line with accent gradient */}
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-[var(--accent)]/60 via-[var(--primary-600)]/50 to-transparent" />
            {/* Soft border for both themes */}
            <div className="border-t" style={{ borderColor: 'rgba`)' }} />
            <div className="container-px mx-auto py-16 fade-in-up">
                <div className="grid gap-8 md:grid-cols-5">
                    <div>
                        <div className="heading-font text-2xl">Fund Spinner</div>
                        <p className="mt-2 text-sm text-[var(--muted)] max-w-xs">Loans, investments, and advisory—managed with trust, expertise, and transparency.</p>
                    </div>
                    <div>
                        <div className="mb-3 font-semibold">Services</div>
                        <ul className="space-y-2 text-[var(--muted)]">
                            <li><Link className="nav-link" to="/mutual-funds">Mutual Funds</Link></li>
                            <li><Link className="nav-link" to="/life-insurance">Life Insurance</Link></li>
                            <li><Link className="nav-link" to="/income-tax-advisory">Income Tax Advisory</Link></li>
                            <li><Link className="nav-link" to="/gst-advisory">GST Advisory</Link></li>
                        </ul>
                    </div>
                    <div>
                        <div className="mb-3 font-semibold">Loans</div>
                        <ul className="space-y-2 text-[var(--muted)]">
                            <li><Link className="nav-link" to="/loans/home">Home Loan</Link></li>
                            <li><Link className="nav-link" to="/loans/mortgage">Mortgage Loan</Link></li>
                            <li><Link className="nav-link" to="/loans/shop">Shop Loan</Link></li>
                            <li><Link className="nav-link" to="/loans/car">Car Loan</Link></li>
                            <li><Link className="nav-link" to="/loans/business">Unsecured Business Loan</Link></li>
                            <li><Link className="nav-link" to="/loans/overdraft-cash-credit">Overdraft & Cash Credit</Link></li>
                            <li><Link className="nav-link" to="/loans/personal">Personal Loan</Link></li>
                            <li><Link className="nav-link" to="/loans/machinery">Machinery Loan</Link></li>
                            <li><Link className="nav-link" to="/loans/balance-transfer-topup">Balance Transfer + Top-up</Link></li>
                            <li><Link className="nav-link" to="/loans/project-finance">Project Finance</Link></li>
                        </ul>
                    </div>
                    <div>
                        <div className="mb-3 font-semibold">Advisory</div>
                        <ul className="space-y-2 text-[var(--muted)]">
                            <li><Link className="nav-link" to="/income-tax-advisory">Income Tax Advisory</Link></li>
                            <li><Link className="nav-link" to="/gst-advisory">GST Advisory</Link></li>
                        </ul>
                    </div>
                    <div>
                        <div className="mb-3 font-semibold">Company</div>
                        <ul className="space-y-2 text-[var(--muted)]">
                            <li><Link className="nav-link" to="/about">About</Link></li>
                            <li><Link className="nav-link" to="/faqs">FAQs</Link></li>
                            <li><Link className="nav-link" to="/privacy-policy">Privacy Policy</Link></li>
                            <li><Link className="nav-link" to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 md:flex-row" style={{ borderColor: 'rgba(150,160,180,0.15)' }}>
                    <p className="text-xs text-[var(--muted)]">© {new Date().getFullYear()} Fund Spinner. All rights reserved.</p>
                    <div className="text-xs text-[var(--muted)]">SEBI/AMFI/RBI compliant. We value investor protection.</div>
                </div>
            </div>
        </footer>
    )
}

