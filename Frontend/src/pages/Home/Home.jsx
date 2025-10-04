import { lazy, Suspense } from "react"
import SEOHead from "../../components/seo/SEOHead"
import Tabs from "../../components/ui/Tabs"
import Testimonials from "../../components/common/Testimonials"
import useParallax from "../../hooks/useParallax"

// Lazy load heavy components
const Partners = lazy(() => import("../../components/common/Partners"))

// Loading component for charts
const ChartsLoading = () => (
  <div className="card p-6">
    <div className="animate-pulse">
      <div className="h-6 bg-[var(--muted)]/20 rounded mb-4"></div>
      <div className="h-64 bg-[var(--muted)]/10 rounded"></div>
    </div>
  </div>
)

// Lazy chart components with proper imports
const LazySIPChart = lazy(() => 
  import("../../components/ui/Charts").then(module => ({
    default: () => <module.SIPGrowthChart monthly={10000} rate={0.12} years={10} />
  }))
)

const LazyBarChart = lazy(() => 
  import("../../components/ui/Charts").then(module => ({
    default: () => <module.BarComparisonChart labels={["Mutual Funds", "Fixed Deposit", "PPF"]} values={[12, 7, 7.1]} />
  }))
)

export default function Home() {
  const heroParallax = useParallax(0.15)
  return (
    <div className="container-px mx-auto py-14">
      <SEOHead
        title="Fund Spinner | Loans, Mutual Funds, Insurance & Advisory"
        description="Premium financial services: home, car, business loans; mutual funds SIP/lumpsum; insurance; tax & GST advisory."
        keywords={["Loans", "Mutual Funds", "Insurance", "Advisory", "SIP", "EMI"]}
      />

      {/* Hero */}
      <section className="grid items-center gap-8 lg:gap-10 lg:grid-cols-2">
        <div className="reveal order-2 lg:order-1">
          <h1 className="heading-font text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">Finance, <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] bg-clip-text text-transparent">Simplified</span>.</h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[var(--muted)]">Expert-led loans, mutual fund strategies, and CA-backed advisory—delivered with transparency and a premium client experience.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="/mutual-funds" className="btn-primary shine hover-lift text-center">Explore Mutual Funds</a>
            <a href="/loans/home" className="glass px-5 py-3 rounded-full hover-lift text-center">Apply for Home Loan</a>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-[var(--muted)] reveal-delay-1">
            <span className="glass rounded-full px-3 py-1">SEBI/AMFI/RBI Compliant</span>
            <span className="glass rounded-full px-3 py-1">20+ Banking Partners</span>
            <span className="glass rounded-full px-3 py-1">Chartered Accountants</span>
          </div>
        </div>
        <div className="reveal order-1 lg:order-2 lg:justify-self-end" style={heroParallax}>
          <div className="card relative aspect-video w-full max-w-xl overflow-hidden hover-lift">
            <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-[var(--primary)] opacity-40 blur-3xl float-slow" />
            <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-[var(--accent)] opacity-40 blur-3xl float-slow" />
            <div className="relative p-4 sm:p-6">
              <div className="heading-font text-xl sm:text-2xl">One Platform. Many Solutions.</div>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[var(--muted)]">
                <li>Mutual Funds (SIP/Lumpsum)</li>
                <li>Home/Mortgage/Car Loans</li>
                <li>Business/OD/CC Loans</li>
                <li>Life & Health Insurance</li>
                <li>Income Tax & GST Advisory</li>
                <li>EMI & SIP Calculators</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="mt-12 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {[{ k: "+20", v: "Bank & NBFC Partnerships" }, { k: "₹100Cr+", v: "Loans Facilitated" }, { k: "97%", v: "Client Satisfaction" }].map((m) => (
          <div key={m.v} className="card p-4 sm:p-6 text-center">
            <div className="heading-font text-2xl sm:text-3xl bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] bg-clip-text text-transparent">{m.k}</div>
            <div className="mt-1 text-sm sm:text-base text-[var(--muted)]">{m.v}</div>
          </div>
        ))}
      </section>

      {/* Trust / Badges */}
      <section className="mt-12 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {["CA-backed Advisory", "20+ Bank Tie-ups", "Transparent & Compliant", "Pan-India Assistance"].map((t) => (
          <div key={t} className="glass rounded-xl p-3 sm:p-4 text-center text-xs sm:text-sm text-[var(--muted)]">{t}</div>
        ))}
      </section>


      {/* Services Overview */}
      <section className="mt-12">
        <div className="heading-font text-2xl sm:text-3xl">Services</div>
        <div className="mt-6 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <a href="/mutual-funds" className="card p-4 sm:p-6 hover:opacity-95">
            <div className="heading-font text-lg sm:text-xl">Mutual Funds</div>
            <p className="mt-2 text-xs sm:text-sm text-[var(--muted)]">SIP & lumpsum portfolios, diversified across equity & debt with clear disclosures.</p>
          </a>
          <a href="/life-insurance" className="card p-4 sm:p-6 hover:opacity-95">
            <div className="heading-font text-lg sm:text-xl">Life Insurance</div>
            <p className="mt-2 text-xs sm:text-sm text-[var(--muted)]">Term, ULIP, Guaranteed Savings, Retirement & Health.</p>
          </a>
          <a href="/income-tax-advisory" className="card p-4 sm:p-6 hover:opacity-95 sm:col-span-2 lg:col-span-1">
            <div className="heading-font text-lg sm:text-xl">Income Tax Advisory</div>
            <p className="mt-2 text-xs sm:text-sm text-[var(--muted)]">PAN, ITR, TDS & audits led by Chartered Accountants.</p>
          </a>
        </div>
      </section>

      {/* Featured Loans */}
      <section className="mt-12">
        <div className="heading-font text-2xl sm:text-3xl">Loans We Arrange</div>
        <div className="mt-6 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <a href="/loans/home" className="card p-4 sm:p-6 hover:opacity-95">
            <div className="font-semibold text-sm sm:text-base">Home Loan</div>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">New loan, balance transfer, top-up & LAP.</p>
          </a>
          <a href="/loans/mortgage" className="card p-4 sm:p-6 hover:opacity-95">
            <div className="font-semibold text-sm sm:text-base">Mortgage (LAP)</div>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">Funds against property with expert structuring.</p>
          </a>
          <a href="/loans/car" className="card p-4 sm:p-6 hover:opacity-95">
            <div className="font-semibold text-sm sm:text-base">Car Loan</div>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">New/used cars, up to 90% funding, low EMIs.</p>
          </a>
          <a href="/loans/business" className="card p-4 sm:p-6 hover:opacity-95">
            <div className="font-semibold text-sm sm:text-base">Unsecured Business Loan</div>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">Up to ₹1 Cr, no collateral, quick disbursal.</p>
          </a>
          <a href="/loans/overdraft-cash-credit" className="card p-4 sm:p-6 hover:opacity-95">
            <div className="font-semibold text-sm sm:text-base">OD & Cash Credit</div>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">Pay interest only on amount utilized.</p>
          </a>
          <a href="/loans/project-finance" className="card p-4 sm:p-6 hover:opacity-95">
            <div className="font-semibold text-sm sm:text-base">Project Finance</div>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">Structured capital for large-scale ventures.</p>
          </a>
        </div>
      </section>
      
      {/* <section className="mt-12">
        <div className="heading-font text-3xl">Calculators</div>
        <Tabs
          items={[
            { key: "sip", label: "SIP", content: <div className="text-[var(--muted)]">Monthly amount × future value factor</div> },
            { key: "lumpsum", label: "Lumpsum", content: <div className="text-[var(--muted)]">Principal × (1 + r)^n</div> },
            { key: "emi", label: "EMI", content: <div className="text-[var(--muted)]">P × r × (1+r)^n / ((1+r)^n - 1)</div> },
          ]}
        />
      </section> */}

      {/* Insurance & Advisory CTA */}
      <section className="mt-12 grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
        <div className="card p-4 sm:p-6">
          <div className="heading-font text-xl sm:text-2xl">Insurance Consultation</div>
          <p className="mt-2 text-sm sm:text-base text-[var(--muted)]">Get guidance on Term, ULIP, and Savings plans tailored to your goals.</p>
          <a href="/life-insurance" className="mt-4 inline-flex btn-primary shine text-sm sm:text-base">Explore Life Insurance</a>
        </div>
        <div className="card p-4 sm:p-6">
          <div className="heading-font text-xl sm:text-2xl">Tax & GST Advisory</div>
          <p className="mt-2 text-sm sm:text-base text-[var(--muted)]">Compliance and planning handled by Chartered Accountants.</p>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <a href="/income-tax-advisory" className="glass rounded-full px-4 py-3 text-center text-sm sm:text-base">Income Tax</a>
            <a href="/gst-advisory" className="btn-primary shine text-center text-sm sm:text-base">GST Advisory</a>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="mt-12">
        <div className="heading-font text-2xl sm:text-3xl text-center mb-6 sm:mb-8">Investment Insights</div>
        <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
          <div className="reveal">
            <Suspense fallback={<ChartsLoading />}>
              <LazySIPChart />
            </Suspense>
          </div>
          <div className="reveal">
            <Suspense fallback={<ChartsLoading />}>
              <LazyBarChart />
            </Suspense>
          </div>
        </div>
        <div className="mt-6 sm:mt-8 card p-4 sm:p-6">
          <div className="heading-font text-xl sm:text-2xl">Why SIP Works</div>
          <ul className="mt-3 list-disc pl-4 sm:pl-5 text-sm sm:text-base text-[var(--muted)] space-y-1">
            <li>Disciplined investing helps average out market volatility.</li>
            <li>Power of compounding with long-term consistency.</li>
            <li>Start small and increase over time with step-up options.</li>
            <li>Flexible, transparent, and highly liquid (open-ended funds).</li>
          </ul>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <a href="/mutual-funds" className="btn-primary shine text-center text-sm sm:text-base">Start SIP</a>
            <a href="/faqs" className="glass rounded-full px-4 py-3 text-center text-sm sm:text-base">Learn More</a>
          </div>
        </div>
      </section>

      {/* AMC snippet */}
      <section className="mt-12 card p-4 sm:p-6">
        <div className="heading-font text-xl sm:text-2xl">What is an AMC?</div>
        <p className="mt-2 max-w-3xl text-sm sm:text-base text-[var(--muted)]">Asset Management Companies manage pooled investor funds across equity and debt with research-driven allocation and continuous performance review.</p>
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <a href="/mutual-funds" className="glass rounded-full px-4 py-3 text-center text-sm sm:text-base">Learn via Mutual Funds</a>
          <a href="/about" className="btn-primary shine text-center text-sm sm:text-base">Read AMC Guide</a>
        </div>
      </section>

      <section className="mt-12">
        <Suspense fallback={
          <div className="card p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-[var(--muted)]/20 rounded mb-4"></div>
              <div className="h-32 bg-[var(--muted)]/10 rounded"></div>
            </div>
          </div>
        }>
          <Testimonials />
        </Suspense>
      </section>

      {/* FAQ Teaser */}
      <section className="mt-12 card p-4 sm:p-6">
        <div className="heading-font text-xl sm:text-2xl">Have Questions?</div>
        <p className="mt-2 text-sm sm:text-base text-[var(--muted)]">Find quick answers about SIP vs Lumpsum, balance transfer, OD/CC and more.</p>
        <a href="/faqs" className="mt-4 inline-flex btn-primary shine text-sm sm:text-base">Visit FAQs</a>
      </section>

      {/* Final CTA */}
      <section className="mt-12 grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
        <div className="card p-4 sm:p-6">
          <div className="heading-font text-xl sm:text-2xl">Ready to get started?</div>
          <p className="mt-2 text-sm sm:text-base text-[var(--muted)]">Talk to our experts and discover the best funding and investment options.</p>
          <a href="/contact" className="mt-4 inline-flex btn-primary shine text-sm sm:text-base">Contact Us</a>
        </div>
        <div className="card p-4 sm:p-6">
          <div className="heading-font text-xl sm:text-2xl">Prefer a call back?</div>
          <p className="mt-2 text-sm sm:text-base text-[var(--muted)]">Leave your details and we'll reach out with tailored options.</p>
          <a href="/loans/home" className="mt-4 inline-flex glass rounded-full px-4 py-3 text-center text-sm sm:text-base">Apply for Home Loan</a>
        </div>
      </section>
    </div>
  )
}